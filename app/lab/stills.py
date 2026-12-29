# Tiny copies of the first pictures, written into the app's own code, so home never shows an empty box however slow the line is.
from PIL import Image; import base64, io
P='/home/user/work/next/pack/'; W=['samurai','ronin','ninja','spearman','archer','mage','berserker','monk','assassin','paladin']
def b(i,q): o=io.BytesIO(); i.save(o,'WEBP',quality=q,method=6); return base64.b64encode(o.getvalue()).decode()
def bg(i,c): i=i.convert('RGBA'); return Image.alpha_composite(Image.new('RGBA',i.size,c),i).convert('RGB')
F=[b(bg(Image.open(P+f'faces/agent-{k}.webp'),'#1d0e8a').resize((60,60),Image.LANCZOS),62) for k in range(10)]
S=[b(Image.open(P+f'stills/scar-{w}.webp').convert('RGB').resize((56,82),Image.LANCZOS),45) for w in W]
M=[b(Image.open(P+f'stills/me-{k}.webp').convert('RGB').resize((64,80),Image.LANCZOS),45) for k in range(10)]
L=b(Image.open(P+'stills/wall.webp').convert('RGB').resize((56,82),Image.LANCZOS),45)
print([sum(map(len,x)) for x in (F,S,M)],len(L)); import json
open('/home/user/work/next/src/tiny.js','w').write('// Made by lab/stills.py: tiny first pictures of the ten agents and the ten fighters.\nconst u = s => `data:image/webp;base64,${s}`;\nexport const FACE = '+json.dumps(F)+'.map(u), SCAR = '+json.dumps(S)+'.map(u), ME = '+json.dumps(M)+'.map(u), WALL = u('+json.dumps(L)+');\n')
