"""One-time WordPress migration. Run from the project with npm run migrate."""
import json, re, tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlparse
from concurrent.futures import ThreadPoolExecutor

ROOT = Path(__file__).resolve().parent
PAGES = json.loads((ROOT/'sources.json').read_text())
BASE = 'https://ginasaitutaki.com/'
MEDIA = BASE+'wp-content/uploads/2021/12/'

class Article(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.lines, self.images = [], [], []
        self.positions = []
        self.captions = []
        self.current = ''
        self.done = False
    def flush(self):
        value = self.current.strip(' \t\r\n')
        self.current = ''
        if value.strip():
            if any(tag == 'figcaption' for tag, _ in self.stack):
                self.captions.append(len(self.lines))
            self.lines.append(value)
    def handle_starttag(self, tag, attrs):
        if self.done: return
        attrs = dict(attrs)
        classes = (attrs.get('class') or '').split()
        if not self.stack:
            if not {'entry-content','wp-block-post-content','post-content'}.intersection(classes) and attrs.get('itemprop')!='articleBody': return
        if tag in ['p','br','li','tr','div','h2','h3','blockquote','figcaption']: self.flush()
        ignored = tag in ['script','style','iframe','noscript','form','button'] or bool({'sharedaddy','jp-relatedposts','wp-block-buttons','post-views'}.intersection(classes)) or (self.stack and self.stack[-1][1])
        if tag=='img' and not ignored:
            src=attrs.get('data-orig-file') or attrs.get('src') or ''
            if '/uploads/' in src:
                self.flush()
                self.positions.append(len(self.lines))
                self.images.append(urlparse(src).path.split('/')[-1].lower())
        if tag not in 'area base br col embed hr img input link meta param source track wbr'.split():
            self.stack.append((tag,bool(ignored)))
    def handle_data(self, data):
        if self.stack and not self.stack[-1][1]: self.current+=data
    def handle_endtag(self,tag):
        if not self.stack: return
        if tag in ['p','li','tr','div','h2','h3','blockquote','figcaption','td']: self.flush()
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                del self.stack[i:]
                if not self.stack:
                    self.flush()
                    self.done=True
                return

def get(url):
    with urlopen(Request(url,headers={'User-Agent':'GinasGardenLodges-Migration/1.0'}), timeout=25) as res:
        data=res.read(25*1024*1024)
        if len(data)>=25*1024*1024: raise ValueError('file too large')
        return data

def migrate():
    dest=ROOT/'public'/'originals'
    if dest.exists(): raise RuntimeError('public/originals already exists. Move it aside before a fresh import.')
    records={}
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        tmp=Path(tmp)
        for index,page in enumerate(PAGES):
            slug=page['slug']
            raw=get(BASE+(slug+'/' if slug else ''))
            reader=Article()
            reader.feed(raw.decode('utf-8-sig'))
            reader.close()
            body=' '.join(reader.lines)
            expected=['serviced','aramoun','Ruatapu','Arutanga','Desmond','Council'][index]
            if len(body)<[1500,900,3500,1250,2800,2000][index] or expected.lower() not in body.lower():
                raise ValueError('Incomplete article: '+(slug or 'home'))
            known={entry['src'].split('?')[0] for entry in page['images']}
            extra={n for n in reader.images if n not in known and re.sub(r'-\d+x\d+(?=\.)','',n) not in known}
            if extra or reader.images != [i['src'].split('?')[0] for i in page['images']]: raise ValueError('Review additional media in '+slug+': '+str(extra))
            print(slug or 'home',len(body),'characters')
            records[slug or 'home']={'lines':reader.lines,'positions':reader.positions,'captions':reader.captions,'images':[]}
        def download(entry):
            name=entry['src'].split('?')[0]
            if not re.fullmatch(r'[a-z0-9_.-]+\.(jpg|gif|bmp)',name): raise ValueError(name)
            for source in dict.fromkeys([name,entry['src']]):
                try:
                    data=get(MEDIA+source)
                    formats={b'\xff\xd8\xff':'jpg',b'GIF8':'gif',b'BM':'bmp',b'\x89PNG':'png',b'RIFF':'webp'}
                    ext=next((ext for magic,ext in formats.items() if data.startswith(magic)),None)
                    if not ext: raise ValueError('unexpected image format')
                    name=Path(name).stem+'.'+ext
                    (tmp/name).write_bytes(data)
                    return dict(file=name,alt=entry['alt'])
                except Exception as err: last=err
            raise RuntimeError(name) from last
        with ThreadPoolExecutor(4) as pool:
            for page in PAGES:
                records[page['slug'] or 'home']['images']=list(pool.map(download,page['images']))
        (tmp/'content.json').write_text(json.dumps(records,ensure_ascii=False,indent=2))
        tmp.rename(dest)
    print('Imported 6 pages and 22 images into public/originals. Review dated information before release.')

if __name__=='__main__': migrate()
