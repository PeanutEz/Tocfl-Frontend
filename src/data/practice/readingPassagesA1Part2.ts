import type { ReadingPassage } from "./readingPassagesTypes";

export const READING_PASSAGES_A1_PART_2: ReadingPassage[] = [
  // ======================== BÀI 6 ========================
  {
    id: "bai-6",
    label: "Bài 6",
    level: "A1",
    courseTitle: "Lesson 6 · 第六課",
    title: "第六課：怡君的學校",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "怡君 (Yíjūn)",
      "安同 (Āntóng)",
      "如玉 (Rúyù)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Phương vị từ chỉ vị trí (前面、後面、裡面、外面、旁邊、附近、樓下)",
      "Cấu trúc tồn tại: Địa điểm + 有 + Danh từ (學校前面有海)",
      "Cấu trúc vị trí: Danh từ + 在 + Địa điểm (餐廳在宿舍的一樓)",
      "Từ vựng khuôn viên trường học (圖書館、教室、宿舍、游泳池、商店)",
    ],
    paragraphs: [
      {
        id: "b6-p1",
        hanzi: "怡君的學校在花蓮的山上，離市區有一點遠，所以生活有一點不方便，但是那裡的風景非常漂亮。",
        pinyin:
          "Yíjūn de xuéxiào zài Huālián de shānshàng, lí shìqū yǒu yìdiǎn yuǎn, suǒyǐ shēnghuó yǒu yìdiǎn bù fāngbiàn, dànshì nàlǐ de fēngjǐng fēicháng piàoliang.",
        vietnamese:
          "Trường của Di Quân nằm trên núi ở Hoa Liên, cách khu vực trung tâm hơi xa nên sinh hoạt có chút bất tiện, nhưng phong cảnh ở đó vô cùng đẹp.",
      },
      {
        id: "b6-p2",
        hanzi: "學校前面有海，後面有山。這個週末，安同和如玉一起去花蓮參觀怡君的學校，他們都覺得那裡真美。",
        pinyin:
          "Xuéxiào qiánmiàn yǒu hǎi, hòumiàn yǒu shān. Zhège zhōumò, Āntóng hàn Rúyù yìqǐ qù Huālián cānguān Yíjūn de xuéxiào, tāmen dōu juéde nàlǐ zhēn měi.",
        vietnamese:
          "Phía trước trường có biển, phía sau có núi. Cuối tuần này, An Đồng và Như Ngọc cùng đến Hoa Liên tham quan trường của Di Quân, họ đều thấy nơi đó thật đẹp.",
      },
      {
        id: "b6-p3",
        hanzi: "怡君告訴他們，學校裡面沒有商店，學生買東西都得到學校外面。不過學校裡面有餐廳，就在學生宿舍的一樓。",
        pinyin:
          "Yíjūn gàosù tāmen, xuéxiào lǐmiàn méiyǒu shāngdiàn, xuéshēng mǎi dōngxi dōu děi dào xuéxiào wàimiàn. Búguò xuéxiào lǐmiàn yǒu cāntīng, jiù zài xuéshēng sùshè de yì lóu.",
        vietnamese:
          "Di Quân nói với họ rằng bên trong trường không có cửa hàng, sinh viên mua đồ đều phải ra ngoài trường. Tuy nhiên trong trường có nhà ăn, nằm ngay tầng một ký túc xá sinh viên.",
      },
      {
        id: "b6-p4",
        hanzi: "前面那棟漂亮的大樓是圖書館，圖書館旁邊是教室，後面還有一個很大的游泳池。",
        pinyin:
          "Qiánmiàn nà dòng piàoliang de dàlóu shì túshūguǎn, túshūguǎn pángbiān shì jiàoshì, hòumiàn hái yǒu yí ge hěn dà de yóuyǒngchí.",
        vietnamese:
          "Tòa nhà lớn xinh đẹp phía trước là thư viện, bên cạnh thư viện là phòng học, phía sau còn có một hồ bơi rất lớn.",
      },
    ],
    newWords: [
      {
        word: "市區",
        pinyin: "shìqū",
        partOfSpeech: "Danh từ",
        meaning: "khu trung tâm thành phố",
        example: "學校離市區有一點遠。(Trường cách trung tâm thành phố hơi xa.)",
      },
      {
        word: "不過",
        pinyin: "búguò",
        partOfSpeech: "Liên từ",
        meaning: "tuy nhiên, nhưng mà",
        example: "裡面沒有商店，不過有餐廳。(Bên trong không có cửa hàng, nhưng có nhà ăn.)",
      },
    ],
    grammarTip: {
      title: "Phân biệt vị trí với 在 và 有",
      detail: "Nói vật ở đâu dùng A 在 B (餐廳在宿舍一樓); nói ở đâu có vật gì dùng B 有 A (圖書館後面有游泳池).",
      correctExample: "學校前面有海。",
      wrongExample: "有海在學校前面。",
    },
    trueFalse: [
      { id: "b6-tf-1", statement: "怡君的學校在臺北的山上。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 學校在花蓮的山上 (ở Hoa Liên)." },
      { id: "b6-tf-2", statement: "怡君學校的前面有海，後面有山。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 學校前面有海，後面有山." },
      { id: "b6-tf-3", statement: "學校裡面有很多商店。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 學校裡面沒有商店." },
      { id: "b6-tf-4", statement: "餐廳在學生宿舍的一樓。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 餐廳就在學生宿舍的一樓." },
      { id: "b6-tf-5", statement: "游泳池在圖書館的前面。", answer: false, points: 3, explanation: "Sai. Đoạn 4: Hồ bơi ở phía sau thư viện (後面)." },
    ],
    multipleChoice: [
      { id: "b6-mc-1", question: "怡君的學校在哪裡？", options: [{ key: "A", label: "花蓮的山上" }, { key: "B", label: "臺南的海邊" }, { key: "C", label: "臺北的市區" }], answer: "A", points: 5 },
      { id: "b6-mc-2", question: "這裡的學生在哪裡買東西？", options: [{ key: "A", label: "圖書館裡面" }, { key: "B", label: "學校外面" }, { key: "C", label: "宿舍一樓" }], answer: "B", points: 5 },
      { id: "b6-mc-3", question: "圖書館旁邊的那棟大樓是什麼？", options: [{ key: "A", label: "餐廳" }, { key: "B", label: "宿舍" }, { key: "C", label: "教室" }], answer: "C", points: 5 },
      { id: "b6-mc-4", question: "安同和如玉什麼時候去參觀怡君的學校？", options: [{ key: "A", label: "這個週末" }, { key: "B", label: "昨天下午" }, { key: "C", label: "下個月" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "b6-oe-1", question: "怡君學校的風景怎麼樣？", points: 5, sampleAnswer: "前面有海，後面有山，風景非常漂亮。", rubric: "Nêu đúng 前面有海 / 後面有山 / 漂亮 (5đ)." },
      { id: "b6-oe-2", question: "游泳池在哪裡？", points: 5, sampleAnswer: "游泳池在圖書館後面。", rubric: "在 (2đ) + 圖書館後面 (3đ)." },
      { id: "b6-oe-3", question: "你家附近有什麼？買東西方便嗎？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我家附近有商店和咖啡店。買東西很方便。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 附近 / 方便 (1đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu mô tả vị trí theo cấu trúc Địa điểm + 有 + Vật",
    transformABuA: [
      { id: "b6-tr4-1", statement: "Phía trước trường có biển.", prefix: "學校", fullPatterns: ["前面有海"], partialPatterns: ["前面", "有海"], modelAnswer: "學校前面有海。", points: 5, partialPoints: 3, note: "Đặt phương vị từ 前面 ngay sau 學校, sau đó dùng 有海." },
      { id: "b6-tr4-2", statement: "Phía sau thư viện có hồ bơi.", prefix: "圖書館", fullPatterns: ["後面有游泳池", "后面有游泳池"], partialPatterns: ["後面", "后面"], modelAnswer: "圖書館後面有游泳池。", points: 5, partialPoints: 3, note: "Phương vị từ 後面 đặt sau 圖書館." },
    ],
    translations: [
      { id: "b6-t1", index: 1, vietnamese: "Trường của họ ở trên núi Hoa Liên.", modelAnswer: "他們學校在花蓮的山上。", pinyin: "Tāmen xuéxiào zài Huālián de shānshàng.", points: 6, criteria: "他們學校 (2đ) · 在 (1đ) · 花蓮的山上 (3đ)", checks: [{ label: "學校", points: 2, patterns: ["學校", "学校"] }, { label: "在", points: 1, patterns: ["在"] }, { label: "花蓮的山上", points: 3, patterns: ["花蓮的山上", "花莲的山上", "花蓮山上", "花莲山上"] }] },
      { id: "b6-t2", index: 2, vietnamese: "Phía trước trường có biển, phía sau có núi.", modelAnswer: "學校前面有海，後面有山。", pinyin: "Xuéxiào qiánmiàn yǒu hǎi, hòumiàn yǒu shān.", points: 8, criteria: "前面有海 (4đ) · 後面有山 (4đ)", checks: [{ label: "前面有海", points: 4, patterns: ["前面有海"] }, { label: "後面有山", points: 4, patterns: ["後面有山", "后面有山"] }] },
      { id: "b6-t3", index: 3, vietnamese: "Bên trong trường không có cửa hàng.", modelAnswer: "學校裡面沒有商店。", pinyin: "Xuéxiào lǐmiàn méiyǒu shāngdiàn.", points: 6, criteria: "學校裡面 (2đ) · 沒有 (2đ) · 商店 (2đ)", checks: [{ label: "裡面", points: 2, patterns: ["裡面", "里面"] }, { label: "沒有", points: 2, patterns: ["沒有", "没有"] }, { label: "商店", points: 2, patterns: ["商店"] }] },
      { id: "b6-t4", index: 4, vietnamese: "Nhà ăn ở tầng một ký túc xá sinh viên.", modelAnswer: "餐廳在學生宿舍的一樓。", pinyin: "Cāntīng zài xuéshēng sùshè de yì lóu.", points: 8, criteria: "餐廳在 (2đ) · 學生宿舍 (3đ) · 一樓 (3đ)", checks: [{ label: "餐廳在", points: 2, patterns: ["餐廳在", "餐厅在"] }, { label: "學生宿舍", points: 3, patterns: ["學生宿舍", "学生宿舍", "宿舍"] }, { label: "一樓", points: 3, patterns: ["一樓", "一楼"] }] },
      { id: "b6-t5", index: 5, vietnamese: "Tòa nhà bên cạnh là phòng học.", modelAnswer: "旁邊的那棟大樓是教室。", pinyin: "Pángbiān de nà dòng dàlóu shì jiàoshì.", points: 6, criteria: "旁邊 (2đ) · 大樓 (2đ) · 是教室 (2đ)", checks: [{ label: "旁邊", points: 2, patterns: ["旁邊", "旁边"] }, { label: "大樓", points: 2, patterns: ["大樓", "大楼"] }, { label: "教室", points: 2, patterns: ["教室"] }] },
      { id: "b6-t6", index: 6, vietnamese: "Tôi xuống lầu tìm bạn, chúng tôi cùng đi học.", modelAnswer: "我去樓下找朋友，我們一起去上課。", pinyin: "Wǒ qù lóuxià zhǎo péngyǒu, wǒmen yìqǐ qù shàngkè.", points: 6, criteria: "樓下找朋友 (3đ) · 一起去上課 (3đ)", checks: [{ label: "樓下找朋友", points: 3, patterns: ["樓下找朋友", "楼下找朋友"] }, { label: "一起去上課", points: 3, patterns: ["一起去上課", "一起去上课", "一起上課", "一起上课"] }] },
    ],
    acceptedAlternatives: [
      "(1) 他們的學校在花蓮山上 cũng đúng.",
      "(5) 旁邊的大樓是教室 được chấp nhận trọn điểm.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "前面學校有海", explanation: "Phương vị từ 前面 phải đặt sau danh từ 學校", correct: "學校前面有海" },
      { wrong: "沒有商店在學校裡面", explanation: "Địa điểm đặt đầu câu trong câu tồn tại với 有/沒有", correct: "學校裡面沒有商店" },
      { wrong: "餐廳在一樓宿舍", explanation: "Định ngữ lớn (宿舍) đứng trước 一樓", correct: "餐廳在宿舍的一樓" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: phương vị từ đứng sau danh từ (學校前面); câu tồn tại đặt địa điểm trước 有/沒有.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 6 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 7 ========================
  {
    id: "bai-7",
    label: "Bài 7",
    level: "A1",
    courseTitle: "Lesson 7 · 第七課",
    title: "第七課：去KTV與上書法課",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "安同 (Āntóng)",
      "月美 (Yuèměi)",
      "如玉 (Rúyù)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Cách nói giờ giấc (九點二十分、四點半、六點半)",
      "Cấu trúc khoảng thời gian 從…到… (從早上七點到中午十二點)",
      "Trợ động từ 得 (phải) và phó từ 剛 (vừa mới)",
      "Lặp lại động từ để biểu thị thử/một chút (看看、問問)",
    ],
    paragraphs: [
      {
        id: "b7-p1",
        hanzi: "今天早上，月美跟朋友約九點二十分在大安KTV見面唱歌。因為從早上七點到中午十二點最便宜，所以她早上就去了。",
        pinyin:
          "Jīntiān zǎoshàng, Yuèměi gēn péngyǒu yuē jiǔ diǎn èrshí fēn zài Dà'ān KTV jiànmiàn chànggē. Yīnwèi cóng zǎoshàng qī diǎn dào zhōngwǔ shí'èr diǎn zuì piányí, suǒyǐ tā zǎoshàng jiù qù le.",
        vietnamese:
          "Sáng nay, Nguyệt Mỹ hẹn bạn lúc 9 giờ 20 phút gặp nhau ở KTV Đại An để hát. Vì từ 7 giờ sáng đến 12 giờ trưa là rẻ nhất nên cô đi từ buổi sáng.",
      },
      {
        id: "b7-p2",
        hanzi: "安同也很想去唱歌，可是他得去銀行辦事，只好下次再去。他們約好後天晚上七點一起吃飯。",
        pinyin:
          "Āntóng yě hěn xiǎng qù chànggē, kěshì tā děi qù yínháng bànshì, zhǐhǎo xià cì zài qù. Tāmen yuēhǎo hòutiān wǎnshàng qī diǎn yìqǐ chīfàn.",
        vietnamese:
          "An Đồng cũng rất muốn đi hát nhưng cậu phải đến ngân hàng làm việc, đành để lần sau đi. Họ hẹn nhau 7 giờ tối ngày mốt cùng đi ăn cơm.",
      },
      {
        id: "b7-p3",
        hanzi: "中午，安同剛下課，遇到正在吃午餐的如玉。安同說下午四點半學校有籃球比賽，六點半結束，問如玉想不想去看。",
        pinyin:
          "Zhōngwǔ, Āntóng gāng xiàkè, yùdào zhèngzài chī wǔcān de Rúyù. Āntóng shuō xiàwǔ sì diǎn bàn xuéxiào yǒu lánqiú bǐsài, liù diǎn bàn jiéshù, wèn Rúyù xiǎng bù xiǎng qù kàn.",
        vietnamese:
          "Buổi trưa, An Đồng vừa tan học thì gặp Như Ngọc đang ăn trưa. An Đồng nói 4 giờ rưỡi chiều trường có trận bóng rổ, 6 giờ rưỡi kết thúc, hỏi Như Ngọc có muốn đi xem không.",
      },
      {
        id: "b7-p4",
        hanzi: "如玉最近很忙，每天晚上都上書法課。她剛開始學，字寫得不好，可是覺得很有意思。安同想有空去看看，如玉說她得先問問老師。",
        pinyin:
          "Rúyù zuìjìn hěn máng, měitiān wǎnshàng dōu shàng shūfǎ kè. Tā gāng kāishǐ xué, zì xiě de bù hǎo, kěshì juéde hěn yǒu yìsi. Āntóng xiǎng yǒu kòng qù kànkan, Rúyù shuō tā děi xiān wènwen lǎoshī.",
        vietnamese:
          "Như Ngọc dạo này rất bận, tối nào cũng học lớp thư pháp. Cô vừa mới bắt đầu học, chữ viết chưa đẹp nhưng thấy rất thú vị. An Đồng muốn lúc rảnh ghé xem thử, Như Ngọc nói cô phải hỏi lại thầy giáo trước.",
      },
    ],
    newWords: [
      {
        word: "遇到",
        pinyin: "yùdào",
        partOfSpeech: "Động từ",
        meaning: "tình cờ gặp phải",
        example: "安同剛下課就遇到如玉。(An Đồng vừa tan học liền gặp Như Ngọc.)",
      },
      {
        word: "只好",
        pinyin: "zhǐhǎo",
        partOfSpeech: "Phó từ",
        meaning: "đành phải",
        example: "他得去銀行，只好下次再去。(Anh ấy phải đi ngân hàng, đành để lần sau đi.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 從…到… và 得 (děi)",
      detail: "從 A 到 B biểu thị từ mốc A đến mốc B; 得 (děi) đứng trước động từ nghĩa là \"phải làm gì\".",
      correctExample: "我得去銀行。",
      wrongExample: "我得不去銀行。",
    },
    trueFalse: [
      { id: "b7-tf-1", statement: "月美九點二十分去大安KTV唱歌。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 約九點二十分在大安KTV見面唱歌." },
      { id: "b7-tf-2", statement: "安同今天早上跟月美一起去KTV了。", answer: false, points: 3, explanation: "Sai. Đoạn 2: An Đồng phải đi ngân hàng nên để lần sau." },
      { id: "b7-tf-3", statement: "籃球比賽從下午四點半到晚上六點半。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 下午四點半開始，六點半結束." },
      { id: "b7-tf-4", statement: "如玉每天早上都上書法課。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 每天晚上都上書法課 (mỗi tối)." },
      { id: "b7-tf-5", statement: "如玉覺得書法課很有意思。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 可是覺得很有意思." },
    ],
    multipleChoice: [
      { id: "b7-mc-1", question: "為什麼月美早上九點去KTV？", options: [{ key: "A", label: "因為早上最便宜" }, { key: "B", label: "因為晚上有書法課" }, { key: "C", label: "因為下午有比賽" }], answer: "A", points: 5 },
      { id: "b7-mc-2", question: "安同和月美什麼時候一起吃飯？", options: [{ key: "A", label: "今天中午" }, { key: "B", label: "明天晚上" }, { key: "C", label: "後天晚上七點" }], answer: "C", points: 5 },
      { id: "b7-mc-3", question: "籃球比賽幾點結束？", options: [{ key: "A", label: "四點半" }, { key: "B", label: "六點半" }, { key: "C", label: "七點" }], answer: "B", points: 5 },
      { id: "b7-mc-4", question: "安同想去看書法課，如玉怎麼說？", options: [{ key: "A", label: "得先問問老師" }, { key: "B", label: "明天就可以去" }, { key: "C", label: "老師不讓看" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "b7-oe-1", question: "安同為什麼不能跟月美去KTV？", points: 5, sampleAnswer: "因為他得去銀行。", rubric: "因為 (1đ) + 他得去銀行 (4đ)." },
      { id: "b7-oe-2", question: "如玉的書法學得怎麼樣？", points: 5, sampleAnswer: "她剛開始學，字寫得不好，可是覺得很有意思。", rubric: "字寫得不好 (2đ) + 很有意思 (3đ)." },
      { id: "b7-oe-3", question: "你什麼時候有空？有空的時候你喜歡做什麼？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我週末有空。有空的時候我喜歡跟朋友唱歌、看比賽。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 有空 (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu với 從…到… và 得 (děi)",
    transformABuA: [
      { id: "b7-tr4-1", statement: "Từ 7 giờ sáng đến 12 giờ trưa rẻ nhất.", prefix: "", fullPatterns: ["從早上七點到中午十二點最便宜", "从早上七点到中午十二点最便宜", "從七點到十二點最便宜", "从七点到十二点最便宜"], partialPatterns: ["從早上七點到中午十二點", "从早上七点到中午十二点", "從七點到十二點"], modelAnswer: "從早上七點到中午十二點最便宜。", points: 5, partialPoints: 3, note: "Dùng cấu trúc 從…到… để nối hai mốc thời gian." },
      { id: "b7-tr4-2", statement: "Tôi phải hỏi thầy giáo trước.", prefix: "我", fullPatterns: ["得先問問老師", "得先问问老师", "得問問老師", "得问问老师", "得問老師", "得问老师"], partialPatterns: ["得問", "得问"], modelAnswer: "我得先問問老師。", points: 5, partialPoints: 3, note: "Dùng 得 (děi) + động từ (問問老師)." },
    ],
    translations: [
      { id: "b7-t1", index: 1, vietnamese: "Tôi và bạn hẹn gặp nhau lúc 9 giờ 20 phút ở KTV.", modelAnswer: "我和朋友九點二十分在KTV見面。", pinyin: "Wǒ hàn péngyǒu jiǔ diǎn èrshí fēn zài KTV jiànmiàn.", points: 8, criteria: "九點二十分 (3đ) · 在KTV (2đ) · 見面 (3đ)", checks: [{ label: "九點二十分", points: 3, patterns: ["九點二十分", "九点二十分", "9點20分"] }, { label: "在KTV", points: 2, patterns: ["在KTV", "在ktv"] }, { label: "見面", points: 3, patterns: ["見面", "见面"] }] },
      { id: "b7-t2", index: 2, vietnamese: "Tôi muốn đi, nhưng tôi phải đi ngân hàng.", modelAnswer: "我想去，可是我得去銀行。", pinyin: "Wǒ xiǎng qù, kěshì wǒ děi qù yínháng.", points: 6, criteria: "我想去 (2đ) · 可是 (1đ) · 得去銀行 (3đ)", checks: [{ label: "我想去", points: 2, patterns: ["我想去"] }, { label: "可是", points: 1, patterns: ["可是", "但是"] }, { label: "得去銀行", points: 3, patterns: ["得去銀行", "得去银行"] }] },
      { id: "b7-t3", index: 3, vietnamese: "7 giờ tối ngày mốt chúng ta cùng ăn cơm nhé?", modelAnswer: "後天晚上七點我們一起吃飯，怎麼樣？", pinyin: "Hòutiān wǎnshàng qī diǎn wǒmen yìqǐ chīfàn, zěnmeyàng?", points: 6, criteria: "後天晚上七點 (3đ) · 一起吃飯 (3đ)", checks: [{ label: "後天晚上七點", points: 3, patterns: ["後天晚上七點", "后天晚上七点"] }, { label: "一起吃飯", points: 3, patterns: ["一起吃飯", "一起吃饭"] }] },
      { id: "b7-t4", index: 4, vietnamese: "4 giờ rưỡi chiều trường có trận đấu bóng rổ.", modelAnswer: "下午四點半學校有籃球比賽。", pinyin: "Xiàwǔ sì diǎn bàn xuéxiào yǒu lánqiú bǐsài.", points: 6, criteria: "下午四點半 (3đ) · 籃球比賽 (3đ)", checks: [{ label: "下午四點半", points: 3, patterns: ["下午四點半", "下午四点半"] }, { label: "籃球比賽", points: 3, patterns: ["籃球比賽", "篮球比赛"] }] },
      { id: "b7-t5", index: 5, vietnamese: "Tối nào tôi cũng học lớp thư pháp.", modelAnswer: "我每天晚上都上書法課。", pinyin: "Wǒ měitiān wǎnshàng dōu shàng shūfǎ kè.", points: 8, criteria: "每天晚上都 (4đ) · 上書法課 (4đ)", checks: [{ label: "每天晚上都", points: 4, patterns: ["每天晚上都"] }, { label: "上書法課", points: 4, patterns: ["上書法課", "上书法课"] }] },
      { id: "b7-t6", index: 6, vietnamese: "Chữ viết chưa đẹp, nhưng tôi cảm thấy rất thú vị.", modelAnswer: "字寫得不好，可是我覺得很有意思。", pinyin: "Zì xiě de bù hǎo, kěshì wǒ juéde hěn yǒu yìsi.", points: 6, criteria: "字寫得不好 (3đ) · 很有意思 (3đ)", checks: [{ label: "字寫得不好", points: 3, patterns: ["字寫得不好", "字写得不好"] }, { label: "很有意思", points: 3, patterns: ["很有意思"] }] },
    ],
    acceptedAlternatives: [
      "(1) Thời gian có thể đặt trước hoặc sau chủ ngữ; địa điểm (在KTV) luôn đặt trước động từ 見面.",
      "(3) Có thể kết thúc bằng 好不好 hoặc 怎麼樣 đều tự nhiên.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "我和朋友見面在KTV", explanation: "Trạng ngữ nơi chốn (在KTV) phải đặt trước động từ 見面", correct: "我和朋友在KTV見面" },
      { wrong: "每天晚上我上書法課", explanation: "Thiếu phó từ 都 đi kèm với 每天", correct: "我每天晚上都上書法課" },
      { wrong: "我得不去銀行", explanation: "Phủ định của 得 (phải) là 不用 / 不必, không dùng 得不", correct: "我不用去銀行" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: 在+địa điểm đứng trước động từ; 每天 thường đi kèm 都; phủ định của 得 là 不用/不必.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 7 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 8 ========================
  {
    id: "bai-8",
    label: "Bài 8",
    level: "A1",
    courseTitle: "Lesson 8 · 第八課",
    title: "第八課：坐高鐵去臺南與參觀故宮",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "如玉 (Rúyù)",
      "明華 (Mínghuá)",
      "安同 (Āntóng)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Phương tiện giao thông (火車、高鐵、機車、公車、捷運、計程車)",
      "Cấu trúc song song 又…又… (又快又舒服)",
      "Phân biệt 或是 (câu trần thuật) và 還是 (câu hỏi)",
      "Câu so sánh cơ bản với 比 (騎機車比坐公車快嗎)",
    ],
    paragraphs: [
      {
        id: "b8-p1",
        hanzi: "這個週末，如玉想跟朋友去臺南玩。她本來想坐火車去，但是明華說火車太慢了，要四個多鐘頭，坐高鐵比較快。",
        pinyin:
          "Zhège zhōumò, Rúyù xiǎng gēn péngyǒu qù Táinán wán. Tā běnlái xiǎng zuò huǒchē qù, dànshì Mínghuá shuō huǒchē tài màn le, yào sì ge duō zhōngtóu, zuò gāotiě bǐjiào kuài.",
        vietnamese:
          "Cuối tuần này, Như Ngọc muốn cùng bạn đi Đài Nam chơi. Ban đầu cô định đi tàu hỏa, nhưng Minh Hoa nói tàu hỏa chậm quá, mất hơn bốn tiếng đồng hồ, đi tàu cao tốc nhanh hơn.",
      },
      {
        id: "b8-p2",
        hanzi: "雖然高鐵車票有一點貴，但是坐高鐵又快又舒服。而且在高鐵站、網路上或是便利商店都可以買票，非常方便，所以如玉決定坐高鐵去。",
        pinyin:
          "Suīrán gāotiě chēpiào yǒu yìdiǎn guì, dànshì zuò gāotiě yòu kuài yòu shūfú. Érqiě zài gāotiě zhàn, wǎnglù shàng huòshì biànlì shāngdiàn dōu kěyǐ mǎi piào, fēicháng fāngbiàn, suǒyǐ Rúyù juédìng zuò gāotiě qù.",
        vietnamese:
          "Mặc dù vé tàu cao tốc hơi đắt một chút, nhưng đi tàu cao tốc vừa nhanh vừa thoải mái. Hơn nữa ở ga cao tốc, trên mạng hoặc cửa hàng tiện lợi đều có thể mua vé, vô cùng tiện lợi nên Như Ngọc quyết định đi tàu cao tốc.",
      },
      {
        id: "b8-p3",
        hanzi: "明天他們沒課，安同要跟同學去參觀故宮博物院，看中國古代的東西，如玉也想一起去。",
        pinyin:
          "Míngtiān tāmen méi kè, Āntóng yào gēn tóngxué qù cānguān Gùgōng Bówùyuàn, kàn Zhōngguó gǔdài de dōngxi, Rúyù yě xiǎng yìqǐ qù.",
        vietnamese:
          "Ngày mai họ không có tiết học, An Đồng sẽ cùng bạn học đi tham quan Bảo tàng Cố Cung xem đồ cổ Trung Quốc, Như Ngọc cũng muốn đi cùng.",
      },
      {
        id: "b8-p4",
        hanzi: "安同的同學騎機車載他。因為到故宮沒有捷運，計程車又太貴了，所以如玉決定坐公車去，時間跟騎機車差不多。",
        pinyin:
          "Āntóng de tóngxué qí jīchē zài tā. Yīnwèi dào Gùgōng méiyǒu jiéyùn, jìchéngchē yòu tài guì le, suǒyǐ Rúyù juédìng zuò gōngchē qù, shíjiān gēn qí jīchē chàbùduō.",
        vietnamese:
          "Bạn học của An Đồng đi xe máy chở cậu. Vì đến Cố Cung không có tàu điện ngầm mà taxi lại quá đắt, nên Như Ngọc quyết định đi xe buýt, thời gian cũng xấp xỉ đi xe máy.",
      },
    ],
    newWords: [
      {
        word: "本來",
        pinyin: "běnlái",
        partOfSpeech: "Phó từ",
        meaning: "vốn dĩ, ban đầu",
        example: "她本來想坐火車去。(Cô ấy ban đầu muốn đi tàu hỏa.)",
      },
      {
        word: "雖然",
        pinyin: "suīrán",
        partOfSpeech: "Liên từ",
        meaning: "mặc dù (thường đi với 但是)",
        example: "雖然車票有點貴，但是很舒服。(Mặc dù vé hơi đắt nhưng rất thoải mái.)",
      },
    ],
    grammarTip: {
      title: "Phân biệt 或是 và 還是",
      detail: "或是 dùng trong câu trần thuật (A hoặc B đều được); 還是 dùng trong câu hỏi lựa chọn.",
      correctExample: "在網路上或是便利商店都可以買票。",
      wrongExample: "在網路上還是便利商店都可以買票。",
    },
    trueFalse: [
      { id: "b8-tf-1", statement: "坐火車去臺南要四個多鐘頭。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 火車太慢了，要四個多鐘頭." },
      { id: "b8-tf-2", statement: "高鐵車票只能在高鐵站買。", answer: false, points: 3, explanation: "Sai. Đoạn 2: Ở ga cao tốc, trên mạng hoặc cửa hàng tiện lợi đều mua được." },
      { id: "b8-tf-3", statement: "故宮博物院有很多中國古代的東西。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 看中國古代的東西." },
      { id: "b8-tf-4", statement: "如玉決定坐捷運去故宮。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 到故宮沒有捷運, Như Ngọc đi xe buýt (坐公車)." },
      { id: "b8-tf-5", statement: "騎機車和坐公車去故宮的時間差不多。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 時間跟騎機車差不多." },
    ],
    multipleChoice: [
      { id: "b8-mc-1", question: "如玉最後決定怎麼去臺南？", options: [{ key: "A", label: "坐火車" }, { key: "B", label: "坐高鐵" }, { key: "C", label: "騎機車" }], answer: "B", points: 5 },
      { id: "b8-mc-2", question: "為什麼明華覺得坐高鐵比較好？", options: [{ key: "A", label: "又快又舒服" }, { key: "B", label: "非常便宜" }, { key: "C", label: "不必買票" }], answer: "A", points: 5 },
      { id: "b8-mc-3", question: "安同怎麼去故宮博物院？", options: [{ key: "A", label: "坐公車" }, { key: "B", label: "坐計程車" }, { key: "C", label: "同學騎機車載他" }], answer: "C", points: 5 },
      { id: "b8-mc-4", question: "如玉為什麼不坐計程車去故宮？", options: [{ key: "A", label: "太慢了" }, { key: "B", label: "太貴了" }, { key: "C", label: "不舒服" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "b8-oe-1", question: "在哪裡可以買高鐵車票？", points: 5, sampleAnswer: "在高鐵站、網路上或是便利商店都可以買。", rubric: "Nêu đúng 3 nơi (3đ) + dùng 或是 / 都可以 (2đ)." },
      { id: "b8-oe-2", question: "為什麼如玉不能坐捷運去故宮？", points: 5, sampleAnswer: "因為到故宮沒有捷運。", rubric: "因為 (1đ) + 到故宮沒有捷運 (4đ)." },
      { id: "b8-oe-3", question: "你平常怎麼去學校或上班？為什麼？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我平常坐捷運去學校。因為坐捷運又快又方便。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng phương tiện / 又…又… (1đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu dùng 又…又… và câu so sánh 比",
    transformABuA: [
      { id: "b8-tr4-1", statement: "Đi tàu cao tốc vừa nhanh vừa thoải mái.", prefix: "坐高鐵", fullPatterns: ["又快又舒服"], partialPatterns: ["又快", "又舒服"], modelAnswer: "坐高鐵又快又舒服。", points: 5, partialPoints: 3, note: "Cấu trúc 又 + Tính từ 1 + 又 + Tính từ 2." },
      { id: "b8-tr4-2", statement: "Đi tàu cao tốc nhanh hơn đi tàu hỏa.", prefix: "坐高鐵", fullPatterns: ["比坐火車快", "比坐火车快", "比火車快", "比火车快"], partialPatterns: ["比坐火車", "比坐火车", "比火車"], modelAnswer: "坐高鐵比坐火車快。", points: 5, partialPoints: 3, note: "Cấu trúc A + 比 + B + Tính từ (không thêm 很 trước 快)." },
    ],
    translations: [
      { id: "b8-t1", index: 1, vietnamese: "Cuối tuần này tôi muốn cùng bạn đi Đài Nam chơi.", modelAnswer: "這個週末我想跟朋友去臺南玩。", pinyin: "Zhège zhōumò wǒ xiǎng gēn péngyǒu qù Táinán wán.", points: 6, criteria: "這個週末 (2đ) · 跟朋友 (2đ) · 去臺南玩 (2đ)", checks: [{ label: "這個週末", points: 2, patterns: ["這個週末", "这个周末"] }, { label: "跟朋友", points: 2, patterns: ["跟朋友", "和朋友"] }, { label: "去臺南玩", points: 2, patterns: ["去臺南玩", "去台南玩"] }] },
      { id: "b8-t2", index: 2, vietnamese: "Tàu hỏa chậm quá, đi tàu cao tốc nhanh hơn.", modelAnswer: "火車太慢了，坐高鐵比較快。", pinyin: "Huǒchē tài màn le, zuò gāotiě bǐjiào kuài.", points: 6, criteria: "火車太慢了 (3đ) · 坐高鐵比較快 (3đ)", checks: [{ label: "太慢了", points: 3, patterns: ["太慢了"] }, { label: "坐高鐵比較快", points: 3, patterns: ["坐高鐵比較快", "坐高铁比较快", "高鐵比較快", "高铁比较快"] }] },
      { id: "b8-t3", index: 3, vietnamese: "Đi tàu cao tốc vừa nhanh vừa thoải mái.", modelAnswer: "坐高鐵又快又舒服。", pinyin: "Zuò gāotiě yòu kuài yòu shūfú.", points: 6, criteria: "坐高鐵 (2đ) · 又快又舒服 (4đ)", checks: [{ label: "坐高鐵", points: 2, patterns: ["坐高鐵", "坐高铁"] }, { label: "又快又舒服", points: 4, patterns: ["又快又舒服"] }] },
      { id: "b8-t4", index: 4, vietnamese: "Ở trên mạng hoặc cửa hàng tiện lợi đều có thể mua vé.", modelAnswer: "在網路上或是便利商店都可以買票。", pinyin: "Zài wǎnglù shàng huòshì biànlì shāngdiàn dōu kěyǐ mǎi piào.", points: 8, criteria: "網路上 (2đ) · 或是 (3đ) · 便利商店 (3đ)", checks: [{ label: "網路上", points: 2, patterns: ["網路上", "网路上", "網上", "网上"] }, { label: "或是", points: 3, patterns: ["或是", "或者"] }, { label: "便利商店", points: 3, patterns: ["便利商店"] }] },
      { id: "b8-t5", index: 5, vietnamese: "Đến Cố Cung không có tàu điện ngầm, tôi đi xe buýt.", modelAnswer: "到故宮沒有捷運，我坐公車去。", pinyin: "Dào Gùgōng méiyǒu jiéyùn, wǒ zuò gōngchē qù.", points: 8, criteria: "到故宮沒有捷運 (4đ) · 坐公車 (4đ)", checks: [{ label: "沒有捷運", points: 4, patterns: ["沒有捷運", "没有捷运"] }, { label: "坐公車", points: 4, patterns: ["坐公車", "坐公车", "坐公共汽車", "坐公共汽车"] }] },
      { id: "b8-t6", index: 6, vietnamese: "Đi xe máy có nhanh hơn đi xe buýt không?", modelAnswer: "騎機車比坐公車快嗎？", pinyin: "Qí jīchē bǐ zuò gōngchē kuài ma?", points: 6, criteria: "騎機車 (2đ) · 比坐公車快 (4đ)", checks: [{ label: "騎機車", points: 2, patterns: ["騎機車", "骑机车"] }, { label: "比坐公車快", points: 4, patterns: ["比坐公車快", "比坐公车快"] }] },
    ],
    acceptedAlternatives: [
      "(4) 或是 và 或者 đều đúng trong câu trần thuật.",
      "(6) Dùng 騎機車比坐公車快不快？ (bỏ 嗎) cũng đúng.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "坐高鐵比坐火車很快", explanation: "Câu so sánh 比 không đi kèm phó từ 很 trước tính từ", correct: "坐高鐵比坐火車快" },
      { wrong: "在網路上還是便利商店都可以", explanation: "Câu trần thuật phải dùng 或是/或者, không dùng 還是", correct: "在網路上或是便利商店都可以" },
      { wrong: "坐機車", explanation: "Xe máy/xe đạp dùng động từ 騎 (cưỡi/lái), không dùng 坐", correct: "騎機車" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: câu 比 không dùng 很; câu trần thuật dùng 或是; xe máy dùng 騎機車.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 8 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 9 ========================
  {
    id: "bai-9",
    label: "Bài 9",
    level: "A1",
    courseTitle: "Lesson 9 · 第九課",
    title: "第九課：放假計畫與去貓空",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "安同 (Āntóng)",
      "田中 (Tiánzhōng)",
      "明華 (Mínghuá)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Nói về dự định kỳ nghỉ (放假、打算、旅行、不一定、有時候…有時候…)",
      "Cách nói ngày tháng và thời lượng (九月三十號、四、五天、多久)",
      "Đưa ra lời khuyên với 應該 và 建議 (逛夜市、去貓空喝茶)",
      "Câu điều kiện giả thiết 要是…就… (要是有空，就跟你們一起去)",
    ],
    paragraphs: [
      {
        id: "b9-p1",
        hanzi: "下個星期學校放五天的假，田中不打算回國，他打算在家看電視和影片學中文。",
        pinyin:
          "Xià ge xīngqí xuéxiào fàng wǔ tiān de jià, Tiánzhōng bù dǎsuàn huíguó, tā dǎsuàn zài jiā kàn diànshì hàn yǐngpiàn xué Zhōngwén.",
        vietnamese:
          "Tuần sau trường được nghỉ năm ngày, Điền Trung không định về nước, cậu dự định ở nhà xem tivi và video để học tiếng Trung.",
      },
      {
        id: "b9-p2",
        hanzi: "安同放假的時候不一定去旅行，有時候在家寫功課，有時候出去玩。這個星期六下午，安同要跟朋友去臺東玩四、五天，聽說那裡的風景非常漂亮。",
        pinyin:
          "Āntóng fàngjià de shíhòu bù yídìng qù lǚxíng, yǒushíhòu zài jiā xiě gōngkè, yǒushíhòu chūqù wán. Zhège xīngqíliù xiàwǔ, Āntóng yào gēn péngyǒu qù Táidōng wán sì, wǔ tiān, tīngshuō nàlǐ de fēngjǐng fēicháng piàoliang.",
        vietnamese:
          "Lúc nghỉ lễ An Đồng không nhất định đi du lịch, có lúc ở nhà làm bài tập, có lúc ra ngoài chơi. Chiều thứ Bảy tuần này, An Đồng sẽ cùng bạn đi Đài Đông chơi bốn, năm ngày, nghe nói phong cảnh ở đó vô cùng đẹp.",
      },
      {
        id: "b9-p3",
        hanzi: "田中的女朋友九月三十號要來臺灣看他，田中問明華有什麼建議。明華說臺灣的夜市很有名，他們應該去逛逛。",
        pinyin:
          "Tiánzhōng de nǚ péngyǒu jiǔ yuè sānshí hào yào lái Táiwān kàn tā, Tiánzhōng wèn Mínghuá yǒu shénme jiànyì. Mínghuá shuō Táiwān de yèshì hěn yǒumíng, tāmen yīnggāi qù guàngguang.",
        vietnamese:
          "Bạn gái của Điền Trung sẽ đến Đài Loan thăm cậu vào ngày 30 tháng 9, Điền Trung hỏi Minh Hoa có gợi ý gì không. Minh Hoa nói chợ đêm Đài Loan rất nổi tiếng, họ nên đi dạo thử.",
      },
      {
        id: "b9-p4",
        hanzi: "明華還建議他們去貓空喝茶，因為那裡的茶館和風景都很特別。田中請明華也一起去，明華說要是那時候有空，就跟他們一起去。",
        pinyin:
          "Mínghuá hái jiànyì tāmen qù Māokōng hē chá, yīnwèi nàlǐ de cháguǎn hàn fēngjǐng dōu hěn tèbié. Tiánzhōng qǐng Mínghuá yě yìqǐ qù, Mínghuá shuō yàoshì nà shíhòu yǒu kòng, jiù gēn tāmen yìqǐ qù.",
        vietnamese:
          "Minh Hoa còn gợi ý họ đến Miêu Không uống trà vì quán trà và phong cảnh ở đó đều rất đặc biệt. Điền Trung mời Minh Hoa đi cùng, Minh Hoa nói nếu lúc đó rảnh thì sẽ đi cùng họ.",
      },
    ],
    newWords: [
      {
        word: "風景",
        pinyin: "fēngjǐng",
        partOfSpeech: "Danh từ",
        meaning: "phong cảnh",
        example: "貓空的風景很美。(Phong cảnh ở Miêu Không rất đẹp.)",
      },
      {
        word: "特別",
        pinyin: "tèbié",
        partOfSpeech: "Tính từ / Phó từ",
        meaning: "đặc biệt",
        example: "臺灣的茶很特別。(Trà của Đài Loan rất đặc biệt.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý câu điều kiện 要是…，就…",
      detail: "Vế 1 nêu điều kiện sau 要是; vế 2 dùng 就 đặt sau chủ ngữ để chỉ kết quả.",
      correctExample: "要是我有空，就跟你一起去。",
      wrongExample: "要是我有空，跟我一起就去。",
    },
    trueFalse: [
      { id: "b9-tf-1", statement: "下個星期他們放五天的假。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 放五天的假." },
      { id: "b9-tf-2", statement: "田中放假的時候打算回國。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 田中不打算回國，打算在家學中文." },
      { id: "b9-tf-3", statement: "安同星期六下午要去臺東玩四、五天。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 這個星期六下午去臺東玩四、五天." },
      { id: "b9-tf-4", statement: "田中的女朋友十月三十號來臺灣。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 九月三十號 (30 tháng 9)." },
      { id: "b9-tf-5", statement: "明華建議田中帶女朋友去夜市和貓空。", answer: true, points: 3, explanation: "Đúng. Đoạn 3 & 4: 去夜市逛逛 và 去貓空喝茶." },
    ],
    multipleChoice: [
      { id: "b9-mc-1", question: "田中放假的時候打算做什麼？", options: [{ key: "A", label: "去臺東旅行" }, { key: "B", label: "在家看電視和影片學中文" }, { key: "C", label: "回日本看家人" }], answer: "B", points: 5 },
      { id: "b9-mc-2", question: "誰九月三十號要來臺灣？", options: [{ key: "A", label: "田中的女朋友" }, { key: "B", label: "安同的女朋友" }, { key: "C", label: "明華的哥哥" }], answer: "A", points: 5 },
      { id: "b9-mc-3", question: "明華建議去哪裡喝茶？", options: [{ key: "A", label: "臺東" }, { key: "B", label: "花蓮" }, { key: "C", label: "貓空" }], answer: "C", points: 5 },
      { id: "b9-mc-4", question: "明華會跟田中他們一起去貓空嗎？", options: [{ key: "A", label: "一定不去" }, { key: "B", label: "要是有空就去" }, { key: "C", label: "已經決定去了" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "b9-oe-1", question: "安同放假的時候常去旅行嗎？", points: 5, sampleAnswer: "不一定，有時候在家寫功課，有時候出去玩。", rubric: "不一定 (2đ) + 有時候…有時候… (3đ)." },
      { id: "b9-oe-2", question: "田中決定帶女朋友去哪裡喝茶？為什麼？", points: 5, sampleAnswer: "他決定帶她去貓空喝茶，因為那裡的茶館和風景都很特別。", rubric: "貓空 (2đ) + lý do phong cảnh/quán trà đẹp (3đ)." },
      { id: "b9-oe-3", question: "放假的時候，你打算做什麼？要是朋友來玩，你會帶他去哪裡？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "放假的時候，我打算去旅行。要是朋友來玩，我就帶他去逛夜市。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 打算 / 要是…就… (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu với 有時候…有時候… và 要是…就…",
    transformABuA: [
      { id: "b9-tr4-1", statement: "Có lúc ở nhà làm bài tập, có lúc ra ngoài chơi.", prefix: "我", fullPatterns: ["有時候在家寫功課，有時候出去玩", "有时候在家写功课，有时候出去玩", "有時候在家寫功課有時候出去玩"], partialPatterns: ["有時候", "有时候"], modelAnswer: "我有時候在家寫功課，有時候出去玩。", points: 5, partialPoints: 3, note: "Dùng cặp 有時候…，有時候… để nối hai hoạt động luân phiên." },
      { id: "b9-tr4-2", statement: "Nếu lúc đó tôi rảnh, thì sẽ đi cùng các bạn.", prefix: "要是那時候我有空，", fullPatterns: ["就跟你們一起去", "就跟你们一起去", "我就跟你們一起去", "我就跟你们一起去"], partialPatterns: ["就跟", "一起去"], modelAnswer: "要是那時候我有空，就跟你們一起去。", points: 5, partialPoints: 3, note: "Dùng 就 ở vế kết quả sau 要是." },
    ],
    translations: [
      { id: "b9-t1", index: 1, vietnamese: "Tuần sau chúng ta được nghỉ năm ngày.", modelAnswer: "下個星期我們放五天的假。", pinyin: "Xià ge xīngqí wǒmen fàng wǔ tiān de jià.", points: 6, criteria: "下個星期 (2đ) · 放五天的假 (4đ)", checks: [{ label: "下個星期", points: 2, patterns: ["下個星期", "下个星期", "下星期"] }, { label: "放五天的假", points: 4, patterns: ["放五天的假", "放五天假"] }] },
      { id: "b9-t2", index: 2, vietnamese: "Tôi dự định ở nhà xem video học tiếng Trung.", modelAnswer: "我打算在家看影片學中文。", pinyin: "Wǒ dǎsuàn zài jiā kàn yǐngpiàn xué Zhōngwén.", points: 6, criteria: "打算 (2đ) · 在家看影片 (2đ) · 學中文 (2đ)", checks: [{ label: "打算", points: 2, patterns: ["打算"] }, { label: "看影片", points: 2, patterns: ["看影片"] }, { label: "學中文", points: 2, patterns: ["學中文", "学中文"] }] },
      { id: "b9-t3", index: 3, vietnamese: "Lúc nghỉ lễ, bạn có thường đi du lịch không?", modelAnswer: "放假的時候，你常去旅行嗎？", pinyin: "Fàngjià de shíhòu, nǐ cháng qù lǚxíng ma?", points: 8, criteria: "放假的時候 (4đ) · 常去旅行嗎 (4đ)", checks: [{ label: "放假的時候", points: 4, patterns: ["放假的時候", "放假的时候"] }, { label: "常去旅行", points: 4, patterns: ["常去旅行"] }] },
      { id: "b9-t4", index: 4, vietnamese: "Chợ đêm Đài Loan rất nổi tiếng, các bạn nên đi dạo thử.", modelAnswer: "臺灣的夜市很有名，你們應該去逛逛。", pinyin: "Táiwān de yèshì hěn yǒumíng, nǐmen yīnggāi qù guàngguang.", points: 8, criteria: "夜市很有名 (4đ) · 應該去逛逛 (4đ)", checks: [{ label: "夜市很有名", points: 4, patterns: ["夜市很有名"] }, { label: "應該去逛逛", points: 4, patterns: ["應該去逛逛", "应该去逛逛", "應該逛逛"] }] },
      { id: "b9-t5", index: 5, vietnamese: "Tôi quyết định dẫn cô ấy đến Miêu Không uống trà.", modelAnswer: "我決定帶她去貓空喝茶。", pinyin: "Wǒ juédìng dài tā qù Māokōng hē chá.", points: 6, criteria: "決定 (2đ) · 帶她去貓空 (4đ)", checks: [{ label: "決定", points: 2, patterns: ["決定", "决定"] }, { label: "帶她去貓空", points: 4, patterns: ["帶她去貓空", "带她去猫空"] }] },
      { id: "b9-t6", index: 6, vietnamese: "Nếu lúc đó tôi rảnh thì sẽ đi cùng bạn.", modelAnswer: "要是那時候我有空，就跟你一起去。", pinyin: "Yàoshì nà shíhòu wǒ yǒu kòng, jiù gēn nǐ yìqǐ qù.", points: 6, criteria: "要是…有空 (3đ) · 就跟你一起去 (3đ)", checks: [{ label: "要是", points: 3, patterns: ["要是", "如果"] }, { label: "就跟", points: 3, patterns: ["就跟你", "就跟你們", "就和你"] }] },
    ],
    acceptedAlternatives: [
      "(6) Dùng 如果 thay cho 要是 cũng hoàn toàn đúng.",
      "(1) 放五天假 = 放五天的假.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "的時候放假", explanation: "Cụm \"lúc…\" trong tiếng Trung là …的時候 (đặt 的時候 ở sau)", correct: "放假的時候" },
      { wrong: "要是我有空，就我跟你去", explanation: "Phó từ 就 luôn đứng sau chủ ngữ, không đứng trước 我", correct: "要是我有空，我就跟你去" },
      { wrong: "三十號九月", explanation: "Tiếng Trung xếp từ lớn đến nhỏ: tháng trước, ngày sau", correct: "九月三十號" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: …的時候 đặt sau sự việc; 就 đứng sau chủ ngữ; ngày tháng viết tháng trước ngày sau (九月三十號).",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 9 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 10 ========================
  {
    id: "bai-10",
    label: "Bài 10",
    level: "A1",
    courseTitle: "Lesson 10 · 第十課",
    title: "第十課：臺灣的水果與去花蓮",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "如玉 (Rúyù)",
      "月美 (Yuèměi)",
      "明華 (Mínghuá)",
      "田中 (Tiánzhōng)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Màu sắc và miêu tả mùi vị láy (黃色的、紅色的、香香的、甜甜的)",
      "Định ngữ chỉ người với 的 (穿紅衣服的這個、矮的是老闆)",
      "Câu nhân quả 因為…所以… (因為人比較少，所以不太貴)",
      "Cấu trúc 從…往…看 (從窗戶往外看)",
    ],
    paragraphs: [
      {
        id: "b10-p1",
        hanzi: "臺灣有很多好吃的水果。今天月美給如玉一塊黃色的芒果，如玉吃了以後覺得香香的、甜甜的，非常好吃。",
        pinyin:
          "Táiwān yǒu hěn duō hǎochī de shuǐguǒ. Jīntiān Yuèměi gěi Rúyù yí kuài huángsè de mángguǒ, Rúyù chī le yǐhòu juéde xiāngxiāng de, tiántián de, fēicháng hǎochī.",
        vietnamese:
          "Đài Loan có rất nhiều trái cây ngon. Hôm nay Nguyệt Mỹ đưa cho Như Ngọc một miếng xoài màu vàng, Như Ngọc ăn xong thấy thơm thơm, ngọt ngọt, vô cùng ngon.",
      },
      {
        id: "b10-p2",
        hanzi: "昨天明華也給了她們紅色的西瓜。如玉以前不喜歡吃水果，現在很喜歡了。月美說越南的水果也很好吃，歡迎如玉以後去越南玩。",
        pinyin:
          "Zuótiān Mínghuá yě gěi le tāmen hóngsè de xīguā. Rúyù yǐqián bù xǐhuān chī shuǐguǒ, xiànzài hěn xǐhuān le. Yuèměi shuō Yuènán de shuǐguǒ yě hěn hǎochī, huānyíng Rúyù yǐhòu qù Yuènán wán.",
        vietnamese:
          "Hôm qua Minh Hoa cũng cho họ dưa hấu màu đỏ. Trước đây Như Ngọc không thích ăn trái cây, nhưng bây giờ rất thích rồi. Nguyệt Mỹ nói trái cây Việt Nam cũng rất ngon, chào mừng Như Ngọc sau này sang Việt Nam chơi.",
      },
      {
        id: "b10-p3",
        hanzi: "上個月，田中跟女朋友去花蓮玩，拍了很多照片。照片裡穿紅衣服的是田中的女朋友，穿黃衣服的是旅館老闆的太太，矮的是老闆，高的是老闆的弟弟。",
        pinyin:
          "Shàng ge yuè, Tiánzhōng gēn nǚ péngyǒu qù Huālián wán, pāi le hěn duō zhàopiàn. Zhàopiàn lǐ chuān hóng yīfú de shì Tiánzhōng de nǚ péngyǒu, chuān huáng yīfú de shì lǚguǎn lǎobǎn de tàitai, ǎi de shì lǎobǎn, gāo de shì lǎobǎn de dìdi.",
        vietnamese:
          "Tháng trước, Điền Trung và bạn gái đi Hoa Liên chơi, chụp rất nhiều ảnh. Trong ảnh người mặc áo đỏ là bạn gái Điền Trung, người mặc áo vàng là vợ chủ khách sạn, người thấp là ông chủ còn người cao là em trai ông ấy.",
      },
      {
        id: "b10-p4",
        hanzi: "田中住的那家旅館很乾淨，從窗戶往外看就是藍色的大海。因為當時去玩的人比較少，所以旅館不太貴，明華聽了下次也想去住。",
        pinyin:
          "Tiánzhōng zhù de nà jiā lǚguǎn hěn gānjìng, cóng chuānghù wǎng wài kàn jiù shì lánsè de dàhǎi. Yīnwèi dāngshí qù wán de rén bǐjiào shǎo, suǒyǐ lǚguǎn bú tài guì, Mínghuá tīng le xià cì yě xiǎng qù zhù.",
        vietnamese:
          "Khách sạn Điền Trung ở rất sạch sẽ, từ cửa sổ nhìn ra ngoài chính là biển xanh rộng lớn. Vì lúc đó khách du lịch khá ít nên khách sạn không đắt lắm, Minh Hoa nghe xong lần sau cũng muốn đến ở.",
      },
    ],
    newWords: [
      {
        word: "當時",
        pinyin: "dāngshí",
        partOfSpeech: "Danh từ chỉ thời gian",
        meaning: "lúc đó, khi ấy",
        example: "因為當時去玩的人比較少。(Vì lúc đó người đi chơi khá ít.)",
      },
      {
        word: "乾淨",
        pinyin: "gānjìng",
        partOfSpeech: "Tính từ",
        meaning: "sạch sẽ",
        example: "這家旅館很乾淨。(Khách sạn này rất sạch sẽ.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 以前…，現在…了",
      detail: "Dùng để nêu sự thay đổi giữa trước đây và hiện tại; cuối vế hiện tại có 了 chỉ sự biến đổi trạng thái.",
      correctExample: "我以前不喜歡吃水果，現在很喜歡了。",
      wrongExample: "我以前不喜歡吃水果，現在很喜歡不。",
    },
    trueFalse: [
      { id: "b10-tf-1", statement: "如玉覺得芒果香香的、甜甜的。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 覺得香香的、甜甜的，非常好吃." },
      { id: "b10-tf-2", statement: "如玉以前就很喜歡吃水果。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 如玉以前不喜歡吃水果，現在很喜歡了." },
      { id: "b10-tf-3", statement: "穿紅衣服的是旅館老闆的太太。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 穿紅衣服的是田中的女朋友, vợ ông chủ mặc áo vàng (黃衣服)." },
      { id: "b10-tf-4", statement: "從旅館窗戶往外看是藍色的大海。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 從窗戶往外看就是藍色的大海." },
      { id: "b10-tf-5", statement: "因為去花蓮玩的人很多，所以旅館很貴。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 因為當時去玩的人比較少，所以旅館不太貴." },
    ],
    multipleChoice: [
      { id: "b10-mc-1", question: "昨天明華給她們的紅色水果是什麼？", options: [{ key: "A", label: "芒果" }, { key: "B", label: "西瓜" }, { key: "C", label: "蘋果" }], answer: "B", points: 5 },
      { id: "b10-mc-2", question: "照片裡穿黃衣服的人是誰？", options: [{ key: "A", label: "田中的女朋友" }, { key: "B", label: "旅館老闆的太太" }, { key: "C", label: "月美" }], answer: "B", points: 5 },
      { id: "b10-mc-3", question: "旅館的老闆長什麼樣子？", options: [{ key: "A", label: "比較矮" }, { key: "B", label: "很高" }, { key: "C", label: "沒說" }], answer: "A", points: 5 },
      { id: "b10-mc-4", question: "田中住的旅館怎麼樣？", options: [{ key: "A", label: "又舊又貴" }, { key: "B", label: "很乾淨，不太貴" }, { key: "C", label: "離海很遠" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "b10-oe-1", question: "為什麼花蓮那家旅館不太貴？", points: 5, sampleAnswer: "因為當時去玩的人比較少，所以旅館不太貴。", rubric: "因為…所以… (2đ) + 人比較少 (3đ)." },
      { id: "b10-oe-2", question: "照片裡高的那位男士是誰？", points: 5, sampleAnswer: "高的是旅館老闆的弟弟。", rubric: "高的 (2đ) + 旅館老闆的弟弟 (3đ)." },
      { id: "b10-oe-3", question: "你最喜歡吃什麼水果？是什麼顏色的？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我最喜歡吃芒果。芒果是黃色的，香香的、甜甜的。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + nêu màu sắc/mùi vị (1đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 因為…所以… và định ngữ 的",
    transformABuA: [
      { id: "b10-tr4-1", statement: "Vì người đi chơi ít nên khách sạn không đắt lắm.", prefix: "因為去玩的人比較少，", fullPatterns: ["所以旅館不太貴", "所以旅馆不太贵", "所以不太貴", "所以不太贵"], partialPatterns: ["所以"], modelAnswer: "因為去玩的人比較少，所以旅館不太貴。", points: 5, partialPoints: 3, note: "Dùng 所以 mở đầu vế kết quả." },
      { id: "b10-tr4-2", statement: "Người mặc áo đỏ là bạn gái của tôi.", prefix: "", fullPatterns: ["穿紅衣服的是我女朋友", "穿红衣服的是我女朋友", "穿紅衣服的是我的女朋友", "穿红衣服的是我的女朋友"], partialPatterns: ["穿紅衣服的", "穿红衣服的"], modelAnswer: "穿紅衣服的是我女朋友。", points: 5, partialPoints: 3, note: "Dùng 穿紅衣服的 để chỉ \"người mặc áo đỏ\"." },
    ],
    translations: [
      { id: "b10-t1", index: 1, vietnamese: "Trái cây màu vàng này gọi là gì?", modelAnswer: "這個黃色的水果叫什麼？", pinyin: "Zhège huángsè de shuǐguǒ jiào shénme?", points: 6, criteria: "黃色的水果 (3đ) · 叫什麼 (3đ)", checks: [{ label: "黃色的水果", points: 3, patterns: ["黃色的水果", "黄色的水果"] }, { label: "叫什麼", points: 3, patterns: ["叫什麼", "叫什么"] }] },
      { id: "b10-t2", index: 2, vietnamese: "Trước đây tôi không thích ăn trái cây, bây giờ rất thích rồi.", modelAnswer: "我以前不喜歡吃水果，現在很喜歡了。", pinyin: "Wǒ yǐqián bù xǐhuān chī shuǐguǒ, xiànzài hěn xǐhuān le.", points: 8, criteria: "以前不喜歡 (4đ) · 現在很喜歡了 (4đ)", checks: [{ label: "以前不喜歡", points: 4, patterns: ["以前不喜歡", "以前不喜欢"] }, { label: "現在很喜歡了", points: 4, patterns: ["現在很喜歡了", "现在很喜欢了"] }] },
      { id: "b10-t3", index: 3, vietnamese: "Nếu có cơ hội, tôi muốn ăn thử xem.", modelAnswer: "要是有機會，我想吃吃看。", pinyin: "Yàoshì yǒu jīhuì, wǒ xiǎng chī chī kàn.", points: 6, criteria: "要是有機會 (3đ) · 吃吃看 (3đ)", checks: [{ label: "有機會", points: 3, patterns: ["有機會", "有机会"] }, { label: "吃吃看", points: 3, patterns: ["吃吃看", "試試看", "试试看"] }] },
      { id: "b10-t4", index: 4, vietnamese: "Người mặc áo đỏ là bạn gái Điền Trung.", modelAnswer: "穿紅衣服的是田中的女朋友。", pinyin: "Chuān hóng yīfú de shì Tiánzhōng de nǚ péngyǒu.", points: 6, criteria: "穿紅衣服的 (3đ) · 田中的女朋友 (3đ)", checks: [{ label: "穿紅衣服的", points: 3, patterns: ["穿紅衣服的", "穿红衣服的"] }, { label: "女朋友", points: 3, patterns: ["女朋友"] }] },
      { id: "b10-t5", index: 5, vietnamese: "Từ cửa sổ nhìn ra ngoài là biển lớn màu xanh lam.", modelAnswer: "從窗戶往外看，是藍色的大海。", pinyin: "Cóng chuānghù wǎng wài kàn, shì lánsè de dàhǎi.", points: 8, criteria: "從窗戶往外看 (4đ) · 藍色的大海 (4đ)", checks: [{ label: "從窗戶往外看", points: 4, patterns: ["從窗戶往外看", "从窗户往外看"] }, { label: "藍色的大海", points: 4, patterns: ["藍色的大海", "蓝色的大海"] }] },
      { id: "b10-t6", index: 6, vietnamese: "Vì người đi chơi khá ít nên khách sạn không đắt lắm.", modelAnswer: "因為去玩的人比較少，所以旅館不太貴。", pinyin: "Yīnwèi qù wán de rén bǐjiào shǎo, suǒyǐ lǚguǎn bú tài guì.", points: 6, criteria: "因為…比較少 (3đ) · 所以旅館不太貴 (3đ)", checks: [{ label: "因為", points: 3, patterns: ["因為", "因为"] }, { label: "所以旅館不太貴", points: 3, patterns: ["所以旅館不太貴", "所以旅馆不太贵", "所以不太貴", "所以不太贵"] }] },
    ],
    acceptedAlternatives: [
      "(3) Dùng 如果有機會 cũng đúng.",
      "(4) 穿紅色衣服的 = 穿紅衣服的.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "水果黃色的", explanation: "Màu sắc là định ngữ phải đứng trước danh từ 水果", correct: "黃色的水果" },
      { wrong: "看往外從窗戶", explanation: "Trạng ngữ hướng (從窗戶往外) phải đặt trước động từ 看", correct: "從窗戶往外看" },
      { wrong: "雖然去玩的人少，所以不貴", explanation: "Nhầm cặp 雖然…但是 với 因為…所以", correct: "因為去玩的人少，所以不太貴" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: định ngữ đứng trước danh từ (黃色的水果); 從窗戶往外 đặt trước 看; dùng đúng cặp 因為…所以.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 10 – Maomi Chinese Dictionary (TOCFL A1).",
  },
];
