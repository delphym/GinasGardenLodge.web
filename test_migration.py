from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase,main
from unittest.mock import patch
import json
import migrate

class TestImport(TestCase):
    def test_markup(self):
        parser=migrate.Article()
        parser.feed('<nav>other</nav><article><div class="entry-content"><p>A &amp; B<br>next <em>word</em></p><script>bad</script><figure><img src="/uploads/test.jpg"><figcaption>photo</figcaption></figure><p>Website: www.ginasaitutaki.com</p></div></article><footer>other</footer>')
        self.assertEqual(parser.lines,['A & B','next word','photo','Website: www.ginasaitutaki.com'])
        self.assertEqual(parser.positions,[2])
        self.assertEqual(parser.captions,[2])
        self.assertEqual(parser.images,['test.jpg'])

    def test_full_import(self):
        def fixture(url):
            if url.startswith(migrate.MEDIA): return b'GIF89a'
            page=next(p for p in migrate.PAGES if p['slug']==url[len(migrate.BASE):].strip('/'))
            images=''.join('<img src="'+migrate.MEDIA+i['src']+'">' for i in page['images'])
            return ('<div class="entry-content">'+images+'<p>serviced Paramount Ruatapu Arutanga Desmond Council</p><p>'+'Example text. '*360+'</p></div>').encode()
        with TemporaryDirectory() as temp,patch.object(migrate,'ROOT',Path(temp)),patch.object(migrate,'get',fixture):
            (Path(temp)/'public').mkdir()
            migrate.migrate()
            dest=Path(temp)/'public'/'originals'
            data=json.loads((dest/'content.json').read_text())
            self.assertEqual(len(data),6)
            self.assertEqual(len(list(dest.glob('*.gif'))),22)
            with self.assertRaises(RuntimeError): migrate.migrate()

    def test_incomplete_import(self):
        with TemporaryDirectory() as temp,patch.object(migrate,'ROOT',Path(temp)),patch.object(migrate,'get',lambda url:b'<html>Missing</html>'):
            with self.assertRaises(ValueError): migrate.migrate()
            self.assertFalse((Path(temp)/'public'/'originals').exists())
if __name__=='__main__': main()
