const fs=require("fs")
let html=fs.readFileSync("dist/index.html","utf8")
html=html.replace(/<script type="module" crossorigin src="(.*?)"><\/script>/,(_,file)=>'<script type="module">'+fs.readFileSync('dist/'+file,'utf8').replace(/<\/script/gi,'<\\/script')+'</script>').replace(/<link rel="stylesheet" crossorigin href="(.*?)">/,(_,file)=>'<style>'+fs.readFileSync('dist/'+file,'utf8')+'</style>')
fs.writeFileSync('dist/Preview.html',html)
