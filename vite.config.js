import {readFileSync} from 'node:fs'
const content='public/originals/content.json'
export default {
 base:'./',
 define:{__ORIGINALS__:readFileSync(content,'utf8')},
 plugins:[{name:'original-permalinks',generateBundle(){
  const pages=JSON.parse(readFileSync('sources.json','utf8'))
  for(const {slug} of pages)if(slug)this.emitFile({type:'asset',fileName:slug+'/index.html',
    source:`<!doctype html><html lang="en"><meta charset="utf-8"><title>Gina’s Garden Lodges</title><meta http-equiv="refresh" content="0;url=../#read/${slug}"><a href="../#read/${slug}">Read the article</a></html>`})
 }}]
}
