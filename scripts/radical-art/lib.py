"""Hàm vẽ dùng chung cho hình minh họa 214 bộ thủ. Vùng vẽ: x 10..140, y 14..146."""
import re

INK = "#2c3e50"; RED = "#b22222"; SKIN = "#f2c9a0"; BROWN = "#8b5a2b"; LBROWN = "#c08a4f"
GREEN = "#4caf50"; DGREEN = "#2e7d32"; LGREEN = "#8bc34a"; BLUE = "#3498db"; LBLUE = "#9fd3f2"
DBLUE = "#21618c"; YEL = "#f7c948"; ORANGE = "#f39c12"; DORANGE = "#e67e22"; GRAY = "#95a5a6"
DGRAY = "#5d6d7e"; LGRAY = "#d5dbdf"; WHITE = "#ffffff"; PINK = "#e07a7a"; DRED = "#8f1b1b"
METAL = "#b0bec5"; GOLD = "#e8b04b"; PURPLE = "#8e6bbf"; CREAM = "#fdfaf1"; SAND = "#c8b997"
SAND_L = "#e6dfcc"; PAPER = "#f8f1de"; BLACK = "#22272b"


def L(d, c=INK, w=5, f="none", dash=""):
    extra = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"{extra}/>'


def F(d, f, c=INK, w=2.5):
    s = f' stroke="{c}" stroke-width="{w}" stroke-linejoin="round"' if c else ""
    return f'<path d="{d}" fill="{f}"{s}/>'


def C(x, y, r, f, c=INK, w=2.5):
    s = f' stroke="{c}" stroke-width="{w}"' if c else ""
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"{s}/>'


def E(x, y, rx, ry, f, c=INK, w=2.5):
    s = f' stroke="{c}" stroke-width="{w}"' if c else ""
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}"{s}/>'


def R(x, y, w, h, f, c=INK, sw=2.5, rx=4):
    s = f' stroke="{c}" stroke-width="{sw}"' if c else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}"{s}/>'


def T(x, y, txt, size=22, fill=RED, weight=700, font="Segoe UI, Arial, sans-serif"):
    return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}">{txt}</text>'


def G(content, tx=0, ty=0, s=1, rot=0):
    t = f"translate({tx} {ty})"
    if rot:
        t += f" rotate({rot})"
    if s != 1:
        t += f" scale({s})"
    return f'<g transform="{t}">{content}</g>'


def ground(y=136, x1=20, x2=130, c=SAND):
    return L(f"M{x1} {y} H{x2}", c, 3)


def stroke(d, c=RED, w=9):
    """Nét bút mẫu: chấm đỏ ở điểm đặt bút, mũi tên ở cuối nét chỉ hướng viết."""
    m = re.match(r"M\s*([\d.]+)[ ,]+([\d.]+)", d)
    start = C(m.group(1), m.group(2), w * 0.75, INK, None) if m else ""
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ah)"/>' + start


def person(x, y, s=1, c=INK, skin=SKIN):
    """Người đứng, đầu tại (x, y)."""
    return G(C(0, 0, 10, skin, c, 2.5) + L("M0 11 V50 M0 22 L-18 40 M0 22 L18 40 M0 50 L-14 78 M0 50 L14 78", c, 6), x, y, s)


def drop(x, y, s=1, c=BLUE):
    return G(F("M0 -12 C-8 0 -9 6 -9 9 A9 9 0 0 0 9 9 C9 6 8 0 0 -12 Z", c, None), x, y, s)


def hand(x, y, s=1, f=SKIN, c=INK):
    """Bàn tay mở, cổ tay ở dưới (x, y là cổ tay)."""
    palm = F("M-16 0 V-26 Q-16 -36 0 -36 Q16 -36 16 -26 V0 Z", f, c)
    fingers = "".join(L(f"M{fx} -34 V{-34 - fl}", c, 7) + L(f"M{fx} -34 V{-34 - fl}", f, 4) for fx, fl in [(-11, 20), (-3, 26), (5, 24), (12, 16)])
    thumb = L("M-16 -14 L-28 -28", c, 7) + L("M-16 -14 L-28 -28", f, 4)
    return G(fingers + thumb + palm, x, y, s)


