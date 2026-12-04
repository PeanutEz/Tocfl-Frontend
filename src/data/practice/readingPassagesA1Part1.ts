import type { ReadingPassage } from "./readingPassagesTypes";

export const READING_PASSAGES_A1_PART_1: ReadingPassage[] = [
  // ======================== BÀI 1 ========================
  {
    id: "bai-1",
    label: "Bài 1",
    level: "A1",
    courseTitle: "Lesson 1 · 第一課",
    title: "第一課：歡迎你來臺灣",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "李明華 (Lǐ Mínghuá, người Đài Loan)",
      "陳月美 (Chén Yuèměi, cô gái Việt Nam)",
      "王開文 (Wáng Kāiwén, người Mỹ)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "哪國人 / 是 / 嗎 / 不是 (giới thiệu quốc tịch)",
      "Câu hỏi A不A (要不要, 喜不喜歡) và câu hỏi 嗎",
      "Câu hỏi 呢",
      "Phó từ 很",
      "請 / 喝 / 喜歡 / 烏龍茶 / 咖啡",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "月美、開文來臺灣，明華先生來接他們。明華是臺灣人，他歡迎他們來臺灣。",
        pinyin:
          "Yuèměi, Kāiwén lái Táiwān, Mínghuá xiānshēng lái jiē tāmen. Mínghuá shì Táiwān rén, tā huānyíng tāmen lái Táiwān.",
        vietnamese:
          "Nguyệt Mỹ và Khai Văn đến Đài Loan, ông Minh Hoa đến đón họ. Minh Hoa là người Đài Loan, anh chào mừng họ đến Đài Loan.",
      },
      {
        id: "p2",
        hanzi: "明華問月美是哪國人，月美是越南人。明華問開文是不是日本人，開文不是日本人，他是美國人，他姓王。",
        pinyin:
          "Mínghuá wèn Yuèměi shì nǎ guó rén, Yuèměi shì Yuènán rén. Mínghuá wèn Kāiwén shì bú shì Rìběn rén, Kāiwén bú shì Rìběn rén, tā shì Měiguó rén, tā xìng Wáng.",
        vietnamese:
          "Minh Hoa hỏi Nguyệt Mỹ là người nước nào, Nguyệt Mỹ là người Việt Nam. Minh Hoa hỏi Khai Văn có phải người Nhật không, Khai Văn không phải người Nhật, anh là người Mỹ, anh họ Vương.",
      },
      {
        id: "p3",
        hanzi: "明華請他們喝茶。月美問這是什麼茶。這是烏龍茶，很好喝。臺灣人很喜歡喝茶，月美喜歡喝茶，開文也喜歡喝茶。",
        pinyin:
          "Mínghuá qǐng tāmen hē chá. Yuèměi wèn zhè shì shénme chá. Zhè shì Wūlóng chá, hěn hǎohē. Táiwān rén hěn xǐhuān hē chá, Yuèměi xǐhuān hē chá, Kāiwén yě xǐhuān hē chá.",
        vietnamese:
          "Minh Hoa mời họ uống trà. Nguyệt Mỹ hỏi đây là trà gì. Đây là trà Ô Long, rất ngon. Người Đài Loan rất thích uống trà, Nguyệt Mỹ thích uống trà, Khai Văn cũng thích uống trà.",
      },
      {
        id: "p4",
        hanzi: "明華問月美要不要喝咖啡，月美不喝咖啡，開文也不喝咖啡。",
        pinyin:
          "Mínghuá wèn Yuèměi yào bú yào hē kāfēi, Yuèměi bù hē kāfēi, Kāiwén yě bù hē kāfēi.",
        vietnamese:
          "Minh Hoa hỏi Nguyệt Mỹ có muốn uống cà phê không, Nguyệt Mỹ không uống cà phê, Khai Văn cũng không uống cà phê.",
      },
      {
        id: "p5",
        hanzi: "明華、月美、開文是朋友。",
        pinyin: "Mínghuá, Yuèměi, Kāiwén shì péngyou.",
        vietnamese: "Minh Hoa, Nguyệt Mỹ, Khai Văn là bạn.",
      },
    ],
    newWords: [
      {
        word: "也",
        pinyin: "yě",
        partOfSpeech: "Phó từ",
        meaning: "cũng",
        example: "開文也不喝咖啡。(Khai Văn cũng không uống cà phê.)",
      },
      {
        word: "朋友",
        pinyin: "péngyou",
        partOfSpeech: "Danh từ",
        meaning: "bạn bè",
        example: "他們是朋友。(Họ là bạn.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 也",
      detail: "Đứng sau chủ ngữ, trước động từ. Khi có phủ định thì 也 đứng trước 不.",
      correctExample: "開文也不喝咖啡。",
      wrongExample: "開文不也喝咖啡。",
    },
    trueFalse: [
      { id: "tf-1", statement: "月美是臺灣人。", answer: false, points: 3, explanation: "Sai. Đoạn 2 ghi rõ: 月美是越南人 (Nguyệt Mỹ là người Việt Nam)." },
      { id: "tf-2", statement: "明華先生來接月美、開文。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 月美、開文來臺灣，明華先生來接他們。" },
      { id: "tf-3", statement: "開文是日本人。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 開文不是日本人，他是美國人。" },
      { id: "tf-4", statement: "月美喝咖啡。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 月美不喝咖啡。" },
      { id: "tf-5", statement: "開文喜歡喝茶。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 月美喜歡喝茶，開文也喜歡喝茶。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "月美是哪國人？", options: [{ key: "A", label: "日本人" }, { key: "B", label: "越南人" }, { key: "C", label: "臺灣人" }], answer: "B", points: 5 },
      { id: "mc-2", question: "這是什麼茶？", options: [{ key: "A", label: "咖啡" }, { key: "B", label: "日本茶" }, { key: "C", label: "烏龍茶" }], answer: "C", points: 5 },
      { id: "mc-3", question: "開文姓什麼？", options: [{ key: "A", label: "李" }, { key: "B", label: "陳" }, { key: "C", label: "王" }], answer: "C", points: 5 },
      { id: "mc-4", question: "月美要不要喝咖啡？", options: [{ key: "A", label: "要" }, { key: "B", label: "不要" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "明華是哪國人？", points: 5, sampleAnswer: "明華是臺灣人。", rubric: "明華 (1đ) + 是 (2đ) + 臺灣人 (2đ). Trả lời \"臺灣人\" hoặc \"他是臺灣人\" được 4đ." },
      { id: "oe-2", question: "開文是不是日本人？", points: 5, sampleAnswer: "不是，開文不是日本人。", rubric: "不是 (2đ) + 開文不是日本人 (3đ). Chỉ trả lời \"不是\" được 2đ." },
      { id: "oe-3", question: "你是哪國人？你喜歡喝什麼？", points: 5, note: "Câu hỏi mở: trả lời theo ý bạn, viết ít nhất 2 câu.", sampleAnswer: "我是越南人，我喜歡喝茶。", rubric: "Câu đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 是…人 / 喜歡 (1đ)." },
    ],
    transformTitle: "Bài 4 · Đổi câu trần thuật thành câu hỏi dạng A不A",
    transformABuA: [
      { id: "abua-1", statement: "月美喝茶。", prefix: "月美", fullPatterns: ["喝不喝茶"], partialPatterns: ["喝不喝"], modelAnswer: "月美喝不喝茶？", points: 5, partialPoints: 3, note: "Chỉ viết đúng dạng V不V (喝不喝) được 3đ, viết đủ cả câu được 5đ. Không thêm 嗎 cuối câu." },
      { id: "abua-2", statement: "開文是美國人。", prefix: "開文", fullPatterns: ["是不是美國人", "是不是美国人"], partialPatterns: ["是不是"], modelAnswer: "開文是不是美國人？", points: 5, partialPoints: 3, note: "Chỉ viết đúng dạng V不V (是不是) được 3đ, viết đủ cả câu được 5đ. Không thêm 嗎 cuối câu." },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Nguyệt Mỹ là người Việt Nam.", modelAnswer: "月美是越南人。", pinyin: "Yuèměi shì Yuènán rén.", points: 6, criteria: "月美 (2đ) · 是 (2đ) · 越南人 (2đ)", checks: [{ label: "月美", points: 2, patterns: ["月美"] }, { label: "是", points: 2, patterns: ["是"] }, { label: "越南人", points: 2, patterns: ["越南人"] }] },
      { id: "tr-2", index: 2, vietnamese: "Minh Hoa là người Đài Loan, anh ấy rất thích uống trà.", modelAnswer: "明華是臺灣人，他很喜歡喝茶。", pinyin: "Mínghuá shì Táiwān rén, tā hěn xǐhuān hē chá.", points: 8, criteria: "明華是臺灣人 (2đ) · 他 (1đ) · 很 (2đ) · 喜歡 (2đ) · 喝茶 (1đ)", checks: [{ label: "明華是臺灣人", points: 2, patterns: ["明華是臺灣人", "明華是台灣人", "明华是台湾人"] }, { label: "他", points: 1, patterns: ["他"] }, { label: "很", points: 2, patterns: ["很"] }, { label: "喜歡", points: 2, patterns: ["喜歡", "喜欢"] }, { label: "喝茶", points: 1, patterns: ["喝茶"] }] },
      { id: "tr-3", index: 3, vietnamese: "Khai Văn không uống cà phê, Nguyệt Mỹ cũng không uống cà phê.", modelAnswer: "開文不喝咖啡，月美也不喝咖啡。", pinyin: "Kāiwén bù hē kāfēi, Yuèměi yě bù hē kāfēi.", points: 8, criteria: "開文不喝咖啡 (3đ) · 月美 (1đ) · 也不 (3đ) · 咖啡 (1đ)", checks: [{ label: "開文不喝咖啡", points: 3, patterns: ["開文不喝咖啡", "开文不喝咖啡"] }, { label: "月美", points: 1, patterns: ["月美"] }, { label: "也不", points: 3, patterns: ["也不"] }, { label: "咖啡 (vế 2)", points: 1, patterns: ["也不喝咖啡"] }] },
      { id: "tr-4", index: 4, vietnamese: "Minh Hoa hỏi Nguyệt Mỹ: \"Bạn có muốn uống cà phê không?\"", modelAnswer: "明華問月美：「你要不要喝咖啡？」", pinyin: "Mínghuá wèn Yuèměi: \"Nǐ yào bú yào hē kāfēi?\"", points: 8, criteria: "明華問月美 (3đ) · 你要不要 (4đ) · 喝咖啡 (1đ)", checks: [{ label: "明華問月美", points: 3, patterns: ["明華問月美", "明华问月美"] }, { label: "你要不要", points: 4, patterns: ["你要不要"] }, { label: "喝咖啡", points: 1, patterns: ["喝咖啡"] }] },
      { id: "tr-5", index: 5, vietnamese: "Tôi thích uống trà, còn bạn?", modelAnswer: "我喜歡喝茶，你呢？", pinyin: "Wǒ xǐhuān hē chá, nǐ ne?", points: 6, criteria: "我喜歡喝茶 (3đ) · 你呢 (3đ)", checks: [{ label: "我喜歡喝茶", points: 3, patterns: ["我喜歡喝茶", "我喜欢喝茶"] }, { label: "你呢", points: 3, patterns: ["你呢"] }] },
      { id: "tr-6", index: 6, vietnamese: "Họ là bạn.", modelAnswer: "他們是朋友。", pinyin: "Tāmen shì péngyou.", points: 4, criteria: "他們 (2đ) · 是朋友 (2đ)", checks: [{ label: "他們", points: 2, patterns: ["他們", "他们"] }, { label: "是朋友", points: 2, patterns: ["是朋友"] }] },
    ],
    acceptedAlternatives: [
      "(2) 他喜歡喝茶 (thiếu 很): trừ 2đ vì đề có từ \"rất\".",
      "(3) 開文不喝咖啡，月美也不喝 (bỏ lặp 咖啡): vẫn đúng ý, chỉ trừ 1đ.",
      "(4) 你要不要喝咖啡？ đúng trọn điểm; 你想不想喝咖啡？ tính nửa điểm cụm \"你要不要\".",
      "Chấp nhận chữ giản thể (越南人 / 明华 / 台湾人 / 咖啡); thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "月美不喝茶，不也喝咖啡", explanation: "Nhầm trật tự giữa 也 và 不", correct: "月美也不喝咖啡" },
      { wrong: "你要不要喝咖啡嗎？", explanation: "A不A và 嗎 không được dùng chung", correct: "你要不要喝咖啡？" },
      { wrong: "月美是人越南", explanation: "Đảo trật tự theo tiếng Việt \"người Việt Nam\"", correct: "月美是越南人" },
      { wrong: "他喜歡很喝茶", explanation: "Đặt 很 sai vị trí (phải đứng trước 喜歡)", correct: "他很喜歡喝茶" },
      { wrong: "我喜歡喝茶，你嗎？", explanation: "Dùng 嗎 thay cho 呢 trong câu hỏi \"còn bạn?\"", correct: "我喜歡喝茶，你呢？" },
      { wrong: "他們都朋友", explanation: "Thiếu động từ 是 trước danh từ", correct: "他們是朋友" },
      { wrong: "開文是不是美國人嗎？", explanation: "Dùng lẫn dạng chính phản A不A và trợ từ 嗎", correct: "開文是不是美國人？" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: 也 phải đứng trước 不; A不A không dùng chung với 嗎; \"còn bạn?\" dùng 呢.",
    footerNote: "Biên soạn dựa trên tài liệu Lesson-1.md (第一課：歡迎你來臺灣). Chỉ thêm 2 từ mới: 也, 朋友.",
  },

  // ======================== BÀI 2 ========================
  {
    id: "bai-2",
    label: "Bài 2",
    level: "A1",
    courseTitle: "Lesson 2 · 第二課",
    title: "第二課：我的家人",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "安同 (Āntóng)",
      "怡君 (Yíjūn)",
      "明華 (Mínghuá)",
      "田中誠一 (Tiánzhōng Chéngyī)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Giới thiệu thành viên gia đình (爸爸、媽媽、哥哥、姐姐、妹妹)",
      "Hỏi số lượng với 有幾個人 / 兩個 (dùng 兩 trước lượng từ)",
      "Câu hỏi 有沒有 và trợ từ kết cấu 的",
      "Phó từ 都 (đều) và miêu tả sở thích (照相、看書)",
    ],
    paragraphs: [
      {
        id: "b2-p1",
        hanzi: "今天安同到怡君家玩。怡君家的房子很漂亮，牆上有一張好看的照片。",
        pinyin:
          "Jīntiān Āntóng dào Yíjūn jiā wán. Yíjūn jiā de fángzi hěn piàoliang, qiáng shàng yǒu yì zhāng hǎokàn de zhàopiàn.",
        vietnamese:
          "Hôm nay An Đồng đến nhà Di Quân chơi. Ngôi nhà của Di Quân rất đẹp, trên tường có một bức ảnh rất đẹp mắt.",
      },
      {
        id: "b2-p2",
        hanzi: "照片裡有怡君的爸爸、媽媽和姐姐。怡君的家人都很喜歡照相，安同還以為她姐姐是妹妹。",
        pinyin:
          "Zhàopiàn lǐ yǒu Yíjūn de bàba, māma hàn jiějie. Yíjūn de jiārén dōu hěn xǐhuān zhàoxiàng, Āntóng hái yǐwéi tā jiějie shì mèimei.",
        vietnamese:
          "Trong bức ảnh có bố, mẹ và chị gái của Di Quân. Người nhà Di Quân đều rất thích chụp ảnh, An Đồng còn tưởng chị gái cô ấy là em gái.",
      },
      {
        id: "b2-p3",
        hanzi: "另一天，田中誠一也到明華家玩。明華的媽媽問田中有幾個家人，田中說他家有五個人，他有兩個妹妹，沒有哥哥。",
        pinyin:
          "Lìng yì tiān, Tiánzhōng Chéngyī yě dào Mínghuá jiā wán. Mínghuá de māma wèn Tiánzhōng yǒu jǐ ge jiārén, Tiánzhōng shuō tā jiā yǒu wǔ ge rén, tā yǒu liǎng ge mèimei, méiyǒu gēge.",
        vietnamese:
          "Một hôm khác, Điền Trung Thành Nhất cũng đến nhà Minh Hoa chơi. Mẹ Minh Hoa hỏi Điền Trung có mấy người nhà, Điền Trung nói nhà anh có năm người, anh có hai em gái, không có anh trai.",
      },
      {
        id: "b2-p4",
        hanzi: "田中看見明華家有很多書。明華說那些書都是他哥哥的，他哥哥是老師，很喜歡看書，工作也很忙。",
        pinyin:
          "Tiánzhōng kànjiàn Mínghuá jiā yǒu hěn duō shū. Mínghuá shuō nàxiē shū dōu shì tā gēge de, tā gēge shì lǎoshī, hěn xǐhuān kànshū, gōngzuò yě hěn máng.",
        vietnamese:
          "Điền Trung nhìn thấy nhà Minh Hoa có rất nhiều sách. Minh Hoa nói những quyển sách đó đều là của anh trai mình, anh trai cậu là giáo viên, rất thích đọc sách, công việc cũng rất bận.",
      },
    ],
    newWords: [
      {
        word: "以為",
        pinyin: "yǐwéi",
        partOfSpeech: "Động từ",
        meaning: "tưởng rằng, cứ ngỡ là",
        example: "安同以為她姐姐是妹妹。(An Đồng cứ tưởng chị gái cô ấy là em gái.)",
      },
      {
        word: "看見",
        pinyin: "kànjiàn",
        partOfSpeech: "Động từ",
        meaning: "nhìn thấy",
        example: "我看見他家有很多書。(Tôi nhìn thấy nhà anh ấy có rất nhiều sách.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 兩 và 二",
      detail: "Trước lượng từ (個、張、本…) luôn dùng 兩, không dùng 二.",
      correctExample: "我有兩個妹妹。",
      wrongExample: "我有二個妹妹。",
    },
    trueFalse: [
      { id: "b2-tf-1", statement: "怡君家的房子很漂亮。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 怡君家的房子很漂亮。" },
      { id: "b2-tf-2", statement: "照片裡的人是怡君的妹妹。", answer: false, points: 3, explanation: "Sai. Đoạn 2: Người đó là chị gái (姐姐) của Di Quân, không phải em gái." },
      { id: "b2-tf-3", statement: "田中家有五個人。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 田中說他家有五個人。" },
      { id: "b2-tf-4", statement: "田中有兩個哥哥。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 他有兩個妹妹，沒有哥哥。" },
      { id: "b2-tf-5", statement: "明華的哥哥是老師。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 他哥哥是老師，很喜歡看書。" },
    ],
    multipleChoice: [
      { id: "b2-mc-1", question: "怡君的家人都喜歡做什麼？", options: [{ key: "A", label: "喝咖啡" }, { key: "B", label: "照相" }, { key: "C", label: "看書" }], answer: "B", points: 5 },
      { id: "b2-mc-2", question: "田中有幾個妹妹？", options: [{ key: "A", label: "一個" }, { key: "B", label: "兩個" }, { key: "C", label: "三個" }], answer: "B", points: 5 },
      { id: "b2-mc-3", question: "明華家的書都是誰的？", options: [{ key: "A", label: "明華的" }, { key: "B", label: "明華媽媽的" }, { key: "C", label: "明華哥哥的" }], answer: "C", points: 5 },
      { id: "b2-mc-4", question: "明華的哥哥喜歡做什麼？", options: [{ key: "A", label: "看書" }, { key: "B", label: "照相" }, { key: "C", label: "打球" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "b2-oe-1", question: "田中家有幾個人？", points: 5, sampleAnswer: "田中家有五個人。", rubric: "田中家 (1đ) + 有 (2đ) + 五個人 (2đ)." },
      { id: "b2-oe-2", question: "明華的哥哥是做什麼的？", points: 5, sampleAnswer: "明華的哥哥是老師。", rubric: "Chủ ngữ (2đ) + 是老師 (3đ)." },
      { id: "b2-oe-3", question: "你家有幾個人？你有沒有兄弟姐妹？", points: 5, note: "Câu hỏi mở: giới thiệu gia đình bạn trong ít nhất 2 câu.", sampleAnswer: "我家有四個人。我有一個姐姐，沒有哥哥。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 有 / 沒有 (1đ)." },
    ],
    transformTitle: "Bài 4 · Đổi sang câu hỏi 有沒有 hoặc 幾",
    transformABuA: [
      { id: "b2-tr4-1", statement: "田中有哥哥。", prefix: "田中", fullPatterns: ["有沒有哥哥", "有没有哥哥"], partialPatterns: ["有沒有", "有没有"], modelAnswer: "田中有沒有哥哥？", points: 5, partialPoints: 3, note: "Đổi 有 thành 有沒有, không thêm 嗎 ở cuối câu." },
      { id: "b2-tr4-2", statement: "我家有五個人。(Hỏi số lượng với 幾)", prefix: "你家", fullPatterns: ["有幾個人", "有几个人"], partialPatterns: ["幾個人", "几个人"], modelAnswer: "你家有幾個人？", points: 5, partialPoints: 3, note: "Dùng 幾個人 để hỏi số lượng người dưới 10." },
    ],
    translations: [
      { id: "b2-t1", index: 1, vietnamese: "Đây là bố và mẹ của tôi.", modelAnswer: "這是我爸爸、媽媽。", pinyin: "Zhè shì wǒ bàba, māma.", points: 6, criteria: "這是 (2đ) · 我 (1đ) · 爸爸媽媽 (3đ)", checks: [{ label: "這是", points: 2, patterns: ["這是", "这是"] }, { label: "我", points: 1, patterns: ["我"] }, { label: "爸爸媽媽", points: 3, patterns: ["爸爸、媽媽", "爸爸媽媽", "爸爸和媽媽", "爸爸妈妈", "爸爸和妈妈"] }] },
      { id: "b2-t2", index: 2, vietnamese: "Bức ảnh này rất đẹp.", modelAnswer: "這張照片很好看。", pinyin: "Zhè zhāng zhàopiàn hěn hǎokàn.", points: 6, criteria: "這張 (2đ) · 照片 (2đ) · 很好看 (2đ)", checks: [{ label: "這張", points: 2, patterns: ["這張", "这张"] }, { label: "照片", points: 2, patterns: ["照片"] }, { label: "很好看", points: 2, patterns: ["很好看", "很漂亮"] }] },
      { id: "b2-t3", index: 3, vietnamese: "Nhà bạn có mấy người?", modelAnswer: "你家有幾個人？", pinyin: "Nǐ jiā yǒu jǐ ge rén?", points: 6, criteria: "你家 (2đ) · 有 (2đ) · 幾個人 (2đ)", checks: [{ label: "你家", points: 2, patterns: ["你家", "妳家"] }, { label: "有", points: 2, patterns: ["有"] }, { label: "幾個人", points: 2, patterns: ["幾個人", "几个人"] }] },
      { id: "b2-t4", index: 4, vietnamese: "Tôi có hai em gái, không có anh trai.", modelAnswer: "我有兩個妹妹，沒有哥哥。", pinyin: "Wǒ yǒu liǎng ge mèimei, méiyǒu gēge.", points: 8, criteria: "我有 (1đ) · 兩個妹妹 (4đ) · 沒有哥哥 (3đ)", checks: [{ label: "我有", points: 1, patterns: ["我有"] }, { label: "兩個妹妹", points: 4, patterns: ["兩個妹妹", "两个妹妹"] }, { label: "沒有哥哥", points: 3, patterns: ["沒有哥哥", "没有哥哥"] }] },
      { id: "b2-t5", index: 5, vietnamese: "Những cuốn sách này đều là của anh trai tôi.", modelAnswer: "這些書都是我哥哥的。", pinyin: "Zhèxiē shū dōu shì wǒ gēge de.", points: 8, criteria: "書 (2đ) · 都是 (3đ) · 我哥哥的 (3đ)", checks: [{ label: "書", points: 2, patterns: ["書", "书"] }, { label: "都是", points: 3, patterns: ["都是"] }, { label: "我哥哥的", points: 3, patterns: ["我哥哥的", "哥哥的"] }] },
      { id: "b2-t6", index: 6, vietnamese: "Anh ấy là giáo viên, rất thích đọc sách.", modelAnswer: "他是老師，很喜歡看書。", pinyin: "Tā shì lǎoshī, hěn xǐhuān kànshū.", points: 6, criteria: "他是老師 (3đ) · 很喜歡看書 (3đ)", checks: [{ label: "他是老師", points: 3, patterns: ["他是老師", "他是老师"] }, { label: "很喜歡看書", points: 3, patterns: ["很喜歡看書", "很喜欢看书"] }] },
    ],
    acceptedAlternatives: [
      "(2) 這張照片很好看 hoặc 這張照片很漂亮 đều đúng.",
      "(4) Phủ định của 有 bắt buộc dùng 沒有 (không dùng 不有).",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "我有二個妹妹", explanation: "Dùng 二 thay 兩 trước lượng từ 個", correct: "我有兩個妹妹" },
      { wrong: "我不有哥哥", explanation: "Phủ định của 有 phải dùng 沒有", correct: "我沒有哥哥" },
      { wrong: "你家有幾個嗎？", explanation: "Câu hỏi có đại từ nghi vấn 幾 không dùng 嗎", correct: "你家有幾個人？" },
      { wrong: "照片都很漂亮", explanation: "Đặt 都 cho số ít không hợp lý", correct: "這張照片很漂亮" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: trước lượng từ dùng 兩 (không dùng 二); phủ định của 有 là 沒有; 幾 không dùng kèm 嗎.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 2 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 3 ========================
  {
    id: "bai-3",
    label: "Bài 3",
    level: "A1",
    courseTitle: "Lesson 3 · 第三課",
    title: "第三課：運動、看電影與週末計畫",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "安同 (Āntóng)",
      "田中 (Tiánzhōng)",
      "如玉 (Rúyù)",
      "月美 (Yuèměi)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Từ vựng thể thao & giải trí (聽音樂、運動、打網球、打棒球、游泳、打籃球、踢足球、看電影)",
      "Phân biệt động từ chơi thể thao: 打 (bằng tay: 網球、棒球、籃球) và 踢 (bằng chân: 足球)",
      "Câu hỏi đề nghị & lựa chọn (怎麼樣、好不好、還是、要不要)",
      "Động từ năng nguyện 可以 (có thể) và phó từ 都 (đều), 常 (thường), 一起 (cùng nhau)",
    ],
    paragraphs: [
      {
        id: "b3-p1",
        hanzi: "田中不喜歡聽音樂，也不喜歡打網球。他喜歡運動，平常最喜歡打棒球和游泳。",
        pinyin:
          "Tiánzhōng bù xǐhuān tīng yīnyuè, yě bù xǐhuān dǎ wǎngqiú. Tā xǐhuān yùndòng, píngcháng zuì xǐhuān dǎ bàngqiú hàn yóuyǒng.",
        vietnamese:
          "Điền Trung không thích nghe nhạc, cũng không thích chơi quần vợt. Cậu thích vận động, bình thường thích nhất là chơi bóng chày và bơi lội.",
      },
      {
        id: "b3-p2",
        hanzi: "安同常打籃球，也常踢足球。田中覺得踢足球很好玩。明天是週末，他們約好明天早上一起去踢足球。",
        pinyin:
          "Āntóng cháng dǎ lánqiú, yě cháng tī zúqiú. Tiánzhōng juéde tī zúqiú hěn hǎowán. Míngtiān shì zhōumò, tāmen yuēhǎo míngtiān zǎoshàng yìqǐ qù tī zúqiú.",
        vietnamese:
          "An Đồng thường chơi bóng rổ, cũng thường đá bóng. Điền Trung thấy đá bóng rất vui. Ngày mai là cuối tuần, họ hẹn nhau sáng mai cùng đi đá bóng.",
      },
      {
        id: "b3-p3",
        hanzi: "今天晚上，如玉找月美去看電影。美國電影、臺灣電影，月美都想看。如玉提議看臺灣電影，月美很高興，因為看電影可以學中文。",
        pinyin:
          "Jīntiān wǎnshàng, Rúyù zhǎo Yuèměi qù kàn diànyǐng. Měiguó diànyǐng, Táiwān diànyǐng, Yuèměi dōu xiǎng kàn. Rúyù tíyì kàn Táiwān diànyǐng, Yuèměi hěn gāoxìng, yīnwèi kàn diànyǐng kěyǐ xué Zhōngwén.",
        vietnamese:
          "Tối nay, Như Ngọc rủ Nguyệt Mỹ đi xem phim. Phim Mỹ hay phim Đài Loan, Nguyệt Mỹ đều muốn xem. Như Ngọc đề nghị xem phim Đài Loan, Nguyệt Mỹ rất vui vì xem phim có thể học tiếng Trung.",
      },
      {
        id: "b3-p4",
        hanzi: "看完電影以前，如玉問月美晚上要不要一起吃晚飯。月美說好，她們決定一起去吃越南菜。",
        pinyin:
          "Kànwán diànyǐng yǐqián, Rúyù wèn Yuèměi wǎnshàng yào bú yào yìqǐ chī wǎnfàn. Yuèměi shuō hǎo, tāmen juédìng yìqǐ qù chī Yuènán cài.",
        vietnamese:
          "Trước khi đi xem phim, Như Ngọc hỏi Nguyệt Mỹ buổi tối có muốn cùng ăn cơm tối không. Nguyệt Mỹ đồng ý, hai bạn quyết định cùng đi ăn món Việt Nam.",
      },
    ],
    newWords: [
      {
        word: "好玩",
        pinyin: "hǎowán",
        partOfSpeech: "Tính từ",
        meaning: "vui, thú vị",
        example: "我覺得踢足球很好玩。(Mình thấy đá bóng rất vui.)",
      },
      {
        word: "可以",
        pinyin: "kěyǐ",
        partOfSpeech: "Động từ năng nguyện",
        meaning: "có thể, được phép",
        example: "看電影可以學中文。(Xem phim có thể học tiếng Trung.)",
      },
    ],
    grammarTip: {
      title: "Phân biệt động từ 打 và 踢 với các môn bóng",
      detail: "Các môn chơi bằng tay dùng 打 (打網球、打棒球、打籃球); môn đá bằng chân dùng 踢 (踢足球).",
      correctExample: "我常打籃球，也常踢足球。",
      wrongExample: "我常打足球。",
    },
    trueFalse: [
      { id: "b3-tf-1", statement: "田中喜歡聽音樂和打網球。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 田中不喜歡聽音樂，也不喜歡打網球。" },
      { id: "b3-tf-2", statement: "田中喜歡打棒球和游泳。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 他喜歡運動，平常最喜歡打棒球和游泳。" },
      { id: "b3-tf-3", statement: "安同和田中明天早上要去踢足球。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 他們約好明天早上一起去踢足球。" },
      { id: "b3-tf-4", statement: "月美只想看美國電影，不想看臺灣電影。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 美國電影、臺灣電影，月美都想看。" },
      { id: "b3-tf-5", statement: "如玉和月美晚上要去吃越南菜。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 她們決定一起去吃越南菜。" },
    ],
    multipleChoice: [
      { id: "b3-mc-1", question: "安同平常做什麼運動？", options: [{ key: "A", label: "打籃球和踢足球" }, { key: "B", label: "打棒球和游泳" }, { key: "C", label: "打網球和游泳" }], answer: "A", points: 5 },
      { id: "b3-mc-2", question: "田中覺得踢足球怎麼樣？", options: [{ key: "A", label: "不好玩" }, { key: "B", label: "很好玩" }, { key: "C", label: "太累了" }], answer: "B", points: 5 },
      { id: "b3-mc-3", question: "如玉和月美今天晚上要看什麼電影？", options: [{ key: "A", label: "美國電影" }, { key: "B", label: "日本電影" }, { key: "C", label: "臺灣電影" }], answer: "C", points: 5 },
      { id: "b3-mc-4", question: "月美為什麼高興看臺灣電影？", options: [{ key: "A", label: "因為可以學中文" }, { key: "B", label: "因為很便宜" }, { key: "C", label: "因為在學校看" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "b3-oe-1", question: "田中喜歡做什麼？他不喜歡做什麼？", points: 5, sampleAnswer: "田中喜歡運動、打棒球和游泳。他不喜歡聽音樂，也不喜歡打網球。", rubric: "Nêu đúng sở thích (3đ) + nêu đúng điều không thích (2đ)." },
      { id: "b3-oe-2", question: "如玉和月美今天晚上要做什麼？", points: 5, sampleAnswer: "今天晚上她們要去看臺灣電影，還要一起去吃越南菜。", rubric: "看臺灣電影 (2.5đ) + 吃越南菜 (2.5đ)." },
      { id: "b3-oe-3", question: "你喜歡運動嗎？週末你常做什麼？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我喜歡運動，我常打籃球和游泳。週末我也喜歡跟朋友去看電影。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng từ vựng Bài 3 (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu hỏi đề nghị & lựa chọn (怎麼樣 / 還是)",
    transformABuA: [
      { id: "b3-tr4-1", statement: "Hỏi bạn muốn xem phim Mỹ hay phim Đài Loan.", prefix: "妳想看", fullPatterns: ["美國電影還是臺灣電影", "美国电影还是台湾电影", "美國電影還是台灣電影"], partialPatterns: ["還是", "还是"], modelAnswer: "妳想看美國電影還是臺灣電影？", points: 5, partialPoints: 3, note: "Câu hỏi lựa chọn dùng 還是, không thêm 嗎 ở cuối." },
      { id: "b3-tr4-2", statement: "Rủ bạn sáng mai đi đá bóng và hỏi ý kiến (thấy sao?).", prefix: "我們明天早上去踢足球，", fullPatterns: ["怎麼樣", "怎么样", "好不好"], partialPatterns: ["怎麼", "怎么", "好不"], modelAnswer: "我們明天早上去踢足球，怎麼樣？", points: 5, partialPoints: 3, note: "Dùng 怎麼樣？ hoặc 好不好？ ở cuối câu để hỏi ý kiến." },
    ],
    translations: [
      { id: "b3-t1", index: 1, vietnamese: "Mình không thích nghe nhạc, mình thích vận động.", modelAnswer: "我不喜歡聽音樂，我喜歡運動。", pinyin: "Wǒ bù xǐhuān tīng yīnyuè, wǒ xǐhuān yùndòng.", points: 6, criteria: "不喜歡聽音樂 (3đ) · 喜歡運動 (3đ)", checks: [{ label: "不喜歡聽音樂", points: 3, patterns: ["不喜歡聽音樂", "不喜欢听音乐"] }, { label: "喜歡運動", points: 3, patterns: ["喜歡運動", "喜欢运动"] }] },
      { id: "b3-t2", index: 2, vietnamese: "Mình thường chơi bóng rổ, cũng thường đá bóng.", modelAnswer: "我常打籃球，也常踢足球。", pinyin: "Wǒ cháng dǎ lánqiú, yě cháng tī zúqiú.", points: 8, criteria: "常打籃球 (4đ) · 也常踢足球 (4đ)", checks: [{ label: "打籃球", points: 4, patterns: ["打籃球", "打篮球"] }, { label: "踢足球", points: 4, patterns: ["踢足球"] }] },
      { id: "b3-t3", index: 3, vietnamese: "Ngày mai là cuối tuần, buổi sáng chúng ta đi đá bóng, thấy sao?", modelAnswer: "明天是週末，我們早上去踢足球，怎麼樣？", pinyin: "Míngtiān shì zhōumò, wǒmen zǎoshàng qù tī zúqiú, zěnmeyàng?", points: 8, criteria: "明天是週末 (2đ) · 早上去踢足球 (3đ) · 怎麼樣 (3đ)", checks: [{ label: "週末", points: 2, patterns: ["週末", "周末"] }, { label: "去踢足球", points: 3, patterns: ["去踢足球"] }, { label: "怎麼樣", points: 3, patterns: ["怎麼樣", "怎么样", "好不好"] }] },
      { id: "b3-t4", index: 4, vietnamese: "Tối nay chúng ta đi xem phim, được không?", modelAnswer: "今天晚上我們去看電影，好不好？", pinyin: "Jīntiān wǎnshàng wǒmen qù kàn diànyǐng, hǎo bù hǎo?", points: 6, criteria: "今天晚上 (2đ) · 去看電影 (2đ) · 好不好 (2đ)", checks: [{ label: "今天晚上", points: 2, patterns: ["今天晚上", "今晚"] }, { label: "看電影", points: 2, patterns: ["看電影", "看电影"] }, { label: "好不好", points: 2, patterns: ["好不好", "怎麼樣", "怎么样"] }] },
      { id: "b3-t5", index: 5, vietnamese: "Xem phim có thể học tiếng Trung.", modelAnswer: "看電影可以學中文。", pinyin: "Kàn diànyǐng kěyǐ xué Zhōngwén.", points: 6, criteria: "看電影 (2đ) · 可以 (2đ) · 學中文 (2đ)", checks: [{ label: "看電影", points: 2, patterns: ["看電影", "看电影"] }, { label: "可以", points: 2, patterns: ["可以"] }, { label: "學中文", points: 2, patterns: ["學中文", "学中文"] }] },
      { id: "b3-t6", index: 6, vietnamese: "Buổi tối có muốn cùng nhau ăn cơm tối không? Chúng ta đi ăn món Việt Nam nhé.", modelAnswer: "晚上要不要一起吃晚飯？我們去吃越南菜。", pinyin: "Wǎnshàng yào bú yào yìqǐ chī wǎnfàn? Wǒmen qù chī Yuènán cài.", points: 6, criteria: "要不要一起吃晚飯 (3đ) · 去吃越南菜 (3đ)", checks: [{ label: "一起吃晚飯", points: 3, patterns: ["一起吃晚飯", "一起吃晚饭"] }, { label: "吃越南菜", points: 3, patterns: ["吃越南菜"] }] },
    ],
    acceptedAlternatives: [
      "(3)(4) Có thể thay đổi linh hoạt giữa 怎麼樣？ và 好不好？ khi hỏi ý kiến.",
      "(6) Dùng 今晚 thay 今天晚上 đều tự nhiên.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "我常打足球", explanation: "Bóng đá dùng động từ 踢 (đá), không dùng 打", correct: "我常踢足球" },
      { wrong: "妳想看美國電影還是臺灣電影嗎？", explanation: "Câu hỏi lựa chọn với 還是 không thêm 嗎", correct: "妳想看美國電影還是臺灣電影？" },
      { wrong: "晚上要不要一起吃晚飯嗎？", explanation: "Câu hỏi chính phản 要不要 không dùng kèm 嗎", correct: "晚上要不要一起吃晚飯？" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: 踢足球 (không dùng 打足球); 還是 và 要不要 không dùng kèm 嗎.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 3 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 4 ========================
  {
    id: "bai-4",
    label: "Bài 4",
    level: "A1",
    courseTitle: "Lesson 4 · 第四課",
    title: "第四課：買東西與新手機",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "明華 (Mínghuá)",
      "月美 (Yuèměi)",
      "老闆 (lǎobǎn, chủ cửa hàng)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Mua đồ ăn, hỏi giá tiền (一共多少錢、一百二十塊)",
      "Câu hỏi lựa chọn với 還是 (大杯、中杯還是小杯 / 外帶還是內用)",
      "Cấu trúc 太…了 (太舊了) và 能…也能… (能照相也能上網)",
      "Lượng từ 支 (cho điện thoại), số lớn hơn 1 vạn (一萬五千多)",
    ],
    paragraphs: [
      {
        id: "b4-p1",
        hanzi: "早上，明華去便利商店買早餐。他買了一大杯熱咖啡和兩個包子，請老闆幫他把包子微波。",
        pinyin:
          "Zǎoshàng, Mínghuá qù biànlì shāngdiàn mǎi zǎocān. Tā mǎi le yí dà bēi rè kāfēi hàn liǎng ge bāozi, qǐng lǎobǎn bāng tā bǎ bāozi wéibō.",
        vietnamese:
          "Buổi sáng, Minh Hoa đến cửa hàng tiện lợi mua bữa sáng. Cậu mua một ly cà phê nóng cỡ lớn và hai cái bánh bao, nhờ chủ quán hâm nóng bánh bao giúp mình.",
      },
      {
        id: "b4-p2",
        hanzi: "明華選擇外帶，沒有內用。咖啡八十塊，包子四十塊，一共一百二十塊。",
        pinyin:
          "Mínghuá xuǎnzé wàidài, méiyǒu nèiyòng. Kāfēi bāshí kuài, bāozi sìshí kuài, yígòng yìbǎi èrshí kuài.",
        vietnamese:
          "Minh Hoa chọn mang đi, không ăn tại quán. Cà phê 80 tệ, bánh bao 40 tệ, tổng cộng 120 tệ.",
      },
      {
        id: "b4-p3",
        hanzi: "下午，月美告訴明華，她想買一支新手機，因為她現在的手機太舊了，也不好看。",
        pinyin:
          "Xiàwǔ, Yuèměi gàosù Mínghuá, tā xiǎng mǎi yì zhī xīn shǒujī, yīnwèi tā xiànzài de shǒujī tài jiù le, yě bù hǎokàn.",
        vietnamese:
          "Buổi chiều, Nguyệt Mỹ nói với Minh Hoa rằng cô muốn mua một chiếc điện thoại mới, vì chiếc điện thoại hiện tại của cô cũ quá rồi và cũng không đẹp.",
      },
      {
        id: "b4-p4",
        hanzi: "月美想買能照相也能上網的手機。明華說他哥哥有一支那種手機，很好用，但是不便宜，一支要一萬五千多塊。",
        pinyin:
          "Yuèměi xiǎng mǎi néng zhàoxiàng yě néng shàngwǎng de shǒujī. Mínghuá shuō tā gēge yǒu yì zhī nà zhǒng shǒujī, hěn hǎoyòng, dànshì bù piányí, yì zhī yào yí wàn wǔ qiān duō kuài.",
        vietnamese:
          "Nguyệt Mỹ muốn mua điện thoại vừa chụp ảnh được vừa lên mạng được. Minh Hoa nói anh trai cậu có một chiếc loại đó, rất dễ dùng, nhưng không rẻ, một chiếc tốn hơn mười lăm nghìn tệ.",
      },
    ],
    newWords: [
      {
        word: "早餐",
        pinyin: "zǎocān",
        partOfSpeech: "Danh từ",
        meaning: "bữa sáng",
        example: "明華去買早餐。(Minh Hoa đi mua bữa sáng.)",
      },
      {
        word: "好用",
        pinyin: "hǎoyòng",
        partOfSpeech: "Tính từ",
        meaning: "dễ dùng, dùng tốt",
        example: "這支新手機很好用。(Chiếc điện thoại mới này rất dễ dùng.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cấu trúc 太 + Tính từ + 了",
      detail: "Dùng để nhấn mạnh mức độ (quá… rồi), luôn có 了 đi kèm ở cuối.",
      correctExample: "這支手機太舊了。",
      wrongExample: "這支手機很太舊。",
    },
    trueFalse: [
      { id: "b4-tf-1", statement: "明華買了一杯小杯熱咖啡。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 明華 mua 大杯 (ly lớn)." },
      { id: "b4-tf-2", statement: "明華的咖啡和包子一共一百二十塊。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 80 + 40 = 一百二十塊." },
      { id: "b4-tf-3", statement: "月美因為手機壞了才想買新的。", answer: false, points: 3, explanation: "Sai. Đoạn 3: Vì điện thoại cũ quá rồi (太舊了) và không đẹp." },
      { id: "b4-tf-4", statement: "月美想買的手機可以照相和上網。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 能照相也能上網." },
      { id: "b4-tf-5", statement: "明華哥哥的那種手機很便宜。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 不便宜，一支要一萬五千多塊." },
    ],
    multipleChoice: [
      { id: "b4-mc-1", question: "明華請老闆幫他做什麼？", options: [{ key: "A", label: "把咖啡加冰" }, { key: "B", label: "把包子微波" }, { key: "C", label: "幫他外送" }], answer: "B", points: 5 },
      { id: "b4-mc-2", question: "明華是外帶還是內用？", options: [{ key: "A", label: "外帶" }, { key: "B", label: "內用" }, { key: "C", label: "沒說" }], answer: "A", points: 5 },
      { id: "b4-mc-3", question: "誰有一支能照相也能上網的好手機？", options: [{ key: "A", label: "月美" }, { key: "B", label: "明華的哥哥" }, { key: "C", label: "老闆" }], answer: "B", points: 5 },
      { id: "b4-mc-4", question: "那種新手機一支賣多少錢？", options: [{ key: "A", label: "五千多塊" }, { key: "B", label: "一萬塊" }, { key: "C", label: "一萬五千多塊" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "b4-oe-1", question: "明華早上買了什麼？一共多少錢？", points: 5, sampleAnswer: "他買了一大杯熱咖啡和兩個包子，一共一百二十塊。", rubric: "Nêu đúng đồ mua (3đ) + tổng tiền 一百二十塊 (2đ)." },
      { id: "b4-oe-2", question: "月美想買哪種手機？", points: 5, sampleAnswer: "她想買能照相也能上網的手機。", rubric: "能照相 (2đ) + 也能上網 (3đ)." },
      { id: "b4-oe-3", question: "你買咖啡的時候，喜歡外帶還是內用？要大杯還是小杯？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我買咖啡的時候喜歡外帶。我通常要大杯的冰咖啡。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 外帶/內用/大杯 (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu hỏi lựa chọn với 還是",
    transformABuA: [
      { id: "b4-tr4-1", statement: "Hỏi khách muốn mang đi hay dùng tại quán.", prefix: "請問", fullPatterns: ["外帶還是內用", "外带还是内用"], partialPatterns: ["還是", "还是"], modelAnswer: "請問外帶還是內用？", points: 5, partialPoints: 3, note: "Câu hỏi lựa chọn dùng 還是, không dùng 嗎 cuối câu." },
      { id: "b4-tr4-2", statement: "Hỏi khách muốn ly lớn hay ly nhỏ.", prefix: "你要", fullPatterns: ["大杯還是小杯", "大杯还是小杯"], partialPatterns: ["還是", "还是"], modelAnswer: "你要大杯還是小杯？", points: 5, partialPoints: 3, note: "Đặt 還是 giữa hai lựa chọn 大杯 và 小杯." },
    ],
    translations: [
      { id: "b4-t1", index: 1, vietnamese: "Xin hỏi bạn muốn mua gì?", modelAnswer: "請問你要買什麼？", pinyin: "Qǐngwèn nǐ yào mǎi shénme?", points: 6, criteria: "請問 (2đ) · 你要買 (2đ) · 什麼 (2đ)", checks: [{ label: "請問", points: 2, patterns: ["請問", "请问"] }, { label: "要買", points: 2, patterns: ["要買", "要买", "想買", "想买"] }, { label: "什麼", points: 2, patterns: ["什麼", "什么"] }] },
      { id: "b4-t2", index: 2, vietnamese: "Xin hâm nóng bánh bao giúp tôi.", modelAnswer: "包子請幫我微波。", pinyin: "Bāozi qǐng bāng wǒ wéibō.", points: 6, criteria: "包子 (2đ) · 幫我 (2đ) · 微波 (2đ)", checks: [{ label: "包子", points: 2, patterns: ["包子"] }, { label: "幫我", points: 2, patterns: ["幫我", "帮我"] }, { label: "微波", points: 2, patterns: ["微波"] }] },
      { id: "b4-t3", index: 3, vietnamese: "Mang đi, tổng cộng bao nhiêu tiền?", modelAnswer: "外帶，一共多少錢？", pinyin: "Wàidài, yígòng duōshǎo qián?", points: 6, criteria: "外帶 (2đ) · 一共 (2đ) · 多少錢 (2đ)", checks: [{ label: "外帶", points: 2, patterns: ["外帶", "外带"] }, { label: "一共", points: 2, patterns: ["一共"] }, { label: "多少錢", points: 2, patterns: ["多少錢", "多少钱"] }] },
      { id: "b4-t4", index: 4, vietnamese: "Tôi muốn mua một chiếc điện thoại mới.", modelAnswer: "我想買一支新手機。", pinyin: "Wǒ xiǎng mǎi yì zhī xīn shǒujī.", points: 8, criteria: "我想買 (2đ) · 一支 (3đ) · 新手機 (3đ)", checks: [{ label: "我想買", points: 2, patterns: ["我想買", "我想买", "我要買", "我要买"] }, { label: "一支", points: 3, patterns: ["一支", "一隻"] }, { label: "新手機", points: 3, patterns: ["新手機", "新手机"] }] },
      { id: "b4-t5", index: 5, vietnamese: "Chiếc điện thoại này cũ quá rồi, không đẹp.", modelAnswer: "這支手機太舊了，不好看。", pinyin: "Zhè zhī shǒujī tài jiù le, bù hǎokàn.", points: 6, criteria: "太舊了 (4đ) · 不好看 (2đ)", checks: [{ label: "太舊了", points: 4, patterns: ["太舊了", "太旧了"] }, { label: "不好看", points: 2, patterns: ["不好看"] }] },
      { id: "b4-t6", index: 6, vietnamese: "Loại điện thoại đó không rẻ, một chiếc hơn 15.000 tệ.", modelAnswer: "那種手機不便宜，一支要一萬五千多。", pinyin: "Nà zhǒng shǒujī bù piányí, yì zhī yào yí wàn wǔ qiān duō.", points: 8, criteria: "不便宜 (3đ) · 一萬五千多 (5đ)", checks: [{ label: "不便宜", points: 3, patterns: ["不便宜"] }, { label: "一萬五千多", points: 5, patterns: ["一萬五千多", "一万五千多", "一萬五千"] }] },
    ],
    acceptedAlternatives: [
      "(2) 請幫我微波包子 cũng đúng tự nhiên.",
      "(6) Viết 一萬五千多塊 hoặc 一萬五千多 đều đúng.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "外帶還是內用嗎？", explanation: "Câu hỏi với 還是 không thêm 嗎", correct: "外帶還是內用？" },
      { wrong: "這支手機很太舊了", explanation: "Không dùng 很 chung với 太", correct: "這支手機太舊了" },
      { wrong: "一個新手機", explanation: "Điện thoại thường dùng lượng từ 支", correct: "一支新手機" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: 還是 không dùng kèm 嗎; không ghép 很太; điện thoại dùng lượng từ 支.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 4 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 5 ========================
  {
    id: "bai-5",
    label: "Bài 5",
    level: "A1",
    courseTitle: "Lesson 5 · 第五課",
    title: "第五課：臺灣小吃與自己做飯",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "月美 (Yuèměi)",
      "明華 (Mínghuá)",
      "安同 (Āntóng)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Miêu tả mùi vị (有一點辣、怕辣、牛肉好吃、湯也好喝)",
      "Bổ ngữ trạng thái với 得 (做飯做得怎麼樣、做得不錯、做得不好)",
      "Liên từ 所以 (cho nên) và 可是 (nhưng mà)",
      "Lời mời và hẹn cuối tuần (我們一起去…怎麼樣、這個週末)",
    ],
    paragraphs: [
      {
        id: "b5-p1",
        hanzi: "臺灣有不少有名的小吃，像牛肉麵、小籠包和臭豆腐，都很受歡迎。明華最喜歡吃牛肉麵，因為牛肉好吃，湯也好喝。",
        pinyin:
          "Táiwān yǒu bù shǎo yǒumíng de xiǎochī, xiàng niúròumiàn, xiǎolóngbāo hàn chòudòufu, dōu hěn shòu huānyíng. Mínghuá zuì xǐhuān chī niúròumiàn, yīnwèi niúròu hǎochī, tāng yě hǎohē.",
        vietnamese:
          "Đài Loan có không ít món ăn vặt nổi tiếng, như mì bò, tiểu long bao và đậu phụ thối, đều rất được ưa chuộng. Minh Hoa thích ăn mì bò nhất vì thịt bò ngon mà nước dùng cũng ngon.",
      },
      {
        id: "b5-p2",
        hanzi: "月美還沒吃過，聽了很想吃。明華知道一家有名的牛肉麵店，他們決定明天一起去，還要點大碗的。",
        pinyin:
          "Yuèměi hái méi chīguò, tīng le hěn xiǎng chī. Mínghuá zhīdào yì jiā yǒumíng de niúròumiàn diàn, tāmen juédìng míngtiān yìqǐ qù, hái yào diǎn dà wǎn de.",
        vietnamese:
          "Nguyệt Mỹ vẫn chưa từng ăn, nghe xong rất muốn ăn. Minh Hoa biết một quán mì bò nổi tiếng, họ quyết định ngày mai cùng nhau đi và sẽ gọi bát lớn.",
      },
      {
        id: "b5-p3",
        hanzi: "昨天晚上，月美去了一家餐廳。菜很好吃，可是有一點辣。安同也怕辣，所以他平常喜歡自己做飯，但是他做得不太好。",
        pinyin:
          "Zuótiān wǎnshàng, Yuèměi qù le yì jiā cāntīng. Cài hěn hǎochī, kěshì yǒu yìdiǎn là. Āntóng yě pà là, suǒyǐ tā píngcháng xǐhuān zìjǐ zuòfàn, dànshì tā zuò de bú tài hǎo.",
        vietnamese:
          "Tối hôm qua, Nguyệt Mỹ đến một nhà hàng. Món ăn rất ngon nhưng hơi cay một chút. An Đồng cũng sợ cay nên bình thường thích tự nấu ăn, nhưng cậu nấu không được ngon lắm.",
      },
      {
        id: "b5-p4",
        hanzi: "月美不但會做飯，甜點也做得不錯。安同最喜歡吃甜點，所以這個週末他要到月美家學做甜點。",
        pinyin:
          "Yuèměi búdàn huì zuòfàn, tiándiǎn yě zuò de búcuò. Āntóng zuì xǐhuān chī tiándiǎn, suǒyǐ zhège zhōumò tā yào dào Yuèměi jiā xué zuò tiándiǎn.",
        vietnamese:
          "Nguyệt Mỹ không những biết nấu ăn mà làm đồ tráng miệng cũng khá ngon. An Đồng thích ăn đồ tráng miệng nhất nên cuối tuần này cậu sẽ đến nhà Nguyệt Mỹ học làm món tráng miệng.",
      },
    ],
    newWords: [
      {
        word: "平常",
        pinyin: "píngcháng",
        partOfSpeech: "Phó từ / Danh từ",
        meaning: "bình thường, ngày thường",
        example: "他平常喜歡自己做飯。(Anh ấy ngày thường thích tự nấu ăn.)",
      },
      {
        word: "決定",
        pinyin: "juédìng",
        partOfSpeech: "Động từ",
        meaning: "quyết định",
        example: "他們決定明天一起去。(Họ quyết định ngày mai cùng đi.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý bổ ngữ trạng thái V + 得 + Tính từ",
      detail: "Khi động từ có tân ngữ (như 做飯), cần lặp lại động từ hoặc đưa tân ngữ lên trước: 做飯做得不錯 hoặc 甜點做得不錯.",
      correctExample: "月美做飯做得不錯。",
      wrongExample: "月美做飯得不錯。",
    },
    trueFalse: [
      { id: "b5-tf-1", statement: "明華最喜歡吃小籠包。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 明華最喜歡吃牛肉麵." },
      { id: "b5-tf-2", statement: "明華和月美明天要去吃牛肉麵。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 他們決定明天一起去." },
      { id: "b5-tf-3", statement: "昨天晚上那家餐廳的菜一點也不辣。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 可是有一點辣." },
      { id: "b5-tf-4", statement: "安同做飯做得非常好。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 他做得不太好." },
      { id: "b5-tf-5", statement: "安同這個週末要跟月美學做甜點。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 這個週末他要到月美家學做甜點." },
    ],
    multipleChoice: [
      { id: "b5-mc-1", question: "明華為什麼喜歡吃牛肉麵？", options: [{ key: "A", label: "因為很便宜" }, { key: "B", label: "因為牛肉好吃，湯也好喝" }, { key: "C", label: "因為有一點辣" }], answer: "B", points: 5 },
      { id: "b5-mc-2", question: "安同為什麼喜歡自己做飯？", options: [{ key: "A", label: "因為他怕辣" }, { key: "B", label: "因為餐廳太遠" }, { key: "C", label: "因為他做得很好" }], answer: "A", points: 5 },
      { id: "b5-mc-3", question: "月美做甜點做得怎麼樣？", options: [{ key: "A", label: "不會做" }, { key: "B", label: "做得不好" }, { key: "C", label: "做得不錯" }], answer: "C", points: 5 },
      { id: "b5-mc-4", question: "安同什麼時候去月美家？", options: [{ key: "A", label: "昨天晚上" }, { key: "B", label: "明天中午" }, { key: "C", label: "這個週末" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "b5-oe-1", question: "明華和月美明天點牛肉麵要點大碗的還是小碗的？", points: 5, sampleAnswer: "他們要點大碗的牛肉麵。", rubric: "點 (2đ) + 大碗的 (3đ)." },
      { id: "b5-oe-2", question: "安同最喜歡吃什麼？", points: 5, sampleAnswer: "安同最喜歡吃甜點。", rubric: "最喜歡吃 (2đ) + 甜點 (3đ)." },
      { id: "b5-oe-3", question: "你會做飯嗎？你怕不怕辣？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我會做飯，可是做得不太好。我不怕辣，我很喜歡吃辣的菜。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 會 / 怕辣 (1đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu nhận xét dùng bổ ngữ trạng thái 得",
    transformABuA: [
      { id: "b5-tr4-1", statement: "Nhận xét Nguyệt Mỹ làm đồ tráng miệng khá ngon (不錯).", prefix: "月美甜點", fullPatterns: ["做得不錯", "做得不错"], partialPatterns: ["不錯", "不错"], modelAnswer: "月美甜點做得不錯。", points: 5, partialPoints: 3, note: "Cấu trúc: Tân ngữ + V + 得 + Tính từ (做得不錯)." },
      { id: "b5-tr4-2", statement: "Nhận xét An Đồng nấu ăn không tốt (不好).", prefix: "安同做飯", fullPatterns: ["做得不好"], partialPatterns: ["不好"], modelAnswer: "安同做飯做得不好。", points: 5, partialPoints: 3, note: "Lặp lại động từ 做 trước 得: 做飯做得不好." },
    ],
    translations: [
      { id: "b5-t1", index: 1, vietnamese: "Đài Loan có không ít đồ ăn vặt nổi tiếng.", modelAnswer: "臺灣有不少有名的小吃。", pinyin: "Táiwān yǒu bù shǎo yǒumíng de xiǎochī.", points: 6, criteria: "有不少 (2đ) · 有名的 (2đ) · 小吃 (2đ)", checks: [{ label: "有不少", points: 2, patterns: ["有不少", "有很多"] }, { label: "有名", points: 2, patterns: ["有名"] }, { label: "小吃", points: 2, patterns: ["小吃"] }] },
      { id: "b5-t2", index: 2, vietnamese: "Chúng ta cùng đi ăn mì bò, thấy sao?", modelAnswer: "我們一起去吃牛肉麵，怎麼樣？", pinyin: "Wǒmen yìqǐ qù chī niúròumiàn, zěnmeyàng?", points: 8, criteria: "一起去吃 (3đ) · 牛肉麵 (2đ) · 怎麼樣 (3đ)", checks: [{ label: "一起去", points: 3, patterns: ["一起去"] }, { label: "牛肉麵", points: 2, patterns: ["牛肉麵", "牛肉面"] }, { label: "怎麼樣", points: 3, patterns: ["怎麼樣", "怎么样"] }] },
      { id: "b5-t3", index: 3, vietnamese: "Món ăn nhà hàng tối qua rất ngon, nhưng hơi cay một chút.", modelAnswer: "昨天晚上那家餐廳的菜很好吃，可是有一點辣。", pinyin: "Zuótiān wǎnshàng nà jiā cāntīng de cài hěn hǎochī, kěshì yǒu yìdiǎn là.", points: 8, criteria: "很好吃 (2đ) · 可是 (2đ) · 有一點辣 (4đ)", checks: [{ label: "很好吃", points: 2, patterns: ["很好吃"] }, { label: "可是", points: 2, patterns: ["可是", "但是"] }, { label: "有一點辣", points: 4, patterns: ["有一點辣", "有一点辣", "有點辣", "有点辣"] }] },
      { id: "b5-t4", index: 4, vietnamese: "Tôi cũng sợ cay, cho nên tôi thích tự nấu ăn.", modelAnswer: "我也怕辣，所以我喜歡自己做飯。", pinyin: "Wǒ yě pà là, suǒyǐ wǒ xǐhuān zìjǐ zuòfàn.", points: 6, criteria: "我也怕辣 (3đ) · 所以自己做飯 (3đ)", checks: [{ label: "怕辣", points: 3, patterns: ["怕辣"] }, { label: "自己做飯", points: 3, patterns: ["自己做飯", "自己做饭"] }] },
      { id: "b5-t5", index: 5, vietnamese: "Bạn nấu ăn thế nào?", modelAnswer: "你做飯做得怎麼樣？", pinyin: "Nǐ zuòfàn zuò de zěnmeyàng?", points: 6, criteria: "做飯 (2đ) · 做得怎麼樣 (4đ)", checks: [{ label: "做飯", points: 2, patterns: ["做飯", "做饭"] }, { label: "做得怎麼樣", points: 4, patterns: ["做得怎麼樣", "做得怎么样"] }] },
      { id: "b5-t6", index: 6, vietnamese: "Cuối tuần này bạn đến nhà tôi, tôi dạy bạn làm món tráng miệng.", modelAnswer: "這個週末你到我家來，我教你做甜點。", pinyin: "Zhège zhōumò nǐ dào wǒ jiā lái, wǒ jiāo nǐ zuò tiándiǎn.", points: 6, criteria: "這個週末 (2đ) · 到我家來 (2đ) · 教你做甜點 (2đ)", checks: [{ label: "週末", points: 2, patterns: ["週末", "周末"] }, { label: "我家", points: 2, patterns: ["我家"] }, { label: "甜點", points: 2, patterns: ["甜點", "甜点"] }] },
    ],
    acceptedAlternatives: [
      "(3) Có thể dùng 但是 thay 可是; 有點辣 = 有一點辣.",
      "(6) 來我家 cũng được chấp nhận tương đương 到我家來.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "他做飯得不好", explanation: "Thiếu lặp lại động từ 做 trước 得", correct: "他做飯做得不好" },
      { wrong: "有一點兒很好吃", explanation: "有一點 thường đi với nét nghĩa chưa ưng ý (有一點辣 / 有一點貴)", correct: "有一點辣" },
      { wrong: "你做飯怎麼樣做得", explanation: "Sai trật tự bổ ngữ trạng thái", correct: "你做飯做得怎麼樣？" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: bổ ngữ trạng thái phải lặp động từ (做飯做得…); 有一點 đi với tính từ tiêu cực như 辣/貴.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 5 – Maomi Chinese Dictionary (TOCFL A1).",
  },
];
