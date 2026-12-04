import type { ReadingPassage } from "./readingPassagesTypes";

export const READING_PASSAGES_A2_PART_2: ReadingPassage[] = [
  // ======================== A2 BÀI 6 ========================
  {
    id: "a2-bai-6",
    label: "Bài 6",
    level: "A2",
    courseTitle: "Lesson 6 · 第六課 (A2)",
    title: "第六課：計畫搬到學校附近",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "李東健 (Lǐ Dōngjiàn, du học sinh Hàn Quốc)",
      "高美玲 (Gāo Měilíng, bạn cùng nhà hiện tại)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Câu chữ 把 chỉ vị trí/kết quả: 把 + tân ngữ + động từ + 在/到 + nơi chốn",
      "Câu điều kiện: 如果…就… (nếu… thì…)",
      "Từ vựng thuê nhà: 租房子、合約、套房、隨身碟、家具、光線",
      "Từ vựng sinh hoạt sinh viên: 社團活動、生活費、圖書館",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "韓國學生李東健現在租的房間離師大很遠，每天騎腳踏車上學差不多要花一個小時。為了節省通勤時間，他決定搬到學校附近。最近他常在租屋網站上找房子，還把滿意的房屋資料全都存在隨身碟裡，方便跟房東聯絡。",
        pinyin:
          "Hánguó xuéshēng Lǐ Dōngjiàn xiànzài zū de fángjiān lí Shīdà hěn yuǎn, měitiān qí jiǎotàchē shàngxué chàbuduō yào huā yí ge xiǎoshí. Wèile jiéshěng tōngqín shíjiān, tā juédìng bān dào xuéxiào fùjìn. Zuìjìn tā cháng zài zūwū wǎngzhàn shàng zhǎo fángzi, hái bǎ mǎnyì de fángwū zīliào quándōu cún zài suíshēndié lǐ, fāngbiàn gēn fángdōng liánluò.",
        vietnamese:
          "Sinh viên Hàn Quốc Lý Đông Kiện hiện thuê phòng cách Sư Đại rất xa, mỗi ngày đạp xe đi học mất gần một tiếng đồng hồ. Để tiết kiệm thời gian đi lại, cậu quyết định chuyển đến gần trường. Gần đây cậu thường tìm nhà trên các trang web cho thuê, còn lưu toàn bộ thông tin phòng ưng ý vào USB để tiện liên hệ với chủ nhà.",
      },
      {
        id: "p2",
        hanzi: "其實東健三個月前才簽了租屋合約，合約還沒到期。幸好班上一位同學很喜歡這裡安靜的環境，願意搬進來住並繼續付房租，還答應開車幫東健搬家，讓他省了不少麻煩。",
        pinyin:
          "Qíshí Dōngjiàn sān ge yuè qián cái qiān le zūwū héyuē, héyuē hái méi dàoqī. Xìnghǎo bān shàng yí wèi tóngxué hěn xǐhuān zhèlǐ ānjìng de huánjìng, yuànyì bān jìnlái zhù bìng jìxù fù fángzū, hái dāyìng kāichē bāng Dōngjiàn bānjiā, ràng tā shěng le bùshǎo máfan.",
        vietnamese:
          "Thật ra Đông Kiện mới ký hợp đồng thuê nhà cách đây ba tháng, hợp đồng vẫn chưa hết hạn. May mà một bạn cùng lớp rất thích môi trường yên tĩnh ở đây, đồng ý dọn vào ở và tiếp tục trả tiền thuê nhà, lại còn nhận lời lái xe giúp Đông Kiện chuyển nhà, giúp cậu đỡ biết bao phiền phức.",
      },
      {
        id: "p3",
        hanzi: "東健想在捷運站附近找一間套房，裡面最好已經有床、桌子、椅子等基本家具，而且光線要好，周圍環境不要太吵。他覺得跟首爾比起來，台北的生活費低一些。如果搬到學校附近，晚上就可以在圖書館多待一會兒，也能多參加社團活動。",
        pinyin:
          "Dōngjiàn xiǎng zài jiéyùnzhàn fùjìn zhǎo yì jiān tàofáng, lǐmiàn zuìhǎo yǐjīng yǒu chuáng, zhuōzi, yǐzi děng jīběn jiājù, érqiě guāngxiàn yào hǎo, zhōuwéi huánjìng búyào tài chǎo. Tā juéde gēn Shǒu'ěr bǐqǐlái, Táiběi de shēnghuófèi dī yìxiē. Rúguǒ bān dào xuéxiào fùjìn, wǎnshàng jiù kěyǐ zài túshūguǎn duō dāi yìhuǐr, yě néng duō cānjiā shètuán huódòng.",
        vietnamese:
          "Đông Kiện muốn tìm một phòng khép kín gần ga tàu điện ngầm, bên trong tốt nhất có sẵn nội thất cơ bản như giường, bàn, ghế, hơn nữa ánh sáng phải tốt, môi trường xung quanh đừng quá ồn ào. Cậu thấy so với Seoul, chi phí sinh hoạt ở Đài Bắc thấp hơn một chút. Nếu chuyển đến gần trường, buổi tối cậu có thể ở lại thư viện lâu hơn và tham gia nhiều hoạt động câu lạc bộ hơn.",
      },
      {
        id: "p4",
        hanzi: "聽到東健要搬走，室友高美玲有點捨不得，因為少了一個天天一起練習中文的朋友。東健把一些自己用不到的日用品留在原來的地方給大家用，並答應搬好家以後一定常回來拜訪、聊天。",
        pinyin:
          "Tīngdào Dōngjiàn yào bānzǒu, shìyǒu Gāo Měilíng yǒudiǎn shěbude, yīnwèi shǎo le yí ge tiāntiān yìqǐ liànxí Zhōngwén de péngyou. Dōngjiàn bǎ yìxiē zìjǐ yòngbudào de rìyòngpǐn liú zài yuánlái de dìfang gěi dàjiā yòng, bìng dāyìng bān hǎo jiā yǐhòu yídìng cháng huílái bàifǎng, liáotiān.",
        vietnamese:
          "Nghe tin Đông Kiện sắp chuyển đi, bạn cùng nhà Cao Mỹ Linh có chút lưu luyến vì mất đi một người bạn ngày nào cũng cùng luyện tiếng Trung. Đông Kiện để lại một số đồ dùng hằng ngày bản thân không dùng đến ở chỗ cũ cho mọi người dùng, và hứa sau khi dọn nhà xong nhất định sẽ thường xuyên quay lại thăm và trò chuyện.",
      },
    ],
    newWords: [
      {
        word: "套房",
        pinyin: "tàofáng",
        partOfSpeech: "Danh từ",
        meaning: "phòng khép kín (có nhà vệ sinh riêng)",
        example: "我想在捷運站附近租一間套房。(Tôi muốn thuê một phòng khép kín gần ga tàu điện.)",
      },
      {
        word: "隨身碟",
        pinyin: "suíshēndié",
        partOfSpeech: "Danh từ",
        meaning: "ổ đĩa USB",
        example: "他把租屋資料存在隨身碟裡。(Cậu ấy lưu thông tin thuê nhà vào USB.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý câu chữ 把 với 在 / 到",
      detail: "Khi nói đặt/lưu/chuyển vật gì vào vị trí cụ thể, dùng cấu trúc: Chủ ngữ + 把 + Tân ngữ + Động từ + 在/到 + Nơi chốn.",
      correctExample: "他把資料存在隨身碟裡。",
      wrongExample: "他存在隨身碟裡把資料。",
    },
    trueFalse: [
      { id: "tf-1", statement: "東健現在每天騎腳踏車去師大約花一個小時。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 每天騎腳踏車上學差不多要花一個小時。" },
      { id: "tf-2", statement: "東健的租屋合約已經到期了。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 合約還沒到期 (mới ký cách đây 3 tháng)." },
      { id: "tf-3", statement: "東健的同學願意搬進去住，還會開車幫他搬家。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 願意搬進來住並繼續付房租，還答應開車幫東健搬家。" },
      { id: "tf-4", statement: "東健覺得台北的生活費比首爾高很多。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 跟首爾比起來，台北的生活費低一些。" },
      { id: "tf-5", statement: "美玲很捨不得東健搬走，因為少了一個練習中文的朋友。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 美玲有點捨不得，因為少了一個天天一起練習中文的朋友。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "東健把網路上找到的租屋資料放在哪裡？", options: [{ key: "A", label: "寫在筆記本上" }, { key: "B", label: "存在隨身碟裡" }, { key: "C", label: "寄到郵局" }], answer: "B", points: 5 },
      { id: "mc-2", question: "東健對新套房沒有提出哪一項要求？", options: [{ key: "A", label: "光線要好、不要太吵" }, { key: "B", label: "有床、桌子、椅子等基本家具" }, { key: "C", label: "一定要有大廚房和陽台" }], answer: "C", points: 5 },
      { id: "mc-3", question: "搬到學校附近以後，東健晚上可以做什麼？", options: [{ key: "A", label: "在圖書館多待一會兒、參加社團活動" }, { key: "B", label: "每天回首爾看家人" }, { key: "C", label: "去語言中心教法文" }], answer: "A", points: 5 },
      { id: "mc-4", question: "東健搬走前把用不到的日用品怎麼處理？", options: [{ key: "A", label: "全部丟掉" }, { key: "B", label: "留在原來的地方給大家用" }, { key: "C", label: "賣給房東" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "合約還沒到期，東健是怎麼解決租屋問題的？", points: 5, sampleAnswer: "班上一位同學喜歡這裡的環境，願意搬進來住並付房租，還開車幫東健搬家。", rubric: "同學搬進來付房租 (3đ) + 開車幫他搬家 (2đ)." },
      { id: "oe-2", question: "東健想找什麼樣的套房？", points: 5, sampleAnswer: "他想找捷運站附近、有基本家具、光線好、環境不要太吵的套房。", rubric: "捷運站附近 (1.5đ) + 有家具 (1.5đ) + 光線好/不太吵 (2đ)." },
      { id: "oe-3", question: "你租房子的時候，最重視哪些條件？為什麼？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我租房子最重視交通方便和環境安靜。如果離捷運站近，每天上學就能節省很多時間。", rubric: "Đúng ngữ pháp (3đ) + dùng từ vựng bài học (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 把…在 và 如果…就…",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng câu chữ 把 viết: Đông Kiện lưu thông tin thuê nhà vào trong USB.",
        prefix: "東健",
        fullPatterns: ["把租屋資料存在隨身碟裡", "把租屋资料存在随身碟里", "把資料存在隨身碟裡", "把资料存在随身碟里"],
        partialPatterns: ["把", "存在隨身碟", "存在随身碟"],
        modelAnswer: "東健把租屋資料存在隨身碟裡。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 把 + (租屋)資料 + 存在隨身碟裡 được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 如果…就… viết: nếu chuyển đến gần trường, cậu ấy có thể ở thư viện lâu hơn.",
        prefix: "如果搬到學校附近，",
        fullPatterns: ["他就可以在圖書館多待一會兒", "他就可以在图书馆多待一会儿", "就可以在圖書館多待一會兒", "就可以在图书馆多待一会儿"],
        partialPatterns: ["就可以", "圖書館", "图书馆"],
        modelAnswer: "如果搬到學校附近，他就可以在圖書館多待一會兒。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng vế sau 就 + 可以在圖書館多待一會兒 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Phòng cậu ấy đang thuê cách Sư Đại rất xa.", modelAnswer: "他現在租的房間離師大很遠。", pinyin: "Tā xiànzài zū de fángjiān lí Shīdà hěn yuǎn.", points: 7, criteria: "租的房間 (3đ) · 離師大很遠 (4đ)", checks: [{ label: "租的房間", points: 3, patterns: ["租的房間", "租的房间", "房間", "房间"] }, { label: "離師大很遠", points: 4, patterns: ["離師大很遠", "离师大很远"] }] },
      { id: "tr-2", index: 2, vietnamese: "Cậu ấy lưu toàn bộ thông tin nhà vào trong USB.", modelAnswer: "他把房屋資料都存在隨身碟裡。", pinyin: "Tā bǎ fángwū zīliào dōu cún zài suíshēndié lǐ.", points: 7, criteria: "把…資料 (3đ) · 存在隨身碟裡 (4đ)", checks: [{ label: "把…資料", points: 3, patterns: ["把", "資料", "资料"] }, { label: "存在隨身碟裡", points: 4, patterns: ["存在隨身碟裡", "存在随身碟里", "隨身碟", "随身碟"] }] },
      { id: "tr-3", index: 3, vietnamese: "Hợp đồng thuê nhà vẫn chưa hết hạn, may mà có bạn học đồng ý dọn vào ở.", modelAnswer: "租屋合約還沒到期，幸好有同學願意搬進來住。", pinyin: "Zūwū héyuē hái méi dàoqī, xìnghǎo yǒu tóngxué yuànyì bān jìnlái zhù.", points: 7, criteria: "合約還沒到期 (3.5đ) · 幸好…願意搬進來 (3.5đ)", checks: [{ label: "合約還沒到期", points: 3.5, patterns: ["合約還沒到期", "合约还没到期", "沒到期", "没到期"] }, { label: "幸好…搬進來", points: 3.5, patterns: ["幸好", "搬進來", "搬进来"] }] },
      { id: "tr-4", index: 4, vietnamese: "Cậu ấy muốn tìm một phòng khép kín gần ga tàu điện, ánh sáng tốt và không quá ồn.", modelAnswer: "他想在捷運站附近找一間光線好、不太吵的套房。", pinyin: "Tā xiǎng zài jiéyùnzhàn fùjìn zhǎo yì jiān guāngxiàn hǎo, bú tài chǎo de tàofáng.", points: 7, criteria: "捷運站附近 (2đ) · 光線好、不太吵 (3đ) · 套房 (2đ)", checks: [{ label: "捷運站附近", points: 2, patterns: ["捷運站附近", "捷运站附近"] }, { label: "光線好", points: 3, patterns: ["光線好", "光线好", "吵"] }, { label: "套房", points: 2, patterns: ["套房"] }] },
      { id: "tr-5", index: 5, vietnamese: "Nếu chuyển đến gần trường thì có thể tham gia nhiều hoạt động câu lạc bộ hơn.", modelAnswer: "如果搬到學校附近，就可以多參加社團活動。", pinyin: "Rúguǒ bān dào xuéxiào fùjìn, jiù kěyǐ duō cānjiā shètuán huódòng.", points: 6, criteria: "如果…就… (3đ) · 參加社團活動 (3đ)", checks: [{ label: "如果…就…", points: 3, patterns: ["如果", "就"] }, { label: "社團活動", points: 3, patterns: ["社團活動", "社团活动"] }] },
      { id: "tr-6", index: 6, vietnamese: "Đông Kiện để lại đồ dùng không cần thiết ở chỗ cũ.", modelAnswer: "東健把用不到的東西留在原來的地方。", pinyin: "Dōngjiàn bǎ yòngbudào de dōngxi liú zài yuánlái de dìfang.", points: 6, criteria: "把用不到的東西 (3đ) · 留在原來的地方 (3đ)", checks: [{ label: "把…東西", points: 3, patterns: ["把", "用不到"] }, { label: "留在原來的地方", points: 3, patterns: ["留在原來的地方", "留在原来的地方", "留在"] }] },
    ],
    acceptedAlternatives: [
      "(2) Có thể lược 房屋 và viết 他把資料都存在隨身碟裡.",
      "(4) Có thể tách thành hai vế: 光線要好，環境不要太吵.",
    ],
    commonMistakes: [
      { wrong: "他把資料在隨身碟裡存", explanation: "Giới từ 在 + nơi chốn phải đứng sau động từ 存 trong câu chữ 把.", correct: "他把資料存在隨身碟裡。" },
      { wrong: "房間跟師大很遠", explanation: "Khoảng cách giữa hai địa điểm dùng 離 (A 離 B 很遠), không dùng 跟.", correct: "房間離師大很遠。" },
    ],
    aiPromptNote: "Chấm rõ câu chữ 把 + O + V + 在/到 và giới từ 離 chỉ khoảng cách.",
    footerNote: "A2 Bài 6 · Chủ đề tìm thuê phòng gần trường, chuyển nhà và cuộc sống sinh viên.",
  },

  // ======================== A2 BÀI 7 ========================
  {
    id: "a2-bai-7",
    label: "Bài 7",
    level: "A2",
    courseTitle: "Lesson 7 · 第七課 (A2)",
    title: "第七課：台北的垃圾車與資源回收",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "李東健 (Lǐ Dōngjiàn, sinh viên Hàn Quốc)",
      "陳太太 (Chén tàitài, hàng xóm người Đài Loan)",
      "馬安同 (Mǎ Āntóng, bạn học)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Liên từ 要不然 (nếu không thì)",
      "Giới từ chỉ mục đích 為了… (để / vì mục đích…)",
      "Cấu trúc 把…丟進去 (vứt… vào trong)",
      "Từ vựng môi trường Đài Loan: 垃圾車、資源回收、垃圾分類、汽水罐、紙杯、保護環境",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "一個星期三的晚上九點，李東健提著一大袋垃圾，還有洗乾淨的汽水罐和紙杯，急急忙忙跑下樓準備倒垃圾。剛好遇到鄰居陳太太，陳太太笑著提醒他：「今天是星期三，台北星期三和星期天都不收垃圾喔！」東健這才恍然大悟。",
        pinyin:
          "Yí ge xīngqīsān de wǎnshàng jiǔ diǎn, Lǐ Dōngjiàn tízhe yí dà dài lèsè, hái yǒu xǐ gānjìng de qìshuǐguàn hé zhǐbēi, jíjímángmáng pǎo xiàlóu zhǔnbèi dào lèsè. Gānghǎo yùdào línjū Chén tàitài, Chén tàitài xiàozhe tíxǐng tā: \"Jīntiān shì xīngqīsān, Táiběi xīngqīsān hé xīngqītiān dōu bù shōu lèsè o!\" Dōngjiàn zhè cái huǎngrán dàwù.",
        vietnamese:
          "Chín giờ tối một ngày thứ tư, Lý Đông Kiện xách một túi rác lớn cùng lon nước ngọt và cốc giấy đã rửa sạch, vội vàng chạy xuống lầu định đi đổ rác. Đúng lúc gặp bà Trần hàng xóm, bà Trần cười nhắc cậu: \"Hôm nay là thứ tư, ở Đài Bắc thứ tư và chủ nhật đều không thu rác đâu nhé!\" Lúc này Đông Kiện mới vỡ lẽ.",
      },
      {
        id: "p2",
        hanzi: "陳太太告訴東健，平常一聽到垃圾車的音樂，大家就得趕快下樓，要不然錯過了就得追垃圾車。不過她覺得每天晚上鄰居們站在巷口，一邊等垃圾車一邊聊天，其實滿有趣的，久了彼此都熟了起來。",
        pinyin:
          "Chén tàitài gàosù Dōngjiàn, píngcháng yì tīngdào lèsèchē de yīnyuè, dàjiā jiù děi gǎnkuài xiàlóu, yàobùrán cuòguò le jiù děi zhuī lèsèchē. Búguò tā juéde měitiān wǎnshàng línjūmen zhàn zài xiàngkǒu, yìbiān děng lèsèchē yìbiān liáotiān, qíshí mǎn yǒuqù de, jiǔ le bǐcǐ dōu shóu le qǐlái.",
        vietnamese:
          "Bà Trần kể với Đông Kiện rằng bình thường hễ nghe thấy tiếng nhạc xe rác, mọi người phải nhanh chóng xuống lầu, nếu không bỏ lỡ thì phải chạy đuổi theo xe rác. Nhưng bà thấy mỗi tối hàng xóm đứng ở đầu ngõ vừa đợi xe rác vừa trò chuyện thật ra khá thú vị, lâu dần ai nấy đều trở nên thân thiết.",
      },
      {
        id: "p3",
        hanzi: "馬安同也有過類似的經驗。他剛來台灣的第二天晚上，就聽見街上傳來熟悉又響亮的古典音樂，還以為附近在開音樂會，走出門一看才發現原來是垃圾車來了，讓他覺得十分新鮮。",
        pinyin:
          "Mǎ Āntóng yě yǒuguo lèisì de jīngyàn. Tā gāng lái Táiwān de dì-èr tiān wǎnshàng, jiù tīngjiàn jiē shàng chuánlái shúxī yòu xiǎngliàng de gǔdiǎn yīnyuè, hái yǐwéi fùjìn zài kāi yīnyuèhuì, zǒuchū mén yí kàn cái fāxiàn yuánlái shì lèsèchē lái le, ràng tā juéde shífēn xīnxiān.",
        vietnamese:
          "Mã An Đồng cũng từng có trải nghiệm tương tự. Tối ngày thứ hai sau khi mới sang Đài Loan, cậu nghe thấy ngoài phố vang lên điệu nhạc cổ điển quen thuộc và vang dội, còn tưởng gần đó đang mở hòa nhạc, bước ra cửa nhìn mới phát hiện hóa ra là xe rác tới, khiến cậu thấy vô cùng mới lạ.",
      },
      {
        id: "p4",
        hanzi: "為了保護環境，台灣規定在固定時間和地點倒垃圾，而且大家都要做好垃圾分類和資源回收。一般垃圾放進垃圾車，紙類、瓶子和塑膠杯則交給後面的資源回收車。正因為全民一起努力，台北才能成為一座乾乾淨淨的城市。",
        pinyin:
          "Wèile bǎohù huánjìng, Táiwān guīdìng zài gùdìng shíjiān hé dìdiǎn dào lèsè, érqiě dàjiā dōu yào zuòhǎo lèsè fēnlèi hé zīyuán huíshōu. Yìbān lèsè fàngjìn lèsèchē, zhǐlèi, píngzi hé sùjiāobēi zé jiāogěi hòumiàn de zīyuán huíshōuchē. Zhèng yīnwèi quánmín yìqǐ nǔlì, Táiběi cái néng chéngwéi yí zuò gāngānjìngjìng de chéngshì.",
        vietnamese:
          "Để bảo vệ môi trường, Đài Loan quy định đổ rác đúng thời gian và địa điểm cố định, đồng thời mọi người đều phải làm tốt việc phân loại rác và tái chế tài nguyên. Rác thường bỏ vào xe rác, còn giấy, chai lọ và cốc nhựa thì giao cho xe thu gom tái chế đi phía sau. Chính nhờ toàn dân cùng nỗ lực, Đài Bắc mới có thể trở thành một thành phố sạch sẽ tinh tươm.",
      },
    ],
    newWords: [
      {
        word: "資源回收",
        pinyin: "zīyuán huíshōu",
        partOfSpeech: "Danh từ",
        meaning: "tái chế tài nguyên, thu gom phế liệu tái chế",
        example: "紙類、瓶子和汽水罐都要做資源回收。(Giấy, chai lọ và lon nước ngọt đều phải tái chế.)",
      },
      {
        word: "垃圾分類",
        pinyin: "lèsè fēnlèi",
        partOfSpeech: "Danh từ / Động từ",
        meaning: "phân loại rác",
        example: "為了保護環境，我們應該做好垃圾分類。(Để bảo vệ môi trường, chúng ta nên phân loại rác cho tốt.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 要不然 (nếu không thì)",
      detail: "Đặt giữa hai vế câu để nêu hậu quả nếu không thực hiện hành động ở vế trước. Ở Đài Loan phát âm 垃圾 là lèsè.",
      correctExample: "聽到音樂就要趕快下樓，要不然得追垃圾車。",
      wrongExample: "要不然聽到音樂，就趕快下樓。",
    },
    trueFalse: [
      { id: "tf-1", statement: "台北星期三和星期天都不收垃圾。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 台北星期三和星期天都不收垃圾喔！" },
      { id: "tf-2", statement: "東健星期三晚上九點提著垃圾下樓，順利把垃圾倒掉了。", answer: false, points: 3, explanation: "Sai. Hôm đó là thứ tư, không thu rác nên bà Trần nhắc cậu." },
      { id: "tf-3", statement: "陳太太覺得鄰居一邊等垃圾車一邊聊天滿有趣的。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 一邊等垃圾車一邊聊天，其實滿有趣的。" },
      { id: "tf-4", statement: "安同剛來台灣第二天，以為垃圾車的音樂是音樂會。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 還以為附近在開音樂會，走出門一看才發現原來是垃圾車來了。" },
      { id: "tf-5", statement: "紙類、瓶子和塑膠杯可以直接丟進一般垃圾車。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 紙類、瓶子和塑膠杯則交給後面的資源回收車。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "東健跑下樓時，手裡除了一般垃圾還拿了什麼？", options: [{ key: "A", label: "舊衣服和書本" }, { key: "B", label: "汽水罐和紙杯" }, { key: "C", label: "水果和飲料" }], answer: "B", points: 5 },
      { id: "mc-2", question: "一聽到垃圾車的音樂要趕快下樓，要不然會怎麼樣？", options: [{ key: "A", label: "會被鄰居罵" }, { key: "B", label: "就得追垃圾車" }, { key: "C", label: "音樂會停下來" }], answer: "B", points: 5 },
      { id: "mc-3", question: "安同什麼時候第一次聽到台灣垃圾車的音樂？", options: [{ key: "A", label: "剛來台灣的第二天晚上" }, { key: "B", label: "搬到師大附近以後" }, { key: "C", label: "回國前一天" }], answer: "A", points: 5 },
      { id: "mc-4", question: "台灣規定固定時間倒垃圾和資源回收是為了什麼？", options: [{ key: "A", label: "讓鄰居練習唱歌" }, { key: "B", label: "保護環境、讓城市乾乾淨淨" }, { key: "C", label: "節省買袋子的錢" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "為什麼陳太太說東健星期三晚上不用下樓倒垃圾？", points: 5, sampleAnswer: "因為台北星期三和星期天都不收垃圾。", rubric: "星期三 (2đ) + 星期天 (1.5đ) + 不收垃圾 (1.5đ)." },
      { id: "oe-2", question: "在台北倒垃圾的時候，怎麼做垃圾分類？", points: 5, sampleAnswer: "一般垃圾放進垃圾車，紙類、瓶子和塑膠杯交給資源回收車。", rubric: "一般垃圾放垃圾車 (2.5đ) + 紙類/瓶子/塑膠杯交給資源回收車 (2.5đ)." },
      { id: "oe-3", question: "你住的地方怎麼倒垃圾？你覺得垃圾分類重要嗎？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我住的地方每天傍晚有人來收垃圾。我覺得垃圾分類非常重要，為了保護環境，每個人都應該做資源回收。", rubric: "Đúng ngữ pháp (3đ) + dùng từ vựng bài học (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 要不然 và 為了…",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 要不然 nối hai vế: phải xuống lầu ngay / phải chạy đuổi theo xe rác.",
        prefix: "你得趕快下樓，",
        fullPatterns: ["要不然就得追垃圾車", "要不然就得追垃圾车", "要不然得追垃圾車", "要不然得追垃圾车", "要不然就要追垃圾車", "要不然就要追垃圾车"],
        partialPatterns: ["要不然", "追垃圾車", "追垃圾车"],
        modelAnswer: "你得趕快下樓，要不然就得追垃圾車。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 要不然 + (就)得/要追垃圾車 được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 為了… viết: để bảo vệ môi trường, chúng ta phải làm tốt việc phân loại rác.",
        prefix: "為了保護環境，",
        fullPatterns: ["我們要做好垃圾分類", "我们要做好垃圾分类", "大家都要做好垃圾分類", "大家都要做好垃圾分类", "我們應該做垃圾分類", "我们应该做垃圾分类"],
        partialPatterns: ["垃圾分類", "垃圾分类"],
        modelAnswer: "為了保護環境，我們要做好垃圾分類。",
        points: 5,
        partialPoints: 3,
        note: "Vế sau có chủ ngữ + 要/應該 + 做(好)垃圾分類 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Ở Đài Bắc thứ tư và chủ nhật đều không thu rác.", modelAnswer: "台北星期三和星期天都不收垃圾。", pinyin: "Táiběi xīngqīsān hé xīngqītiān dōu bù shōu lèsè.", points: 7, criteria: "星期三和星期天 (3đ) · 都不收垃圾 (4đ)", checks: [{ label: "星期三和星期天", points: 3, patterns: ["星期三", "星期天", "星期日"] }, { label: "不收垃圾", points: 4, patterns: ["不收垃圾"] }] },
      { id: "tr-2", index: 2, vietnamese: "Hễ nghe thấy nhạc xe rác là phải xuống ngay, nếu không sẽ phải đuổi theo xe rác.", modelAnswer: "一聽到垃圾車的音樂就得馬上下樓，要不然得追垃圾車。", pinyin: "Yì tīngdào lèsèchē de yīnyuè jiù děi mǎshàng xiàlóu, yàobùrán děi zhuī lèsèchē.", points: 7, criteria: "一…就… (2đ) · 要不然 (2.5đ) · 追垃圾車 (2.5đ)", checks: [{ label: "垃圾車的音樂", points: 2, patterns: ["垃圾車", "垃圾车"] }, { label: "要不然", points: 2.5, patterns: ["要不然", "不然"] }, { label: "追垃圾車", points: 2.5, patterns: ["追垃圾車", "追垃圾车"] }] },
      { id: "tr-3", index: 3, vietnamese: "Hàng xóm vừa đợi xe rác vừa trò chuyện, thật ra khá thú vị.", modelAnswer: "鄰居一邊等垃圾車一邊聊天，其實滿有趣的。", pinyin: "Línjū yìbiān děng lèsèchē yìbiān liáotiān, qíshí mǎn yǒuqù de.", points: 7, criteria: "一邊…一邊… (3đ) · 其實滿有趣的 (4đ)", checks: [{ label: "一邊…一邊…", points: 3, patterns: ["一邊", "一边"] }, { label: "滿有趣的", points: 4, patterns: ["有趣"] }] },
      { id: "tr-4", index: 4, vietnamese: "Để bảo vệ môi trường, mọi người đều phải làm tốt phân loại rác và tái chế.", modelAnswer: "為了保護環境，大家都要做好垃圾分類和資源回收。", pinyin: "Wèile bǎohù huánjìng, dàjiā dōu yào zuòhǎo lèsè fēnlèi hé zīyuán huíshōu.", points: 7, criteria: "為了保護環境 (3đ) · 垃圾分類和資源回收 (4đ)", checks: [{ label: "為了保護環境", points: 3, patterns: ["為了保護環境", "为了保护环境"] }, { label: "垃圾分類/資源回收", points: 4, patterns: ["垃圾分類", "垃圾分类", "資源回收", "资源回收"] }] },
      { id: "tr-5", index: 5, vietnamese: "Hãy vứt rác thường vào trong xe rác.", modelAnswer: "請把一般垃圾丟進垃圾車裡。", pinyin: "Qǐng bǎ yìbān lèsè diū jìn lèsèchē lǐ.", points: 6, criteria: "把一般垃圾 (3đ) · 丟進垃圾車裡 (3đ)", checks: [{ label: "把…垃圾", points: 3, patterns: ["把", "垃圾"] }, { label: "丟進/放進", points: 3, patterns: ["丟進", "丢进", "放進", "放进"] }] },
      { id: "tr-6", index: 6, vietnamese: "Đài Bắc là một thành phố sạch sẽ tinh tươm.", modelAnswer: "台北是一座乾乾淨淨的城市。", pinyin: "Táiběi shì yí zuò gāngānjìngjìng de chéngshì.", points: 6, criteria: "乾乾淨淨 (3đ) · 城市 (3đ)", checks: [{ label: "乾乾淨淨", points: 3, patterns: ["乾乾淨淨", "干干净净", "乾淨", "干净"] }, { label: "城市", points: 3, patterns: ["城市"] }] },
    ],
    acceptedAlternatives: [
      "(1) Có thể dùng 星期日 thay cho 星期天.",
      "(2) Có thể dùng 不然 thay cho 要不然.",
    ],
    commonMistakes: [
      { wrong: "為了保護環境，應該做垃圾分類（thiếu chủ ngữ vế sau）", explanation: "Vế sau cụm 為了… nên có chủ ngữ rõ ràng (大家/我們).", correct: "為了保護環境，我們應該做好垃圾分類。" },
      { wrong: "台北很乾乾淨淨的城市", explanation: "Tính từ láy AABB (乾乾淨淨) đã mang mức độ mạnh, không thêm 很 trước nó.", correct: "台北是一座乾乾淨淨的城市。" },
    ],
    aiPromptNote: "Kiểm tra cách dùng 要不然, 為了…, tính từ láy 乾乾淨淨 và từ vựng môi trường.",
    footerNote: "A2 Bài 7 · Chủ đề văn hóa xe rác phát nhạc, phân loại rác và tái chế ở Đài Bắc.",
  },

  // ======================== A2 BÀI 8 ========================
  {
    id: "a2-bai-8",
    label: "Bài 8",
    level: "A2",
    courseTitle: "Lesson 8 · 第八課 (A2)",
    title: "第八課：學太極拳的好處",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "馬安同 (Mǎ Āntóng, học viên Thái Cực Quyền)",
      "李東健 (Lǐ Dōngjiàn, bạn học)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Bổ ngữ khả năng khẳng định & phủ định: V得/不 + 懂/完/起來/了 (聽得懂、跑不完、起不來、走不了路)",
      "Bổ ngữ trình độ: 累得起不來、痛得走不了路",
      "Phủ định tuyệt đối: 一點都沒影響",
      "Từ vựng thể thao và học tập: 太極拳、師父、天分、一千公尺、體力、成績",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "今天傍晚，李東健在校門口遇見推著腳踏車走出來的馬安同。東健聽說安同最近在公園學太極拳，非常好奇，便問他學了多久。安同開心地說，他已經練了三個多月了，師父還誇他很有天分。",
        pinyin:
          "Jīntiān bàngwǎn, Lǐ Dōngjiàn zài xiàoménkǒu yùjiàn tuīzhe jiǎotàchē zǒu chūlái de Mǎ Āntóng. Dōngjiàn tīngshuō Āntóng zuìjìn zài gōngyuán xué Tàijíquán, fēicháng hàoqí, biàn wèn tā xué le duōjiǔ. Āntóng kāixīn de shuō, tā yǐjīng liàn le sān ge duō yuè le, shīfu hái kuā tā hěn yǒu tiānfèn.",
        vietnamese:
          "Chiều tối nay, Lý Đông Kiện gặp Mã An Đồng đang dắt xe đạp đi ra ở cổng trường. Đông Kiện nghe nói gần đây An Đồng học Thái Cực Quyền ở công viên nên rất tò mò, liền hỏi cậu đã học bao lâu rồi. An Đồng vui vẻ nói rằng cậu đã tập hơn ba tháng rồi, sư phụ còn khen cậu rất có năng khiếu.",
      },
      {
        id: "p2",
        hanzi: "不過安同坦白說，剛開始學的時候真的很辛苦。那時候他的中文程度還不夠好，師父講的動作重點常常聽不懂。而且每次練拳以前都要一大早起床，先跑一千公尺暖身，他常常累得起不來，腿痛得走不了路，好幾次幾乎跑不完。",
        pinyin:
          "Búguò Āntóng tǎnbái shuō, gāng kāishǐ xué de shíhou zhēn de hěn xīnkǔ. Nà shíhou tā de Zhōngwén chéngdù hái búgòu hǎo, shīfu jiǎng de dòngzuò zhòngdiǎn chángcháng tīngbudǒng. Érqiě měi cì liànquán yǐqián dōu yào yídàzǎo qǐchuáng, xiān pǎo yìqiān gōngchǐ nuǎnshēn, tā chángcháng lèi de qǐbulái, tuǐ tòng de zǒubuliǎo lù, hǎojǐ cì jīhū pǎobuwán.",
        vietnamese:
          "Nhưng An Đồng thẳng thắn nói rằng lúc mới bắt đầu học thật sự rất vất vả. Hồi đó trình độ tiếng Trung của cậu chưa đủ tốt, những điểm trọng yếu của động tác mà sư phụ giảng cậu thường nghe không hiểu. Hơn nữa mỗi lần trước khi tập quyền đều phải dậy từ sáng sớm, chạy một nghìn mét khởi động trước, cậu thường mệt đến mức không dậy nổi, chân đau đến không đi nổi, mấy lần suýt chạy không hết.",
      },
      {
        id: "p3",
        hanzi: "堅持了幾個月以後，現在師父說的話安同幾乎都聽得懂了，身體也起了很大的變化。以前他下午上課老是想睡覺，現在體力比以前好得多，整天都很有精神。東健擔心練拳會花太多時間，影響中文課的功課。",
        pinyin:
          "Jiānchí le jǐ ge yuè yǐhòu, xiànzài shīfu shuō de huà Āntóng jīhū dōu tīngdedǒng le, shēntǐ yě qǐ le hěn dà de biànhuà. Yǐqián tā xiàwǔ shàngkè lǎoshì xiǎng shuìjiào, xiànzài tǐlì bǐ yǐqián hǎo de duō, zhěngtiān dōu hěn yǒu jīngshén. Dōngjiàn dānxīn liànquán huì huā tài duō shíjiān, yǐngxiǎng Zhōngwén kè de gōngkè.",
        vietnamese:
          "Sau khi kiên trì được vài tháng, bây giờ lời sư phụ nói An Đồng hầu như đều nghe hiểu hết, cơ thể cũng thay đổi rõ rệt. Trước đây buổi chiều lên lớp cậu cứ hay buồn ngủ, bây giờ thể lực tốt hơn trước nhiều, cả ngày đều tràn đầy tinh thần. Đông Kiện lo việc tập quyền sẽ tốn quá nhiều thời gian, ảnh hưởng đến bài vở lớp tiếng Trung.",
      },
      {
        id: "p4",
        hanzi: "安同笑著說，他每天一下課就先把作業寫完，再去練習太極拳，所以中文成績一點都沒影響，反而因為精神變好，讀書更有效率。東健看到學太極拳有這麼多好處，當場決定下個星期也要跟安同一起去學。",
        pinyin:
          "Āntóng xiàozhe shuō, tā měitiān yí xiàkè jiù xiān bǎ zuòyè xiěwán, zài qù liànxí Tàijíquán, suǒyǐ Zhōngwén chéngjī yìdiǎn dōu méi yǐngxiǎng, fǎn'ér yīnwèi jīngshén biànhǎo, dúshū gèng yǒu xiàolǜ. Dōngjiàn kàndào xué Tàijíquán yǒu zhème duō hǎochù, dāngchǎng juédìng xià ge xīngqī yě yào gēn Āntóng yìqǐ qù xué.",
        vietnamese:
          "An Đồng cười nói rằng mỗi ngày vừa tan học cậu đều làm xong bài tập trước rồi mới đi tập Thái Cực Quyền, vì vậy thành tích tiếng Trung chẳng bị ảnh hưởng chút nào, trái lại nhờ tinh thần tốt hơn nên học bài càng hiệu quả. Thấy học Thái Cực Quyền có nhiều lợi ích như vậy, Đông Kiện quyết định ngay tại chỗ tuần sau cũng sẽ đi học cùng An Đồng.",
      },
    ],
    newWords: [
      {
        word: "天分",
        pinyin: "tiānfèn",
        partOfSpeech: "Danh từ",
        meaning: "năng khiếu, thiên tư",
        example: "師父誇安同學太極拳很有天分。(Sư phụ khen An Đồng rất có năng khiếu học Thái Cực Quyền.)",
      },
      {
        word: "體力",
        pinyin: "tǐlì",
        partOfSpeech: "Danh từ",
        meaning: "thể lực, sức bền",
        example: "常常運動可以讓體力變得更好。(Thường xuyên vận động có thể giúp thể lực tốt hơn.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý bổ ngữ khả năng V + 得/不 + kết quả",
      detail: "Chèn 得 (có thể) hoặc 不 (không thể) giữa động từ và bổ ngữ kết quả/xu hướng: 聽得懂 / 聽不懂 (nghe hiểu / không hiểu), 跑得完 / 跑不完 (chạy hết / không hết), 走得了 / 走不了 (đi nổi / không nổi).",
      correctExample: "剛開始師父的話我聽不懂，現在都聽得懂了。",
      wrongExample: "剛開始師父的話我不聽懂，現在都能聽懂了。",
    },
    trueFalse: [
      { id: "tf-1", statement: "安同已經學太極拳三個多月了。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 他已經練了三個多月了，師父還誇他很有天分。" },
      { id: "tf-2", statement: "安同剛開始學太極拳的時候覺得非常輕鬆。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 剛開始學的時候真的很辛苦，常聽不懂、累得起不來、腿痛得走不了路。" },
      { id: "tf-3", statement: "練拳以前要先跑一千公尺暖身。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 每次練拳以前都要一大早起床，先跑一千公尺暖身。" },
      { id: "tf-4", statement: "學太極拳以後，安同的中文成績退步了很多。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 中文成績一點都沒影響，反而讀書更有效率。" },
      { id: "tf-5", statement: "東健聽完以後，也決定去學太極拳。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 東健決定下個星期也要跟安同一起去學。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "東健在哪裡遇見推著腳踏車的安同？", options: [{ key: "A", label: "公園裡" }, { key: "B", label: "校門口" }, { key: "C", label: "捷運站" }], answer: "B", points: 5 },
      { id: "mc-2", question: "安同剛開始練拳時，為什麼常常聽不懂師父的話？", options: [{ key: "A", label: "因為師父聲音太小" }, { key: "B", label: "因為那時候他的中文程度還不夠好" }, { key: "C", label: "因為公園裡太吵" }], answer: "B", points: 5 },
      { id: "mc-3", question: "安同怎麼安排寫作業和練太極拳的時間？", options: [{ key: "A", label: "一下課就先把作業寫完，再去練拳" }, { key: "B", label: "週末才寫作業" }, { key: "C", label: "上課的時候順便寫作業" }], answer: "A", points: 5 },
      { id: "mc-4", question: "學太極拳帶給安同什麼好處？", options: [{ key: "A", label: "體力變好、整天有精神、讀書更有效率" }, { key: "B", label: "不用再早起" }, { key: "C", label: "可以少上中文課" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "安同剛開始學太極拳時遇到了哪些困難？", points: 5, sampleAnswer: "他常常聽不懂師父的話，要一大早起床跑一千公尺，常常累得起不來，腿痛得走不了路。", rubric: "聽不懂師父的話 (1.5đ) + 早起跑一千公尺 (1.5đ) + 累得起不來/腿痛走不了路 (2đ)." },
      { id: "oe-2", question: "為什麼練太極拳沒有影響安同的中文成績？", points: 5, sampleAnswer: "因為他每天一下課就先把作業寫完再去練拳，而且精神變好，讀書更有效率。", rubric: "先寫完作業再練拳 (2.5đ) + 精神好、讀書有效率 (2.5đ)." },
      { id: "oe-3", question: "你平常做什麼運動來保持體力？剛開始練的時候辛苦嗎？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我平常喜歡慢跑。剛開始跑的時候累得跑不完一公里，可是現在體力變好了，每天都很有精神。", rubric: "Đúng ngữ pháp (3đ) + dùng bổ ngữ khả năng (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với bổ ngữ khả năng (V得/不…)",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 聽不懂 và 聽得懂 viết: lúc mới học nghe không hiểu lời sư phụ, bây giờ đều nghe hiểu rồi.",
        prefix: "剛開始師父的話我",
        fullPatterns: ["聽不懂，現在都聽得懂了", "听不懂，现在都听得懂了", "聽不懂，現在聽得懂了", "听不懂，现在听得懂了"],
        partialPatterns: ["聽不懂", "听不懂", "聽得懂", "听得懂"],
        modelAnswer: "剛開始師父的話我聽不懂，現在都聽得懂了。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đủ cặp 聽不懂 và 聽得懂 được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng bổ ngữ khả năng phủ định viết: chân đau đến mức không đi nổi nữa.",
        prefix: "我的腿痛得",
        fullPatterns: ["走不了路了", "走不了路", "走不動了", "走不动了"],
        partialPatterns: ["走不了", "走不動", "走不动"],
        modelAnswer: "我的腿痛得走不了路了。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 走不了路 hoặc 走不動 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "An Đồng đã tập Thái Cực Quyền hơn ba tháng rồi, sư phụ khen cậu ấy có năng khiếu.", modelAnswer: "安同已經練了三個多月太極拳，師父誇他很有天分。", pinyin: "Āntóng yǐjīng liàn le sān ge duō yuè Tàijíquán, shīfu kuā tā hěn yǒu tiānfèn.", points: 7, criteria: "三個多月太極拳 (3.5đ) · 師父誇他很有天分 (3.5đ)", checks: [{ label: "三個多月太極拳", points: 3.5, patterns: ["太極拳", "太极拳"] }, { label: "天分", points: 3.5, patterns: ["天分", "天份"] }] },
      { id: "tr-2", index: 2, vietnamese: "Lúc mới bắt đầu học, lời sư phụ nói cậu ấy thường nghe không hiểu.", modelAnswer: "剛開始學的時候，師父說的話他常常聽不懂。", pinyin: "Gāng kāishǐ xué de shíhou, shīfu shuō de huà tā chángcháng tīngbudǒng.", points: 7, criteria: "剛開始學的時候 (3đ) · 聽不懂 (4đ)", checks: [{ label: "剛開始", points: 3, patterns: ["剛開始", "刚开始"] }, { label: "聽不懂", points: 4, patterns: ["聽不懂", "听不懂"] }] },
      { id: "tr-3", index: 3, vietnamese: "Chạy một nghìn mét xong, cậu ấy mệt đến mức không dậy nổi.", modelAnswer: "跑完一千公尺以後，他累得起不來。", pinyin: "Pǎowán yìqiān gōngchǐ yǐhòu, tā lèi de qǐbulái.", points: 7, criteria: "一千公尺 (3đ) · 累得起不來 (4đ)", checks: [{ label: "一千公尺", points: 3, patterns: ["一千公尺", "1000公尺", "一千米"] }, { label: "累得起不來", points: 4, patterns: ["累得起不來", "累得起不来"] }] },
      { id: "tr-4", index: 4, vietnamese: "Bây giờ thể lực của cậu ấy tốt hơn trước nhiều, cả ngày đều rất có tinh thần.", modelAnswer: "現在他的體力比以前好得多，整天都很有精神。", pinyin: "Xiànzài tā de tǐlì bǐ yǐqián hǎo de duō, zhěngtiān dōu hěn yǒu jīngshén.", points: 7, criteria: "體力比以前好得多 (3.5đ) · 整天都很有精神 (3.5đ)", checks: [{ label: "體力比以前好", points: 3.5, patterns: ["體力", "体力"] }, { label: "很有精神", points: 3.5, patterns: ["有精神"] }] },
      { id: "tr-5", index: 5, vietnamese: "Cậu ấy vừa tan học là làm xong bài tập trước rồi mới đi tập quyền.", modelAnswer: "他一下課就先把作業寫完，再去練拳。", pinyin: "Tā yí xiàkè jiù xiān bǎ zuòyè xiěwán, zài qù liànquán.", points: 6, criteria: "一下課就 (2đ) · 先把作業寫完 (2đ) · 再去練拳 (2đ)", checks: [{ label: "一下課就", points: 2, patterns: ["一下課就", "一下课就"] }, { label: "寫完作業", points: 2, patterns: ["寫完", "写完"] }, { label: "再去練拳", points: 2, patterns: ["練拳", "练拳", "太極拳", "太极拳"] }] },
      { id: "tr-6", index: 6, vietnamese: "Thành tích tiếng Trung chẳng bị ảnh hưởng chút nào.", modelAnswer: "中文成績一點都沒影響。", pinyin: "Zhōngwén chéngjī yìdiǎn dōu méi yǐngxiǎng.", points: 6, criteria: "中文成績 (2đ) · 一點都沒影響 (4đ)", checks: [{ label: "中文成績", points: 2, patterns: ["成績", "成绩"] }, { label: "一點都沒影響", points: 4, patterns: ["一點都沒影響", "一点都没影响", "一點也沒影響", "一点也没影响"] }] },
    ],
    acceptedAlternatives: [
      "(1) Có thể viết 天份 thay cho 天分.",
      "(3) Có thể dùng 一千米 thay cho 一千公尺.",
    ],
    commonMistakes: [
      { wrong: "他累得不起床", explanation: "Bổ ngữ khả năng phủ định của 起來 là 起不來 (chèn 不 vào giữa).", correct: "他累得起不來。" },
      { wrong: "他的腿痛得不能走路了（tự nhiên hơn khi dùng 走不了路）", explanation: "Khẩu ngữ A2 ưu tiên bổ ngữ khả năng 走不了路.", correct: "他的腿痛得走不了路了。" },
    ],
    aiPromptNote: "Chấm chính xác bổ ngữ khả năng V得/不+C (聽不懂、起不來、走不了路) và 一點都沒影響.",
    footerNote: "A2 Bài 8 · Chủ đề học Thái Cực Quyền, rèn luyện thể lực và sắp xếp thời gian học tập.",
  },

  // ======================== A2 BÀI 9 ========================
  {
    id: "a2-bai-9",
    label: "Bài 9",
    level: "A2",
    courseTitle: "Lesson 9 · 第九課 (A2)",
    title: "第九課：去泰國玩與台灣南北大不同",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "高美玲 (Gāo Měilíng, vừa đi du lịch Thái Lan về)",
      "李東健 (Lǐ Dōngjiàn, vừa bận chuyển nhà)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Cấu trúc so sánh: 跟…比起來 (so với… thì…)",
      "Cấu trúc ví von: 就像…一樣 (cũng giống như… vậy)",
      "Tính từ láy AABB miêu tả hương vị: 酸酸辣辣",
      "Từ vựng du lịch & địa lý: 春假、泰國、潛水、教堂、公寓、傳統老房子、熱情",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "春假的時候，李東健忙著搬家，沒有出國玩；高美玲則趁著假期去了泰國一個星期。回台北以後，美玲興奮地跟東健分享旅途中的見聞。她說泰國的房子顏色很豐富，街上到處都能看見金光閃閃的廟，就像法國處處都是教堂一樣。",
        pinyin:
          "Chūnjià de shíhou, Lǐ Dōngjiàn mángzhe bānjiā, méiyǒu chūguó wán; Gāo Měilíng zé chènzhe jiàqī qù le Tàiguó yí ge xīngqī. Huí Táiběi yǐhòu, Měilíng xīngfèn de gēn Dōngjiàn fēnxiǎng lǚtú zhōng de jiànwén. Tā shuō Tàiguó de fángzi yánsè hěn fēngfù, jiē shàng dàochù dōu néng kànjiàn jīnguāng shǎnshǎn de miào, jiù xiàng Fǎguó chùchù dōu shì jiàotáng yíyàng.",
        vietnamese:
          "Vào kỳ nghỉ xuân, Lý Đông Kiện bận chuyển nhà nên không đi du lịch nước ngoài; còn Cao Mỹ Linh nhân kỳ nghỉ đã sang Thái Lan chơi một tuần. Sau khi về Đài Bắc, Mỹ Linh hào hứng chia sẻ với Đông Kiện những điều mắt thấy tai nghe trên đường đi. Cô kể nhà cửa ở Thái Lan màu sắc rất phong phú, ngoài phố đâu đâu cũng thấy chùa chiền lấp lánh ánh vàng, cũng giống như ở Pháp nơi đâu cũng có nhà thờ vậy.",
      },
      {
        id: "p2",
        hanzi: "這次去泰國，美玲最難忘的是在南部小島潛水。那裡的海水又藍又乾淨，潛進水裡就看得見各種顏色的熱帶魚在身邊游來游去。另外，泰國菜常加檸檬，吃起來酸酸辣辣的，非常開胃，美玲每餐都吃得津津有味。",
        pinyin:
          "Zhè cì qù Tàiguó, Měilíng zuì nánwàng de shì zài nánbù xiǎodǎo qiánshuǐ. Nàlǐ de hǎishuǐ yòu lán yòu gānjìng, qián jìn shuǐ lǐ jiù kàndejiàn gèzhǒng yánsè de rèdàiyú zài shēnbiān yóulái yóuqù. Lìngwài, Tàiguócài cháng jiā níngméng, chī qǐlái suānsuān làlà de, fēicháng kāiwèi, Měilíng měi cān dōu chī de jīnjīn yǒuwèi.",
        vietnamese:
          "Chuyến đi Thái Lan lần này, điều Mỹ Linh nhớ nhất là lặn biển ở một hòn đảo nhỏ phía nam. Nước biển ở đó vừa xanh vừa sạch, lặn xuống nước là nhìn thấy đủ loại cá nhiệt đới đủ màu sắc bơi lội xung quanh. Ngoài ra, món Thái thường cho chanh, ăn vào chua chua cay cay rất kích thích vị giác, bữa nào Mỹ Linh cũng ăn ngon lành.",
      },
      {
        id: "p3",
        hanzi: "聊完泰國，他們又談起台灣南北的差別。美玲曾經去過台中和高雄，她發現跟台北比起來，中南部的建築風格很不一樣。台北到處是現代化的公寓和高樓大廈，馬路又寬車又多；中南部卻還保留了不少傳統老房子，在高雄也能看見許多寬敞的三層樓住宅。",
        pinyin:
          "Liáowán Tàiguó, tāmen yòu tánqǐ Táiwān nánběi de chābié. Měilíng céngjīng qùguo Táizhōng hé Gāoxióng, tā fāxiàn gēn Táiběi bǐqǐlái, zhōngnánbù de jiànzhú fēnggé hěn bù yíyàng. Táiběi dàochù shì xiàndàihuà de gōngyù hé gāolóu dàshà, mǎlù yòu kuān chē yòu duō; zhōngnánbù què hái bǎoliú le bùshǎo chuántǒng lǎo fángzi, zài Gāoxióng yě néng kànjiàn xǔduō kuānchǎng de sān céng lóu zhùzhái.",
        vietnamese:
          "Trò chuyện xong về Thái Lan, họ lại bàn về sự khác biệt giữa miền Bắc và miền Nam Đài Loan. Mỹ Linh từng đi Đài Trung và Cao Hùng, cô nhận thấy so với Đài Bắc, phong cách kiến trúc ở miền Trung và miền Nam rất khác. Đài Bắc đâu đâu cũng là chung cư hiện đại và tòa nhà cao tầng, đường rộng xe đông; còn miền Trung và miền Nam lại giữ được không ít nhà cổ truyền thống, ở Cao Hùng cũng thấy rất nhiều ngôi nhà ba tầng rộng rãi.",
      },
      {
        id: "p4",
        hanzi: "除了房子以外，氣候和人情味也有明顯不同。美玲覺得跟台北比起來，南部的天氣舒服多了，冬天一點也不冷，也不像台北那麼常下雨。而且南部的人都非常熱情，讓人一去就愛上那裡。",
        pinyin:
          "Chúle fángzi yǐwài, qìhòu hé rénqíngwèi yě yǒu míngxiǎn bùtóng. Měilíng juéde gēn Táiběi bǐqǐlái, nánbù de tiānqì shūfu duō le, dōngtiān yìdiǎn yě bù lěng, yě bú xiàng Táiběi nàme cháng xiàyǔ. Érqiě nánbù de rén dōu fēicháng rèqíng, ràng rén yí qù jiù àishàng nàlǐ.",
        vietnamese:
          "Ngoài nhà cửa ra, khí hậu và tình người cũng có sự khác biệt rõ rệt. Mỹ Linh thấy so với Đài Bắc, thời tiết miền Nam dễ chịu hơn nhiều, mùa đông chẳng lạnh chút nào, cũng không hay mưa như Đài Bắc. Hơn nữa người miền Nam đều rất nhiệt tình, khiến người ta vừa đặt chân tới là yêu thích ngay.",
      },
    ],
    newWords: [
      {
        word: "潛水",
        pinyin: "qiánshuǐ",
        partOfSpeech: "Động từ",
        meaning: "lặn biển",
        example: "那裡的海水很乾淨，非常適合潛水。(Nước biển ở đó rất sạch, vô cùng thích hợp để lặn biển.)",
      },
      {
        word: "熱情",
        pinyin: "rèqíng",
        partOfSpeech: "Tính từ",
        meaning: "nhiệt tình, nồng hậu",
        example: "台灣南部的人都非常熱情。(Người miền Nam Đài Loan đều rất nhiệt tình.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cấu trúc 跟 A 比起來，B…",
      detail: "Dùng để đặt hai đối tượng cạnh nhau và nêu nhận xét so sánh ở vế sau (So với A thì B…).",
      correctExample: "跟台北比起來，南部的冬天不冷，也不常下雨。",
      wrongExample: "比起來跟台北，南部的冬天不冷。",
    },
    trueFalse: [
      { id: "tf-1", statement: "春假的時候，東健跟美玲一起去泰國玩了一個星期。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 東健忙著搬家，沒有出國玩；只有美玲去了泰國。" },
      { id: "tf-2", statement: "美玲覺得泰國到處都是廟，就像法國到處都是教堂一樣。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 街上到處都能看見廟，就像法國處處都是教堂一樣。" },
      { id: "tf-3", statement: "泰國菜常加檸檬，吃起來酸酸辣辣的。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 泰國菜常加檸檬，吃起來酸酸辣辣的。" },
      { id: "tf-4", statement: "跟台北比起來，台灣南部冬天比較冷，而且常常下雨。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 南部冬天一點也不冷，也不像台北那麼常下雨。" },
      { id: "tf-5", statement: "在高雄可以看見許多三層樓的房子，而且南部人很熱情。", answer: true, points: 3, explanation: "Đúng. Đoạn 3 & 4: 在高雄也能看見許多三層樓住宅；南部的人都非常熱情。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "美玲這次去泰國最難忘的活動是什麼？", options: [{ key: "A", label: "逛夜市買衣服" }, { key: "B", label: "在南部小島潛水" }, { key: "C", label: "爬山喝茶" }], answer: "B", points: 5 },
      { id: "mc-2", question: "美玲在泰國潛水時看見了什麼？", options: [{ key: "A", label: "各種顏色的魚" }, { key: "B", label: "古老的教堂" }, { key: "C", label: "很多大船" }], answer: "A", points: 5 },
      { id: "mc-3", question: "關於台北的建築和街道，文章怎麼描述？", options: [{ key: "A", label: "都是三層樓老房子" }, { key: "B", label: "到處是現代化的公寓和大樓，馬路寬、車多" }, { key: "C", label: "沒有公車和汽車" }], answer: "B", points: 5 },
      { id: "mc-4", question: "文章沒有提到台灣南北哪一方面的差別？", options: [{ key: "A", label: "建築風格" }, { key: "B", label: "天氣與人情味" }, { key: "C", label: "大學學費" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "美玲對泰國的海水和泰國菜有什麼印象？", points: 5, sampleAnswer: "南部小島的海水又藍又乾淨，潛水看得見各種顏色的魚；泰國菜常加檸檬，吃起來酸酸辣辣的。", rubric: "海水又藍又乾淨/魚 (2.5đ) + 加檸檬/酸酸辣辣 (2.5đ)." },
      { id: "oe-2", question: "跟台北比起來，台灣中南部有哪些不同的地方？", points: 5, sampleAnswer: "中南部有比較多傳統老房子和三層樓住宅，冬天不冷、不常下雨，而且人非常熱情。", rubric: "建築不同 (2đ) + 天氣較好 (1.5đ) + 人熱情 (1.5đ)." },
      { id: "oe-3", question: "你最想去哪個國家或城市旅行？跟現在住的地方比起來有什麼不同？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我很想去高雄玩。跟我現在住的城市比起來，那裡靠海，冬天不冷，人也特別熱情。", rubric: "Đúng ngữ pháp (3đ) + dùng 跟…比起來 (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 跟…比起來 và 就像…一樣",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 跟…比起來 viết: so với Đài Bắc, thời tiết miền Nam thoải mái hơn nhiều.",
        prefix: "跟台北比起來，",
        fullPatterns: ["南部的天氣舒服多了", "南部的天气舒服多了", "南部的天氣比較舒服", "南部的天气比较舒服"],
        partialPatterns: ["南部的天氣", "南部的天气", "舒服"],
        modelAnswer: "跟台北比起來，南部的天氣舒服多了。",
        points: 5,
        partialPoints: 3,
        note: "Vế sau nêu 南部的天氣 + 舒服多了/比較舒服 được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 就像…一樣 viết: ở Thái Lan đâu đâu cũng có chùa, giống như ở Pháp đâu đâu cũng có nhà thờ vậy.",
        prefix: "泰國到處都是廟，",
        fullPatterns: ["就像法國到處都是教堂一樣", "就像法国到处都是教堂一样", "就像法國處處都是教堂一樣", "就像法国处处都是教堂一样"],
        partialPatterns: ["就像", "一樣", "一样"],
        modelAnswer: "泰國到處都是廟，就像法國到處都是教堂一樣。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đủ khung 就像 + 法國…教堂 + 一樣 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Kỳ nghỉ xuân, Đông Kiện bận chuyển nhà còn Mỹ Linh đi Thái Lan chơi một tuần.", modelAnswer: "春假的時候，東健忙著搬家，美玲去了泰國玩一個星期。", pinyin: "Chūnjià de shíhou, Dōngjiàn mángzhe bānjiā, Měilíng qù le Tàiguó wán yí ge xīngqī.", points: 7, criteria: "春假…忙著搬家 (3.5đ) · 去泰國玩一個星期 (3.5đ)", checks: [{ label: "春假/忙著搬家", points: 3.5, patterns: ["春假", "搬家"] }, { label: "泰國…一個星期", points: 3.5, patterns: ["泰國", "泰国"] }] },
      { id: "tr-2", index: 2, vietnamese: "Thái Lan đâu đâu cũng có chùa, giống như nước Pháp đâu đâu cũng có nhà thờ vậy.", modelAnswer: "泰國到處都是廟，就像法國到處都是教堂一樣。", pinyin: "Tàiguó dàochù dōu shì miào, jiù xiàng Fǎguó dàochù dōu shì jiàotáng yíyàng.", points: 7, criteria: "到處都是廟 (3đ) · 就像…教堂一樣 (4đ)", checks: [{ label: "到處都是廟", points: 3, patterns: ["廟", "庙"] }, { label: "就像…一樣", points: 4, patterns: ["就像", "教堂", "一樣", "一样"] }] },
      { id: "tr-3", index: 3, vietnamese: "Nước biển ở đó vừa xanh vừa sạch, lặn xuống có thể nhìn thấy đủ màu sắc cá.", modelAnswer: "那裡的海水又藍又乾淨，潛水看得見各種顏色的魚。", pinyin: "Nàlǐ de hǎishuǐ yòu lán yòu gānjìng, qiánshuǐ kàndejiàn gèzhǒng yánsè de yú.", points: 7, criteria: "又藍又乾淨 (3.5đ) · 潛水看得見各種顏色的魚 (3.5đ)", checks: [{ label: "又藍又乾淨", points: 3.5, patterns: ["又藍又乾淨", "又蓝又干净", "乾淨", "干净"] }, { label: "潛水/看得見", points: 3.5, patterns: ["潛水", "潜水", "看得見", "看得见"] }] },
      { id: "tr-4", index: 4, vietnamese: "Món Thái thường thêm chanh, ăn vào chua chua cay cay.", modelAnswer: "泰國菜常加檸檬，吃起來酸酸辣辣的。", pinyin: "Tàiguócài cháng jiā níngméng, chī qǐlái suānsuān làlà de.", points: 7, criteria: "加檸檬 (3đ) · 酸酸辣辣 (4đ)", checks: [{ label: "檸檬", points: 3, patterns: ["檸檬", "柠檬"] }, { label: "酸酸辣辣", points: 4, patterns: ["酸酸辣辣"] }] },
      { id: "tr-5", index: 5, vietnamese: "So với Đài Bắc, thời tiết miền Nam dễ chịu hơn nhiều.", modelAnswer: "跟台北比起來，南部的天氣舒服多了。", pinyin: "Gēn Táiběi bǐqǐlái, nánbù de tiānqì shūfu duō le.", points: 6, criteria: "跟台北比起來 (3đ) · 南部的天氣舒服多了 (3đ)", checks: [{ label: "跟…比起來", points: 3, patterns: ["比起來", "比起来"] }, { label: "天氣舒服", points: 3, patterns: ["舒服"] }] },
      { id: "tr-6", index: 6, vietnamese: "Mùa đông ở miền Nam không lạnh, cũng không hay mưa như Đài Bắc.", modelAnswer: "南部冬天不冷，也不像台北那麼常下雨。", pinyin: "Nánbù dōngtiān bù lěng, yě bú xiàng Táiběi nàme cháng xiàyǔ.", points: 6, criteria: "冬天不冷 (3đ) · 不像台北那麼常下雨 (3đ)", checks: [{ label: "冬天不冷", points: 3, patterns: ["冬天不冷", "不冷"] }, { label: "不常下雨", points: 3, patterns: ["下雨"] }] },
    ],
    acceptedAlternatives: [
      "(1) Có thể viết 一週 thay cho 一個星期.",
      "(5) Có thể viết 比較舒服 hoặc 好多了 thay cho 舒服多了.",
    ],
    commonMistakes: [
      { wrong: "泰國菜很酸酸辣辣", explanation: "Tính từ láy AABB (酸酸辣辣) không đi kèm 很 ở phía trước.", correct: "泰國菜吃起來酸酸辣辣的。" },
      { wrong: "跟台北比，起來南部比較熱", explanation: "比起來 là một cụm cố định, không tách dấu phẩy ở giữa.", correct: "跟台北比起來，南部比較暖和。" },
    ],
    aiPromptNote: "Kiểm tra cấu trúc 跟…比起來, 就像…一樣, tính từ láy 酸酸辣辣 và bổ ngữ khả năng 看得見.",
    footerNote: "A2 Bài 9 · Chủ đề du lịch Thái Lan và so sánh kiến trúc, khí hậu giữa Bắc – Nam Đài Loan.",
  },

  // ======================== A2 BÀI 10 ========================
  {
    id: "a2-bai-10",
    label: "Bài 10",
    level: "A2",
    courseTitle: "Lesson 10 · 第十課 (A2)",
    title: "第十課：到張老師家包餃子",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "張老師 (Zhāng lǎoshī, cô giáo tiếng Trung)",
      "陳月美 (Chén Yuèměi, sinh viên Việt Nam)",
      "李東健 (Lǐ Dōngjiàn, sinh viên Hàn Quốc)",
      "馬丁 (Mǎdīng) & 高美玲 (Gāo Měilíng)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Bổ ngữ khả năng chỉ sức chứa: V得下 / V不下 (坐得下、吃得下)",
      "Bổ ngữ kết quả: 包好、煮破了、放進去",
      "Câu chữ 把 chỉ thao tác nấu ăn: 把大白菜洗乾淨、把餃子包好",
      "Từ vựng ẩm thực: 包餃子、越南春捲、韓國泡菜、餡兒、酸辣湯",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "學期快結束了，張老師邀請班上的同學星期天到家裡一起包餃子聚餐。大家都很興奮，每個人都準備了拿手好菜或點心：陳月美帶來自己做的越南春捲，馬丁和高美玲買了新鮮水果和飲料，李東健則帶來一罐親手醃的韓國泡菜。",
        pinyin:
          "Xuéqī kuài jiéshù le, Zhāng lǎoshī yāoqǐng bān shàng de tóngxué xīngqītiān dào jiālǐ yìqǐ bāo jiǎozi jùcān. Dàjiā dōu hěn xīngfèn, měi ge rén dōu zhǔnbèi le náshǒu hǎocài huò diǎnxīn: Chén Yuèměi dàilái zìjǐ zuò de Yuènán chūnjuǎn, Mǎdīng hé Gāo Měilíng mǎi le xīnxiān shuǐguǒ hé yǐnliào, Lǐ Dōngjiàn zé dàilái yí guàn qīnshǒu yān de Hánguó pàocài.",
        vietnamese:
          "Học kỳ sắp kết thúc, cô Trương mời các bạn trong lớp chủ nhật đến nhà cùng gói sủi cảo liên hoan. Ai nấy đều hào hứng, mỗi người đều chuẩn bị món tủ hoặc đồ ăn nhẹ: Trần Nguyệt Mỹ mang đến nem cuốn Việt Nam tự làm, Mã Đinh và Cao Mỹ Linh mua hoa quả tươi cùng đồ uống, còn Lý Đông Kiện mang một hũ kim chi Hàn Quốc tự tay muối.",
      },
      {
        id: "p2",
        hanzi: "大家品嚐了東健的泡菜，都稱讚非常道地。東健笑著說，這是他跟媽媽學的做法：先把大白菜洗乾淨，加鹽拌一拌，再放進辣椒和其他調味料，最後裝進罐子裡放幾天，就可以吃了。",
        pinyin:
          "Dàjiā pǐncháng le Dōngjiàn de pàocài, dōu chēngzàn fēicháng dàodì. Dōngjiàn xiàozhe shuō, zhè shì tā gēn māma xué de zuòfǎ: xiān bǎ dàbáicài xǐ gānjìng, jiā yán bàn yí bàn, zài fàngjìn làjiāo hé qítā tiáowèiliào, zuìhòu zhuāngjìn guànzi lǐ fàng jǐ tiān, jiù kěyǐ chī le.",
        vietnamese:
          "Mọi người nếm thử kim chi của Đông Kiện đều khen vô cùng chuẩn vị. Đông Kiện cười kể rằng đây là cách làm cậu học từ mẹ: trước tiên rửa sạch cải thảo, cho muối vào trộn đều, tiếp theo cho ớt và các gia vị khác vào, cuối cùng đóng vào hũ để vài ngày là ăn được.",
      },
      {
        id: "p3",
        hanzi: "張老師家的飯廳很大，坐得下十個人，大家圍著大餐桌邊聊邊包餃子。馬丁有點不好意思地說，他以前自己包過一次餃子，可是皮沒捏緊，下鍋一煮就破了。老師耐心地教他，包的時候餡兒要放夠，形狀才不會扁扁的，而且邊緣要捏緊。",
        pinyin:
          "Zhāng lǎoshī jiā de fàntīng hěn dà, zuòdexià shí ge rén, dàjiā wéizhe dà cānzhuō biān liáo biān bāo jiǎozi. Mǎdīng yǒudiǎn bù hǎoyìsi de shuō, tā yǐqián zìjǐ bāoguo yí cì jiǎozi, kěshì pí méi niējǐn, xiàguō yì zhǔ jiù pò le. Lǎoshī nàixīn de jiāo tā, bāo de shíhou xiànr yào fànggòu, xíngzhuàng cái búhuì biǎnbiǎn de, érqiě biānyuán yào niējǐn.",
        vietnamese:
          "Phòng ăn nhà cô Trương rất rộng, ngồi vừa mười người, mọi người quây quanh bàn ăn lớn vừa trò chuyện vừa gói sủi cảo. Mã Đinh hơi ngại ngùng kể trước đây cậu từng tự gói sủi cảo một lần, nhưng mép vỏ chưa bóp chặt nên thả vào nồi luộc là rách ngay. Cô giáo kiên nhẫn dạy cậu lúc gói phải cho đủ nhân thì hình dáng mới không bị xẹp lép, đồng thời phải miết chặt mép bánh.",
      },
      {
        id: "p4",
        hanzi: "不到一個小時，大家合力包了一百多個漂漂亮亮的餃子。張老師又煮了一大鍋熱騰騰的酸辣湯，把剛起鍋的餃子端上桌。馬丁聞到香味，笑著說自己今天胃口特別好，起碼吃得下二十個！這頓國際聚餐讓大家都捨不得離開。",
        pinyin:
          "Búdào yí ge xiǎoshí, dàjiā hélì bāo le yìbǎi duō ge piàopiàoliàngliàng de jiǎozi. Zhāng lǎoshī yòu zhǔ le yí dà guō rèténgténg de suānlàtāng, bǎ gāng qǐguō de jiǎozi duān shàng zhuō. Mǎdīng wéndào xiāngwèi, xiàozhe shuō zìjǐ jīntiān wèikǒu tèbié hǎo, qǐmǎ chīdexià èrshí ge! Zhè dùn guójì jùcān ràng dàjiā dōu shěbude líkāi.",
        vietnamese:
          "Chưa đầy một tiếng, mọi người chung sức gói được hơn một trăm chiếc sủi cảo đẹp mắt. Cô Trương còn nấu thêm một nồi lớn canh chua cay nóng hổi, bưng đĩa sủi cảo vừa vớt lên bàn. Mã Đinh ngửi thấy mùi thơm liền cười nói hôm nay cậu ăn rất ngon miệng, ít nhất cũng ăn hết được hai mươi cái! Bữa liên hoan đa quốc gia này khiến ai nấy đều chẳng muốn ra về.",
      },
    ],
    newWords: [
      {
        word: "餡兒",
        pinyin: "xiànr",
        partOfSpeech: "Danh từ",
        meaning: "nhân (bánh, sủi cảo)",
        example: "包餃子的時候餡兒要放夠，才不會扁扁的。(Khi gói sủi cảo phải cho đủ nhân mới không bị xẹp.)",
      },
      {
        word: "酸辣湯",
        pinyin: "suānlàtāng",
        partOfSpeech: "Danh từ",
        meaning: "canh chua cay (món phổ biến ở Đài Loan)",
        example: "吃餃子配一碗酸辣湯最對味。(Ăn sủi cảo kèm một bát canh chua cay là hợp vị nhất.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý bổ ngữ khả năng V得下 / V不下",
      detail: "Dùng để nói một không gian hoặc sức chứa có đủ chỗ hay không: 坐得下十個人 (ngồi vừa 10 người), 吃得下二十個 (ăn hết nổi 20 cái).",
      correctExample: "飯廳很大，坐得下十個人。",
      wrongExample: "飯廳很大，坐下得十個人。",
    },
    trueFalse: [
      { id: "tf-1", statement: "學期快結束了，張老師邀請同學到家裡包餃子。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 學期快結束了，張老師邀請班上的同學星期天到家裡一起包餃子。" },
      { id: "tf-2", statement: "月美帶了韓國泡菜，東健帶了越南春捲。", answer: false, points: 3, explanation: "Sai. Nguyệt Mỹ mang 越南春捲, Đông Kiện mang 韓國泡菜." },
      { id: "tf-3", statement: "張老師家的飯廳太小，坐不下十個人。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 張老師家的飯廳很大，坐得下十個人。" },
      { id: "tf-4", statement: "馬丁以前包餃子時，因為沒捏緊，一煮就破了。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 可是皮沒捏緊，下鍋一煮就破了。" },
      { id: "tf-5", statement: "大家包了一百多個餃子，老師還煮了酸辣湯。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 合力包了一百多個餃子。張老師又煮了一大鍋酸辣湯。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "馬丁和高美玲帶了什麼去張老師家？", options: [{ key: "A", label: "水果和飲料" }, { key: "B", label: "越南春捲" }, { key: "C", label: "大白菜和鹽" }], answer: "A", points: 5 },
      { id: "mc-2", question: "東健是跟誰學做韓國泡菜的？", options: [{ key: "A", label: "張老師" }, { key: "B", label: "他的媽媽" }, { key: "C", label: "馬丁" }], answer: "B", points: 5 },
      { id: "mc-3", question: "張老師提醒包餃子時為什麼餡兒要放夠？", options: [{ key: "A", label: "才不會太鹹" }, { key: "B", label: "形狀才不會扁扁的" }, { key: "C", label: "才不用放調味料" }], answer: "B", points: 5 },
      { id: "mc-4", question: "馬丁說他起碼吃得下幾個餃子？", options: [{ key: "A", label: "十個" }, { key: "B", label: "十五個" }, { key: "C", label: "二十個" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "東健是怎麼做韓國泡菜的？請簡短寫出步驟。", points: 5, sampleAnswer: "先把大白菜洗乾淨，加鹽拌一拌，再放進辣椒和調味料，最後裝進罐子裡放幾天。", rubric: "洗大白菜加鹽 (2đ) + 放辣椒調味料 (1.5đ) + 裝罐放幾天 (1.5đ)." },
      { id: "oe-2", question: "那天同學們各自帶了什麼食物去張老師家？", points: 5, sampleAnswer: "月美帶了越南春捲，東健帶了韓國泡菜，馬丁和美玲買了水果和飲料。", rubric: "越南春捲 (2đ) + 韓國泡菜 (1.5đ) + 水果和飲料 (1.5đ)." },
      { id: "oe-3", question: "你會做什麼拿手菜？請用「先…再…最後…」簡單介紹做法。", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我會做蛋炒飯。先把雞蛋炒熟，再把白飯放進去一起炒，最後加一點鹽和蔥花就可以吃了。", rubric: "Đúng ngữ pháp (3đ) + dùng 先…再…最後… (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với V得下 và 把 + O + V + kết quả",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 坐得下 viết: phòng ăn nhà cô Trương rất rộng, ngồi vừa mười người.",
        prefix: "張老師家的飯廳很大，",
        fullPatterns: ["坐得下十個人", "坐得下十个人", "坐得下10個人", "坐得下10个人"],
        partialPatterns: ["坐得下"],
        modelAnswer: "張老師家的飯廳很大，坐得下十個人。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 坐得下 + 十個人 được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng câu chữ 把 viết: trước tiên rửa sạch cải thảo.",
        prefix: "先",
        fullPatterns: ["把大白菜洗乾淨", "把大白菜洗干净", "把白菜洗乾淨", "把白菜洗干净"],
        partialPatterns: ["把", "洗乾淨", "洗干净"],
        modelAnswer: "先把大白菜洗乾淨。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 把 + (大)白菜 + 洗乾淨 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Học kỳ sắp kết thúc, cô Trương mời cả lớp đến nhà gói sủi cảo.", modelAnswer: "學期快結束了，張老師邀請全班到家裡包餃子。", pinyin: "Xuéqī kuài jiéshù le, Zhāng lǎoshī yāoqǐng quánbān dào jiālǐ bāo jiǎozi.", points: 7, criteria: "學期快結束了 (3đ) · 到家裡包餃子 (4đ)", checks: [{ label: "學期快結束", points: 3, patterns: ["學期快結束", "学期快结束"] }, { label: "包餃子", points: 4, patterns: ["包餃子", "包饺子"] }] },
      { id: "tr-2", index: 2, vietnamese: "Trước tiên rửa sạch cải thảo, thêm muối trộn đều.", modelAnswer: "先把大白菜洗乾淨，加鹽拌一拌。", pinyin: "Xiān bǎ dàbáicài xǐ gānjìng, jiā yán bàn yí bàn.", points: 7, criteria: "先把大白菜洗乾淨 (4đ) · 加鹽拌一拌 (3đ)", checks: [{ label: "把大白菜洗乾淨", points: 4, patterns: ["大白菜", "洗乾淨", "洗干净"] }, { label: "加鹽拌一拌", points: 3, patterns: ["加鹽", "加盐", "拌"] }] },
      { id: "tr-3", index: 3, vietnamese: "Phòng ăn nhà cô rất rộng, ngồi vừa mười người.", modelAnswer: "老師家的飯廳很大，坐得下十個人。", pinyin: "Lǎoshī jiā de fàntīng hěn dà, zuòdexià shí ge rén.", points: 7, criteria: "飯廳很大 (3đ) · 坐得下十個人 (4đ)", checks: [{ label: "飯廳很大", points: 3, patterns: ["飯廳", "饭厅"] }, { label: "坐得下十個人", points: 4, patterns: ["坐得下"] }] },
      { id: "tr-4", index: 4, vietnamese: "Lần trước tôi gói sủi cảo, vừa thả vào luộc là bị rách ngay.", modelAnswer: "上次我包餃子，一煮就破了。", pinyin: "Shàng cì wǒ bāo jiǎozi, yì zhǔ jiù pò le.", points: 7, criteria: "上次我包餃子 (3đ) · 一煮就破了 (4đ)", checks: [{ label: "包餃子", points: 3, patterns: ["包餃子", "包饺子"] }, { label: "一煮就破了", points: 4, patterns: ["一煮就破", "煮破"] }] },
      { id: "tr-5", index: 5, vietnamese: "Cô giáo nấu một nồi lớn canh chua cay nóng hổi.", modelAnswer: "老師煮了一大鍋熱騰騰的酸辣湯。", pinyin: "Lǎoshī zhǔ le yí dà guō rèténgténg de suānlàtāng.", points: 6, criteria: "煮了一大鍋 (3đ) · 酸辣湯 (3đ)", checks: [{ label: "煮了一大鍋", points: 3, patterns: ["一大鍋", "一大锅", "煮了"] }, { label: "酸辣湯", points: 3, patterns: ["酸辣湯", "酸辣汤"] }] },
      { id: "tr-6", index: 6, vietnamese: "Hôm nay tôi ăn ngon miệng, ít nhất ăn hết nổi hai mươi cái!", modelAnswer: "我今天胃口很好，起碼吃得下二十個！", pinyin: "Wǒ jīntiān wèikǒu hěn hǎo, qǐmǎ chīdexià èrshí ge!", points: 6, criteria: "胃口很好 (2đ) · 吃得下二十個 (4đ)", checks: [{ label: "胃口", points: 2, patterns: ["胃口"] }, { label: "吃得下二十個", points: 4, patterns: ["吃得下"] }] },
    ],
    acceptedAlternatives: [
      "(1) Có thể dùng 班上的同學 thay cho 全班.",
      "(6) Có thể dùng 至少 thay cho 起碼.",
    ],
    commonMistakes: [
      { wrong: "我吃下得二十個餃子", explanation: "得 phải đặt giữa động từ 吃 và bổ ngữ 下 (吃得下).", correct: "我吃得下二十個餃子。" },
      { wrong: "一煮就破了餃子", explanation: "Chủ ngữ 餃子 đặt trước động từ 煮, không đặt sau 破了.", correct: "餃子一煮就破了。" },
    ],
    aiPromptNote: "Chấm rõ bổ ngữ khả năng 坐得下 / 吃得下, bổ ngữ kết quả 一煮就破了 và câu chữ 把 trong nấu ăn.",
    footerNote: "A2 Bài 10 · Chủ đề gói sủi cảo, làm kim chi và liên hoan cuối kỳ tại nhà cô giáo.",
  },
];