def foot(x, y, s=1, f=SKIN, c=INK, rot=0):
    """Bàn chân (dấu chân) nhìn từ trên, gót ở dưới."""
    sole = E(0, 0, 11, 20, f, c)
    toes = "".join(C(tx, ty, r, f, c, 2) for tx, ty, r in [(-8, -26, 4.5), (0, -29, 4), (7, -27, 3.5), (12, -22, 3)])
    return G(sole + toes, x, y, s, rot)


def eye(x, y, s=1):
    return G(F("M-30 0 Q0 -24 30 0 Q0 24 -30 0 Z", WHITE, INK, 3) + C(0, 0, 10, "#6d4c41", INK, 2) + C(0, 0, 4, BLACK, None) + C(3, -3, 2, WHITE, None), x, y, s)


def tree(x, y, s=1, crown=GREEN):
    """Cây, gốc tại (x, y)."""
    return G(L("M0 0 V-46", BROWN, 8) + C(0, -62, 24, crown, DGREEN, 2.5) + L("M0 -8 L-12 4 M0 -8 L12 4", BROWN, 4), x, y, s)


def roof(x, y, w=110, c=RED):
    """Mái nhà nhọn có chóp, (x, y) là đỉnh."""
    h = w * 0.32
    return F(f"M{x} {y} L{x + w / 2} {y + h} L{x + w / 2 - 6} {y + h + 6} L{x} {y + 10} L{x - w / 2 + 6} {y + h + 6} L{x - w / 2} {y + h} Z", c, DRED) + C(x, y - 4, 5, ORANGE, DRED, 2)


def bird(x, y, s=1, body=BLUE, short_tail=False):
    """Chim đứng nhìn sang trái, (x, y) là tâm thân."""
    tail = "M22 -4 L40 -12 L36 6 Z" if not short_tail else "M22 -2 L32 -6 L30 6 Z"
    return G(
        F(tail, body, INK) + E(0, 0, 26, 18, body, INK) + C(-22, -16, 12, body, INK)
        + F("M-33 -18 L-46 -14 L-33 -11 Z", ORANGE, INK, 2) + C(-25, -19, 2.8, BLACK, None)
        + F("M-6 -6 Q10 -14 20 -2 Q8 6 -6 -6 Z", "#ffffff55", INK, 2)
        + L("M-6 18 V30 M6 18 V30 M-6 30 L-12 34 M6 30 L0 34", ORANGE, 3),
        x, y, s)


def wave(y, x1=20, x2=130, c=BLUE, w=5, amp=6):
    seg = (x2 - x1) / 4
    d = f"M{x1} {y}" + "".join(f" q{seg / 2} {-amp if i % 2 == 0 else amp} {seg} 0" for i in range(4))
    return L(d, c, w)


def frame(glyph, art, label):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" width="240" height="160" role="img" aria-label="{label}">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="{RED}"/></marker></defs>
  <rect x="1" y="1" width="238" height="158" rx="10" fill="{CREAM}" stroke="{SAND}" stroke-width="1.5"/>
  <g>{art}</g>
  <path d="M146 80 h12 m-5 -5 l5 5 l-5 5" fill="none" stroke="{RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(164 38)">
    <rect width="66" height="84" rx="6" fill="{PAPER}" stroke="{SAND}" stroke-width="1.2"/>
    <path d="M33 4 V80 M4 42 H62" stroke="{SAND_L}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="33" y="62" text-anchor="middle" font-family="Kaiti TC, STKaiti, KaiTi, BiauKai, DFKai-SB, serif" font-size="58" font-weight="700" fill="{INK}">{glyph}</text>
  </g>
</svg>
'''
