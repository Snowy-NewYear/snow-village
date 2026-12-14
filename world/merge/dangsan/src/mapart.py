import random, numpy as np
from PIL import Image, ImageDraw
import art
def build(D='/home/claude/sv'):
    import os
    M = Image.open(os.path.join(D,'mapin_orig.png')).convert('RGBA')
    O = M.copy()
    # 1) 오른쪽 위: 소원나무 지우고 풍등 그림을 옮겨 옴
    patch = O.crop((488, 398, 778, 618))
    M.paste(patch, (909, 86))
    # 2) 가운데: 풍등 그림 지우고 당산나무+정자
    import cv2
    img = cv2.cvtColor(np.asarray(M.convert('RGB')), cv2.COLOR_RGB2BGR)
    mask = np.zeros(img.shape[:2], np.uint8)
    # 풍등 그림 + 옛 그림 받침(타원) 영역만 지우고 주변 눈밭으로 메움
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    sub = hsv[402:618, 486:784]
    obj = ((sub[..., 1] > 16) | (sub[..., 2] < 200)).astype(np.uint8) * 255
    obj = cv2.dilate(obj, np.ones((7, 7), np.uint8))
    obj[:22, :70] = 0          # 왼쪽 위 눈 덮인 덤불은 그대로
    mask[402:618, 486:784] = obj
    mask[396:408, :] = 0         # 말풍선 꼬리 보호
    img = cv2.inpaint(img, mask, 4, cv2.INPAINT_TELEA)
    src = img[440:512, 430:541].astype(float)
    dst = img[409:481, 580:691].astype(float)
    h, w = dst.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    edge = np.minimum.reduce([xx, w - 1 - xx, h - 1 - yy]) / 8.0
    wgt = np.clip(edge, 0, 1)[..., None]
    wgt[:3] = 1  # top rows next to the tail: always replace
    img[409:481, 580:691] = (src * wgt + dst * (1 - wgt)).astype(np.uint8)
    # 오른쪽 위로 옮긴 풍등 패치 가장자리(잘린 소나무) 정리
    m2 = np.zeros(img.shape[:2], np.uint8)
    cv2.rectangle(m2, (909, 86), (915, 306), 255, -1)
    img = cv2.inpaint(img, m2, 5, cv2.INPAINT_TELEA)
    M = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)).convert('RGBA')
    # ground ellipse like other spots
    base = O.getpixel((632, 268))
    dr = ImageDraw.Draw(M)
    dr.ellipse((496, 556, 770, 618), fill=base)
    tree, _ = art.dangsan_big(1.0)
    pav = art.jeongja2(140)
    comp = Image.new('RGBA', (128 + 140, 160), (0, 0, 0, 0))
    comp.alpha_composite(pav, (128, 56))
    comp.alpha_composite(tree, (0, 0))
    M.alpha_composite(comp, (632 - comp.width // 2, 600 - 156))
    M = M.convert('RGB')
    M.save(os.path.join(D,'mapin_new.png'))
    t2 = M.crop((880, 87, 1220, 337)); t4 = M.crop((460, 411, 800, 661))
    t2.save(os.path.join(D,'mti2.png')); t4.save(os.path.join(D,'mti4.png'))
    return M
if __name__ == '__main__':
    build()
