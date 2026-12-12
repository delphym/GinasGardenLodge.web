import content from './src/data/content.json' with { type: 'json' }
export default {
  base: './',
  plugins: [
    {
      name: 'original-permalinks',
      generateBundle() {
        for (const slug of Object.keys(content))
          if (slug !== 'home')
            this.emitFile({
              type: 'asset',
              fileName: slug + '/index.html',
              source: `<!doctype html><html lang="en"><meta charset="utf-8"><title>Gina’s Garden Lodges</title><meta http-equiv="refresh" content="0;url=../#read/${slug}"><a href="../#read/${slug}">Read the article</a></html>`,
            })
      },
    },
  ],
}
