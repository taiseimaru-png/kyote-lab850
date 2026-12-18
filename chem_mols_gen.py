import json,subprocess,sys
from rdkit import Chem
from rdkit.Chem import rdDepictor
import glob
files=sorted(glob.glob('chem_*_lec.js'))
out=subprocess.check_output(['node','-e',"global.window={};"+"".join("require('./%s');"%f for f in files)+"""const s=new Set();(function w(o){if(Array.isArray(o))o.forEach(w);else if(o&&typeof o==='object'){for(const[k,v]of Object.entries(o)){if(k==='smi')s.add(v);else w(v)}}})(window.CHEM_LECS);console.log(JSON.stringify([...s]))"""],cwd='.')
smis=json.loads(out)
data={}
for smi in smis:
    m=Chem.MolFromSmiles(smi)
    assert m, smi
    rdDepictor.SetPreferCoordGen(True)
    rdDepictor.Compute2DCoords(m)
    Chem.WedgeMolBonds(m,m.GetConformer())
    Chem.Kekulize(m,clearAromaticFlags=True)
    conf=m.GetConformer()
    ri=m.GetRingInfo()
    atoms=[]
    for a in m.GetAtoms():
        p=conf.GetAtomPosition(a.GetIdx())
        atoms.append([a.GetSymbol(), round(p.x,2), round(-p.y,2), a.GetFormalCharge(), a.GetTotalNumHs()])
    bonds=[]
    for b in m.GetBonds():
        i,j=b.GetBeginAtomIdx(),b.GetEndAtomIdx()
        o={Chem.BondType.SINGLE:1,Chem.BondType.DOUBLE:2,Chem.BondType.TRIPLE:3}[b.GetBondType()]
        side=0
        if o==2:
            rings=[r for r in ri.AtomRings() if i in r and j in r]
            if rings:
                r=min(rings,key=len)
                cx=sum(atoms[k][1] for k in r)/len(r); cy=sum(atoms[k][2] for k in r)/len(r)
                x1,y1,x2,y2=atoms[i][1],atoms[i][2],atoms[j][1],atoms[j][2]
                nx,ny=-(y2-y1),(x2-x1)  # left normal in screen coords
                side=1 if ((cx-x1)*nx+(cy-y1)*ny)>0 else -1
            else:
                # chain double bond: put 2nd line toward a neighbour if any (non-terminal), else centered
                nb=[k for k in (list(m.GetAtomWithIdx(i).GetNeighbors())+list(m.GetAtomWithIdx(j).GetNeighbors())) if k.GetIdx() not in (i,j)]
                terminal = m.GetAtomWithIdx(i).GetDegree()==1 or m.GetAtomWithIdx(j).GetDegree()==1
                if nb and not terminal:
                    k=nb[0].GetIdx()
                    x1,y1,x2,y2=atoms[i][1],atoms[i][2],atoms[j][1],atoms[j][2]
                    nx,ny=-(y2-y1),(x2-x1)
                    side=1 if ((atoms[k][1]-x1)*nx+(atoms[k][2]-y1)*ny)>0 else -1
        st=0
        if o==1:
            d=b.GetBondDir()
            if d==Chem.BondDir.BEGINWEDGE: st=1
            elif d==Chem.BondDir.BEGINDASH: st=2
        bonds.append([i,j,o,side]+([st] if st else []))
    data[smi]={'a':atoms,'b':bonds}
js="/* 自動生成：chem_*_lec.js の smi から RDKit で作った2D座標。手で編集しない（chem_mols_gen.py） */\nwindow.CHEM_MOLS = "+json.dumps(data,ensure_ascii=False,separators=(',',':'))+";\n"
open('./chem_mols.js','w',encoding='utf-8').write(js)
print(len(smis),'mols',len(js),'bytes')
