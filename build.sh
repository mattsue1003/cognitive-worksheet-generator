#!/bin/bash
# 把 src/ 合成單一檔 index.html
cd "$(dirname "$0")"
python3 - <<'PY'
import pathlib
s=pathlib.Path('src')
css=(s/'sheet.css').read_text()+(s/'app.css').read_text()
js='\n'.join((s/f).read_text() for f in ['core.js','g1.js','g2.js','g3.js','g4.js','app.js'])
h=(s/'page.html').read_text().replace('/*CSS*/',css).replace('/*JS*/',js.replace('</script>','<\\/script>'))
pathlib.Path('index.html').write_text(h)
print('index.html',len(h)//1024,'KB')
PY
