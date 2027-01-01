"""src.html + lines.js + forecast.js + colors.json -> index.html"""
import pathlib
D=pathlib.Path(__file__).resolve().parent
read=lambda n:(D/n).read_text()
s=read('src.html').replace('/*__LINES__*/',read('lines.js')+read('forecast.js')).replace('/*__COLORS__*/{}',read('colors.json')).replace('__QUOTE__','').replace('__POSTS__','')
(D/'index.html').write_text(s)
print(len(s)//1024,'KB')
