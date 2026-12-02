"""Prepare clean face plates from the GLB renders and save expression anchors."""
import json
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage as nd
root=Path(__file__).resolve().parents[1]
poses=[]
for file in sorted((root/'public/avatar').glob('*.png')):
    pix=np.array(Image.open(file).convert('RGBA'))
    rgb=pix[:,:,:3]
    dark=(rgb.max(axis=2)<105)
    rects=[]
    for left,top,right,bottom in [(193,251,322,330),(321,250,428,334),(218,327,395,410)]:
        box=dark[top:bottom,left:right]
        labels,n=nd.label(box)
        counts=np.bincount(labels.ravel()); counts[0]=0
        if len(counts)<2: raise RuntimeError(str(file))
        yy,xx=np.where(labels==counts.argmax())
        x1,x2=int(xx.min()+left),int(xx.max()+left)
        y1,y2=int(yy.min()+top),int(yy.max()+top)
        if len(rects)==2: y2+=max(9,int((x2-x1)*.19))
        rects.append([x1,y1,x2-x1+1,y2-y1+1])
        # The face is painted in a soft gradient. Reconstruct the base under the expression.
        for x in range(x1-5,x2+6):
            lo,hi=y1-5,y2+6
            rgb[lo:hi,x]=np.linspace(rgb[lo-1,x],rgb[hi,x],hi-lo+2)[1:-1]
    Image.fromarray(pix).save(file.with_suffix('.webp'),quality=92,method=5)
    poses.append(rects)
(root/'src/face.json').write_text(json.dumps(poses))
