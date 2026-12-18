# 흰 배경 이미지를 투명 PNG로: 가장자리와 이어진 흰 영역만 지운다(캐릭터 내부 흰색은 보존).
# 사용: python3 scripts/cutout_white_bg.py in.png out.png  (출력 1024px, 이후 768px로 축소해 저장)
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB").resize((1024, 1024), Image.LANCZOS)
a = np.asarray(im).astype(int)
white = (a.min(axis=2) > 228) & (a.max(axis=2) - a.min(axis=2) < 18)
lab, n = ndimage.label(white)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
bg = ndimage.binary_opening(bg, iterations=1)
alpha = (~bg).astype(np.uint8) * 255
alpha = np.asarray(Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.8)))
out = Image.fromarray(np.dstack([np.asarray(im), alpha]).astype(np.uint8), "RGBA")
bb = out.getbbox(); print(src, "bbox", bb)
out.save(dst)
