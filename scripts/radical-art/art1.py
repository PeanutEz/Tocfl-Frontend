from lib import *

A = {
    # 一 một nét ngang: một que tính + hướng viết
    1: T(75, 52, "1", 30) + R(22, 92, 106, 10, GOLD, "#a87420", 2, 5) + stroke("M24 74 H118"),
    # 丨 nét sổ: cây gậy cắm thẳng xuống đất
    2: ground(132) + L("M75 22 V128", BROWN, 10) + stroke("M100 26 V112", w=7),
    # 丶 chấm: ngọn đèn dầu, giọt lửa trên bấc
    3: F("M40 118 Q75 140 110 118 L102 104 H48 Z", GOLD, "#a87420") + L("M75 104 V90", INK, 4)
       + F("M75 40 C88 60 92 72 75 88 C58 72 62 60 75 40 Z", ORANGE, DORANGE) + F("M75 62 C81 70 82 76 75 84 C68 76 69 70 75 62 Z", YEL, None),
    # 丿 nét phẩy: nhát quét chéo từ phải xuống trái
    4: L("M112 30 C102 74 76 108 34 128", LGRAY, 16) + stroke("M112 30 C102 74 76 108 40 125"),
    # 乙 mầm cây uốn mình vươn lên
    5: ground(134) + L("M40 40 H96 L52 96 Q44 122 74 124 H112 V104", GREEN, 9) + F("M96 40 C108 26 124 28 128 36 C118 44 106 46 96 40 Z", LGREEN, DGREEN, 2),
    # 亅 lưỡi câu có móc
    6: L("M20 22 H130", BROWN, 3) + L("M80 22 V40", GRAY, 2) + L("M80 40 V112 Q80 132 60 128 Q48 124 52 110", METAL, 7) + F("M52 110 L44 104 L56 102 Z", METAL, DGRAY, 1.5),
    # 二 hai nét: trời (ngắn) và đất (dài)
    7: C(75, 34, 9, YEL, ORANGE, 2) + stroke("M46 62 H104") + L("M20 112 H130", BROWN, 10) + F("M30 112 Q50 96 70 112 Z", GREEN, None),
    # 亠 cái nắp nồi có núm
    8: F("M30 112 H120 L112 136 H38 Z", DGRAY, INK) + F("M22 100 Q75 58 128 100 Z", METAL, INK) + C(75, 66, 9, RED, DRED),
    # 人 người đang bước
    9: C(80, 34, 12, SKIN, INK, 2.5) + L("M80 47 L58 128", INK, 7) + L("M78 62 L104 128", INK, 7) + L("M79 58 L56 84 M80 58 L100 80", INK, 5) + ground(132, 30, 126),
    # 儿 đôi chân đứa trẻ đang chạy
    10: C(75, 32, 15, SKIN, INK) + F("M58 52 H92 V84 H58 Z", "#7fb3d5", INK) + L("M64 84 Q60 110 40 126", INK, 7) + L("M86 84 V118 Q88 128 106 124", INK, 7),
    # 入 mũi tên đi vào cửa lều
    11: F("M75 30 L128 128 H22 Z", "#e8d3a6", BROWN) + F("M75 70 L98 128 H52 Z", "#7a5230", None) + L("M16 108 H58", RED, 6) + F("M58 98 L72 108 L58 118 Z", RED, None),
    # 八 quả táo tách làm hai
    12: F("M70 40 C40 38 30 70 40 96 C48 116 64 122 70 112 Z", "#e74c3c", DRED) + F("M80 40 C110 38 120 70 110 96 C102 116 86 122 80 112 Z", "#e74c3c", DRED)
        + L("M60 130 L28 136 M90 130 L122 136", RED, 4) + L("M75 26 V40", BROWN, 4),
    # 冂 bức tường bao ba mặt, cỏ ở ngoài
    13: L("M30 132 V38 H120 V132", BROWN, 10) + "".join(L(f"M{x} 136 l4 -10 l4 10", GREEN, 3) for x in (14, 128)) + L("M42 50 H108", LBROWN, 3, dash="6 6"),
    # 冖 tấm khăn trùm lên chiếc hộp
    14: R(44, 86, 62, 46, LBROWN, BROWN) + F("M24 112 Q22 70 40 64 H110 Q128 70 126 112 Q112 100 104 112 Q90 98 75 112 Q60 98 46 112 Q36 100 24 112 Z", "#c0392b", DRED),
    # 冫 nước đóng băng: cột băng và hai giọt
    15: L("M20 32 H130", "#7fb3d5", 6) + "".join(F(f"M{x} 34 L{x + 6} {34 + h} L{x + 12} 34 Z", "#d6eaf8", "#7fb3d5", 2) for x, h in [(28, 40), (52, 64), (78, 46), (102, 70)])
        + G(F("M0 -12 C-8 0 -9 6 -9 9 A9 9 0 0 0 9 9 C9 6 8 0 0 -12 Z", "#aed6f1", "#5dade2", 2), 50, 122) + G(F("M0 -12 C-8 0 -9 6 -9 9 A9 9 0 0 0 9 9 C9 6 8 0 0 -12 Z", "#aed6f1", "#5dade2", 2), 92, 130),
    # 几 cái bàn thấp hai chân
    16: ground(132) + F("M26 66 Q75 56 124 66 L120 76 H30 Z", LBROWN, BROWN) + L("M40 76 Q36 106 28 128", BROWN, 7) + L("M110 76 Q114 106 124 128", BROWN, 7) + C(75, 54, 7, ORANGE, DORANGE, 2),
    # 凵 hố sâu / hộp mở miệng lên trên
    17: F("M18 60 H44 V112 H106 V60 H132 V136 H18 Z", "#a0785a", BROWN) + F("M44 60 H106 V112 H44 Z", "#4e342e", None) + L("M30 60 Q75 40 120 60", BROWN, 2, dash="4 5"),
    # 刀 con dao
    18: F("M30 98 L104 34 Q118 30 114 46 L52 112 Z", METAL, DGRAY) + L("M40 104 L108 42", WHITE, 2) + F("M26 94 L54 120 L44 132 L14 106 Z", "#6d4c41", INK) + C(32, 112, 3, GOLD, None),
    # 力 cánh tay gồng sức
    19: F("M20 118 Q30 76 64 70 Q70 40 92 36 Q112 34 112 54 Q110 70 92 72 Q88 96 60 104 Q48 118 20 118 Z", SKIN, INK)
        + L("M70 60 Q82 50 94 52", "#d9a77a", 3) + L("M112 30 l8 -8 M120 46 l10 -2 M104 22 l2 -10", ORANGE, 3),
    # 勹 người cúi xuống vòng tay ôm vật
    20: C(42, 42, 11, SKIN, INK) + L("M48 52 Q104 40 108 92 Q110 130 64 128", INK, 7) + L("M56 60 Q86 76 72 104", INK, 5) + C(76, 96, 16, ORANGE, DORANGE),
    # 匕 cái thìa
    21: E(54, 104, 22, 28, METAL, DGRAY) + E(54, 104, 14, 19, "#dfe6e9", None) + L("M64 80 L118 26", DGRAY, 8) + L("M64 80 L118 26", METAL, 4),
    # 匚 cái hòm mở một bên
    22: F("M30 36 H124 V52 H48 V108 H124 V124 H30 Z", LBROWN, BROWN) + L("M38 44 H116 M38 116 H116", BROWN, 2) + R(64, 70, 36, 30, GOLD, "#a87420", 2),
    # 匸 hộp có nắp che kín đồ bên trong
    23: F("M30 46 H120 V128 H30 Z", LBROWN, BROWN) + F("M22 36 H128 V50 H22 Z", BROWN, INK) + C(75, 90, 14, YEL, ORANGE, 2.5, ) + R(28, 56, 92, 66, "#c08a4fcc", None),
    # 十 hai tay xòe đủ mười ngón
    24: hand(48, 136, 1.0) + hand(104, 136, 1.0) + T(76, 34, "10", 24),
    # 卜 mai rùa nứt để xem bói
    25: E(75, 86, 50, 40, "#c9a26b", BROWN, 3) + L("M75 48 V124 M75 82 L108 62", INK, 4) + L("M50 70 L60 100 M100 100 L90 110", "#7a5230", 2) + C(75, 30, 5, ORANGE, None),
    # 卩 người quỳ gối
    26: C(56, 34, 12, SKIN, INK) + L("M56 46 V92 Q56 104 70 104 H100 V130", INK, 7) + L("M56 60 L84 74", INK, 5) + ground(134),
    # 厂 vách núi dốc
    27: F("M20 40 H128 V54 H52 V136 H20 Z", "#a1887f", "#5d4037") + L("M30 60 V128 M40 70 V120", "#8d6e63", 3) + L("M70 136 H132", SAND, 3) + C(110, 30, 7, YEL, ORANGE, 2),
    # 厶 vòng tay khép kín giữ đồ riêng
    28: F("M75 30 L110 112 H40 Z", "#d7ccc8", "#5d4037", 3) + C(75, 96, 12, GOLD, "#a87420") + R(64, 62, 22, 18, DGRAY, INK, 2) + L("M68 62 V54 Q75 46 82 54 V62", INK, 3),
    # 又 bàn tay phải
    29: hand(80, 136, 1.15) + L("M24 70 Q34 60 44 70", RED, 3),
    # 口 cái miệng
    30: F("M22 80 Q75 30 128 80 Q75 132 22 80 Z", PINK, INK, 3) + F("M30 80 Q75 112 120 80 Q75 92 30 80 Z", "#7a1f2b", None)
        + L("M48 72 Q75 64 102 72", WHITE, 5) + L("M58 98 Q75 104 92 98", "#f3a0a0", 6),
    # 囗 hàng rào vây quanh
    31: R(26, 34, 98, 98, "#eaf5e1", BROWN, 3, 2) + "".join(L(f"M{x} 28 V138", BROWN, 4) for x in (26, 58, 92, 124)) + L("M22 60 H128 M22 106 H128", LBROWN, 4) + tree(75, 108, 0.55),
    # 土 mầm cây mọc lên từ ụ đất
    32: F("M14 136 Q75 96 136 136 Z", "#a0785a", "#6d4c41") + L("M75 112 V58", GREEN, 6) + F("M75 76 C60 60 44 62 40 70 C52 80 66 80 75 76 Z", LGREEN, DGREEN, 2) + F("M75 64 C90 48 106 50 110 58 C98 68 84 68 75 64 Z", LGREEN, DGREEN, 2),
    # 士 kẻ sĩ đội mũ, cầm quyển sách
    33: R(56, 22, 38, 8, BLACK, None, 0, 2) + C(75, 42, 13, SKIN, INK) + F("M50 58 H100 L110 132 H40 Z", "#5b7db1", INK) + R(84, 76, 30, 22, PAPER, BROWN, 2, 2) + L("M99 76 V98", BROWN, 2),
    # 夂 bàn chân bước đến từ phía sau
    34: foot(54, 108, 1.0, rot=-15) + foot(100, 62, 1.0, rot=-15) + L("M20 140 Q60 120 120 30", SAND, 2, dash="5 6"),
    # 夊 bước chân chậm chạp, có con ốc sên
    35: foot(46, 70, 0.8) + foot(70, 76, 0.8) + E(104, 120, 20, 12, "#c9a26b", "#7a5230") + C(104, 112, 13, "#e8b04b", "#7a5230") + L("M84 120 L72 110 M76 110 l-4 -8", "#7a5230", 3),
    # 夕 trăng lưỡi liềm buổi chiều
    36: R(12, 14, 126, 132, "#34495e", None, 0, 8) + F("M92 34 A44 44 0 1 0 92 122 A60 60 0 0 1 92 34 Z", YEL, ORANGE) + C(110, 48, 3, WHITE, None) + C(122, 80, 2, WHITE, None) + C(28, 30, 2, WHITE, None),
    # 大 người dang rộng tay chân
    37: C(75, 30, 12, SKIN, INK) + L("M75 42 V92 M20 62 H130 M75 92 L42 136 M75 92 L108 136", INK, 7),
    # 女 người phụ nữ quỳ, tay khoanh
    38: C(76, 34, 13, SKIN, INK) + F("M62 26 Q76 8 90 26 Q96 50 92 64 L86 40 Q76 30 66 40 L60 64 Q56 50 62 26 Z", "#3e2723", None)
        + F("M60 52 H92 L108 130 H44 Z", "#e57399", INK) + L("M60 80 L92 96 M92 80 L60 96", INK, 4),
    # 子 em bé quấn tã, dang tay
    39: C(75, 38, 16, SKIN, INK) + L("M68 36 h2 M80 36 h2", INK, 3) + L("M70 44 Q75 48 80 44", INK, 2) + L("M28 66 H122", INK, 7) + F("M58 56 H92 V100 Q92 132 75 132 Q58 132 58 100 Z", "#f5e1a4", INK),
    # 宀 mái nhà che chở
    40: roof(75, 28, 120) + R(36, 76, 78, 56, "#f5e6c8", BROWN) + R(64, 98, 22, 34, BROWN, INK, 2, 2) + R(44, 86, 14, 12, LBLUE, INK, 2, 1),
    # 寸 bàn tay, chấm ở cổ tay (một tấc)
    41: hand(70, 120, 1.0) + L("M56 120 V140 M84 120 V140", INK, 3) + C(76, 132, 6, RED, None) + L("M100 132 H128 M106 128 V136 M114 128 V136 M122 128 V136", DGRAY, 2),
    # 小 ba hạt nhỏ: hạt cát / hạt đậu
    42: C(75, 64, 12, LBROWN, BROWN) + C(40, 104, 10, LBROWN, BROWN) + C(110, 104, 10, LBROWN, BROWN) + L("M75 82 V130", BROWN, 3, dash="3 5") + T(75, 36, "...", 22, DGRAY),
    # 尢 người chân què chống gậy
    43: C(64, 32, 12, SKIN, INK) + L("M64 44 V90 M64 56 L94 72 M64 90 L44 132 M64 90 Q78 108 72 118", INK, 7) + L("M94 72 V134", BROWN, 5) + ground(136),
    # 尸 người nằm nghiêng nghỉ
    44: R(18, 102, 116, 14, LBROWN, BROWN) + C(34, 86, 11, SKIN, INK) + F("M44 80 H118 Q126 92 118 100 H44 Z", "#7fb3d5", INK) + L("M22 116 V132 M130 116 V132", BROWN, 5),
    # 屮 mầm cỏ vừa nhú
    45: F("M14 136 Q75 108 136 136 Z", "#a0785a", "#6d4c41") + L("M75 122 V56", GREEN, 6) + F("M75 92 C52 82 40 66 44 54 C60 60 72 74 75 92 Z", LGREEN, DGREEN, 2) + F("M75 80 C98 70 110 54 106 42 C90 48 78 62 75 80 Z", LGREEN, DGREEN, 2),
    # 山 ba ngọn núi
    46: F("M12 132 L44 70 L64 100 L80 34 L104 96 L116 76 L138 132 Z", "#7cb342", "#33691e") + F("M80 34 L90 58 L84 54 L78 60 L72 52 Z", WHITE, None),
    # 川 dòng sông ba nhánh
    47: "".join(L(f"M{x} 20 C{x - 14} 50 {x + 14} 80 {x} 110 C{x - 8} 124 {x} 136 {x} 140", c, 8) for x, c in [(40, BLUE), (75, "#5dade2"), (110, BLUE)]),
    # 工 thước thợ mộc
    48: F("M24 30 H126 V46 H84 V114 H126 V130 H24 V114 H66 V46 H24 Z", METAL, DGRAY) + L("M32 38 H118 M32 122 H118", "#78909c", 2, dash="3 6"),
    # 己 sợi dây cuộn lại (bản thân)
    49: L("M30 36 H112 V74 H40 V118 Q40 132 58 132 H128", "#c0392b", 8) + C(30, 36, 6, "#c0392b", None),
    # 巾 tấm khăn treo trên sào
    50: L("M18 36 H132", BROWN, 6) + L("M75 36 V136", BROWN, 4) + F("M38 40 H112 V112 Q100 104 92 112 Q84 104 75 112 Q66 104 58 112 Q50 104 38 112 Z", "#e57373", DRED) + L("M46 56 H104", WHITE, 3, dash="6 4"),
}
