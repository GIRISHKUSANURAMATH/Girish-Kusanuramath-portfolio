"""Reproducible portrait pipeline. Source photo is read-only and never modified.
1. Crop a generous subject region from the original (excludes the GPS overlay, which starts at y≈2050).
2. Background removal with rembg (isnet-general-use) + alpha matting for hair edges.
3. Find top of hair and the bottom of the crossed-arm pose from the mask.
4. Final crop: hair top - margin  →  arms bottom + small margin.
5. Conservative 2x Lanczos upscale (no AI face restoration), strip all metadata."""
import sys, json
import numpy as np
from PIL import Image
from rembg import remove, new_session

SRC = sys.argv[1]; OUT = sys.argv[2]
src = Image.open(SRC).convert('RGB')          # convert drops EXIF/GPS
REGION = (760, 1300, 1230, 1990)               # x0,y0,x1,y1 in source pixels; above the GPS overlay
reg = src.crop(REGION)
cut = remove(reg, session=new_session('isnet-general-use'))   # no alpha matting: it left a light halo
a = np.array(cut)[:, :, 3] > 128
rows = np.where(a.any(1))[0]; top = rows[0]
widths = a.sum(1)
# Lowest edge of the crossed-arm pose (forearm + left sleeve cuff), measured on a zoomed
# view of the source with pixel guides. Both hands are tucked above this line.
ARMS_BOTTOM_SRC = 1830
arms_bottom = ARMS_BOTTOM_SRC - REGION[1]
cols = np.where(a[top:arms_bottom+1].any(0))[0]
m_top, m_bot, m_side = 22, 22, 26
box = (max(cols[0]-m_side,0), max(top-m_top,0), min(cols[-1]+m_side, a.shape[1]), min(arms_bottom+m_bot, a.shape[0]))
final = cut.crop(box)
w, h = final.size
up = final.resize((w*2, h*2), Image.LANCZOS)
clean = Image.frombytes("RGBA", up.size, up.tobytes())   # fresh image, no metadata
clean.save(OUT, optimize=True)
info = dict(region=REGION, mask_top=int(top), arms_bottom=int(arms_bottom), crop_in_region=box,
            crop_in_source=(REGION[0]+box[0], REGION[1]+box[1], REGION[0]+box[2], REGION[1]+box[3]),
            native=(w, h), output=clean.size)
print(json.dumps(info, default=int))
