import type { ReadingPassage } from "./readingPassagesTypes";

export const READING_PASSAGES_A2_PART_1: ReadingPassage[] = [
  // ======================== A2 BÀI 1 ========================
  {
    id: "a2-bai-1",
    label: "Bài 1",
    level: "A2",
    courseTitle: "Lesson 1 · 第一課 (A2)",
    title: "第一課：問路與試用地圖",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "馬安同 (Mǎ Āntóng, du học sinh)",
      "白如玉 (Bái Rúyù, bạn học của An Đồng)",
      "路人 (lùrén, người đi đường ở Đài Bắc)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Chỉ đường với 往 + phương hướng + 走 / 轉 (往前走、往右轉)",
      "Mẫu câu 過了…就看見… (đi qua… là thấy…)",
      "Mẫu câu 一邊…一邊… (vừa… vừa…)",
      "Từ vựng đi đường và ngân hàng: 路口、紅綠燈、提款機、超商、郵局",
      "Từ vựng mua sắm quanh Sư Đại: 小吃店、背包、日用品、巷子",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "今天下午，馬安同想去師大找白如玉，可是他在附近迷路了。他趕快向一位路人問路。路人告訴他，先往前走，到下一個路口往右轉，就是和平東路一段；再過第二個紅綠燈，就能看見師大了。",
        pinyin:
          "Jīntiān xiàwǔ, Mǎ Āntóng xiǎng qù Shīdà zhǎo Bái Rúyù, kěshì tā zài fùjìn mílù le. Tā gǎnkuài xiàng yí wèi lùrén wènlù. Lùrén gàosù tā, xiān wǎng qián zǒu, dào xià yí ge lùkǒu wǎng yòu zhuǎn, jiù shì Hépíng Dōnglù yī duàn; zài guò dì-èr ge hónglǜdēng, jiù néng kànjiàn Shīdà le.",
        vietnamese:
          "Chiều nay, Mã An Đồng muốn đến Đại học Sư phạm (Sư Đại) tìm Bạch Như Ngọc, nhưng cậu bị lạc đường ở khu vực gần đó. Cậu vội vàng hỏi đường một người qua đường. Người đó bảo cậu trước tiên đi thẳng về phía trước, đến ngã tư tiếp theo rẽ phải là đoạn 1 đường Hòa Bình Đông; đi qua thêm đèn đỏ thứ hai nữa là có thể thấy Sư Đại.",
      },
      {
        id: "p2",
        hanzi: "安同順便問路人附近有沒有銀行，因為他想用提款機領錢。路人笑著說，這條路上沒有銀行，不過轉角的超商和前面的郵局都有提款機，非常方便，隨時都可以提錢。",
        pinyin:
          "Āntóng shùnbiàn wèn lùrén fùjìn yǒu méiyǒu yínháng, yīnwèi tā xiǎng yòng tíkuǎnjī lǐng qián. Lùrén xiàozhe shuō, zhè tiáo lù shàng méiyǒu yínháng, búguò zhuǎnjiǎo de chāoshāng hé qiánmiàn de yóujú dōu yǒu tíkuǎnjī, fēicháng fāngbiàn, suíshí dōu kěyǐ tí qián.",
        vietnamese:
          "An Đồng tiện thể hỏi người qua đường xem gần đây có ngân hàng không vì cậu muốn dùng máy ATM rút tiền. Người qua đường cười nói rằng trên con đường này không có ngân hàng, nhưng cửa hàng tiện lợi ở góc đường và bưu điện phía trước đều có máy rút tiền, vô cùng tiện lợi, lúc nào cũng có thể rút tiền.",
      },
      {
        id: "p3",
        hanzi: "到師大以後，安同在手機上下載了一個新的地圖軟體。他和如玉決定去師大路逛逛，一邊試用新地圖，一邊看看附近的小吃店和服裝店。那裡不只有很多好吃的，也有賣衣服和日用品的商店。",
        pinyin:
          "Dào Shīdà yǐhòu, Āntóng zài shǒujī shàng xiàzǎi le yí ge xīn de dìtú ruǎntǐ. Tā hé Rúyù juédìng qù Shīdà Lù guàngguàng, yìbiān shìyòng xīn dìtú, yìbiān kànkàn fùjìn de xiǎochīdiàn hé fúzhuāngdiàn. Nàlǐ bùzhǐ yǒu hěn duō hǎochī de, yě yǒu mài yīfu hé rìyòngpǐn de shāngdiàn.",
        vietnamese:
          "Sau khi đến Sư Đại, An Đồng tải một ứng dụng bản đồ mới trên điện thoại. Cậu và Như Ngọc quyết định đi dạo phố Sư Đại, vừa dùng thử bản đồ mới vừa xem các quán ăn vặt và cửa hàng quần áo xung quanh. Ở đó không chỉ có nhiều món ngon mà còn có các cửa hàng bán quần áo và đồ dùng hằng ngày.",
      },
      {
        id: "p4",
        hanzi: "他們先在一家小吃店吃了熱騰騰的牛肉麵，接著走進一條安靜的巷子裡。安同在一家小店買了一個實用的背包，如玉也買了兩枝筆和一本本子。有了新地圖，安同覺得在台北找路容易多了。",
        pinyin:
          "Tāmen xiān zài yì jiā xiǎochīdiàn chī le rèténgténg de niúròumiàn, jiēzhe zǒujìn yì tiáo ānjìng de xiàngzi lǐ. Āntóng zài yì jiā xiǎodiàn mǎi le yí ge shíyòng de bēibāo, Rúyù yě mǎi le liǎng zhī bǐ hé yì běn běnzi. Yǒu le xīn dìtú, Āntóng juéde zài Táiběi zhǎolù róngyì duō le.",
        vietnamese:
          "Họ ăn mì bò nóng hổi ở một quán ăn trước, sau đó đi vào một con hẻm yên tĩnh. An Đồng mua được một chiếc ba lô tiện dụng ở một cửa tiệm nhỏ, Như Ngọc cũng mua hai cây bút và một cuốn sổ. Có bản đồ mới, An Đồng thấy tìm đường ở Đài Bắc dễ hơn nhiều.",
      },
    ],
    newWords: [
      {
        word: "提款機",
        pinyin: "tíkuǎnjī",
        partOfSpeech: "Danh từ",
        meaning: "máy rút tiền tự động (ATM)",
        example: "超商和郵局都有提款機。(Cửa hàng tiện lợi và bưu điện đều có máy ATM.)",
      },
      {
        word: "巷子",
        pinyin: "xiàngzi",
        partOfSpeech: "Danh từ",
        meaning: "con hẻm, ngõ nhỏ",
        example: "那條巷子裡有很多小店。(Trong con hẻm đó có rất nhiều cửa tiệm nhỏ.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 往 + phương hướng + động từ",
      detail: "Giới từ 往 đặt trước phương hướng (前、後、左、右、東、西) rồi mới đến động từ di chuyển (走、轉、開). Không đặt phương hướng sau động từ.",
      correctExample: "先往前走，到下一個路口往右轉。",
      wrongExample: "先走往前，到下一個路口轉往右。",
    },
    trueFalse: [
      { id: "tf-1", statement: "安同去師大找如玉的時候迷路了。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 馬安同想去師大找白如玉，可是他在附近迷路了。" },
      { id: "tf-2", statement: "路人叫安同到下一個路口往左轉。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 到下一個路口往右轉 (rẽ phải, không phải rẽ trái)." },
      { id: "tf-3", statement: "這條路上有很多銀行，所以領錢很方便。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 這條路上沒有銀行，不過超商和郵局都有提款機。" },
      { id: "tf-4", statement: "安同和如玉在師大路吃了牛肉麵。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 他們先在一家小吃店吃了熱騰騰的牛肉麵。" },
      { id: "tf-5", statement: "如玉在巷子裡買了一個新背包。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 安同買了背包，如玉買的是兩枝筆和一本本子。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "從路口右轉到和平東路一段以後，要過幾個紅綠燈才看見師大？", options: [{ key: "A", label: "一個" }, { key: "B", label: "兩個" }, { key: "C", label: "三個" }], answer: "B", points: 5 },
      { id: "mc-2", question: "附近沒有銀行，安同可以在哪裡提錢？", options: [{ key: "A", label: "超商和郵局" }, { key: "B", label: "小吃店和服裝店" }, { key: "C", label: "師大圖書館" }], answer: "A", points: 5 },
      { id: "mc-3", question: "安同和如玉去師大路做什麼？", options: [{ key: "A", label: "找銀行開戶" }, { key: "B", label: "試用新地圖並逛街吃東西" }, { key: "C", label: "去郵局寄包裹" }], answer: "B", points: 5 },
      { id: "mc-4", question: "如玉在巷子裡買了什麼？", options: [{ key: "A", label: "衣服和背包" }, { key: "B", label: "手機和地圖" }, { key: "C", label: "兩枝筆和一本本子" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "路人怎麼告訴安同去師大的路？", points: 5, sampleAnswer: "先往前走，到下一個路口往右轉，再過第二個紅綠燈就能看見師大。", rubric: "往前走 (1.5đ) + 下一個路口往右轉 (2đ) + 過第二個紅綠燈看見師大 (1.5đ)." },
      { id: "oe-2", question: "安同和如玉在師大路做了哪些事？", points: 5, sampleAnswer: "他們一邊試用新地圖一邊逛街，吃了牛肉麵，還買了背包、筆和本子。", rubric: "試用地圖/逛街 (2đ) + 吃牛肉麵 (1.5đ) + 買背包/筆/本子 (1.5đ)." },
      { id: "oe-3", question: "你在新的地方迷路的時候，通常會怎麼辦？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我迷路的時候，會先用手機看地圖。如果還是找不到，我就會向路人問路。", rubric: "Đúng ngữ pháp (3đ) + dùng từ vựng bài học 地圖/問路/迷路 (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu chỉ đường với 往…走/轉 và 一邊…一邊…",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 往…走 và 往…轉 để chỉ đường: đi thẳng rồi đến ngã tư rẽ phải.",
        prefix: "請先",
        fullPatterns: ["往前走，到路口往右轉", "往前走，到下一個路口往右轉", "往前走到路口往右转", "往前走，到路口往右转"],
        partialPatterns: ["往前走", "往右轉", "往右转"],
        modelAnswer: "請先往前走，到路口往右轉。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 往前走 và 往右轉 được 5đ; đúng một vế được 3đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 一邊…一邊… ghép hai hành động: thử bản đồ mới + đi dạo phố Sư Đại.",
        prefix: "他們",
        fullPatterns: ["一邊試用新地圖，一邊逛師大路", "一边试用新地图，一边逛师大路", "一邊逛師大路，一邊試用新地圖", "一邊看地圖，一邊逛街", "一边看地图，一边逛街"],
        partialPatterns: ["一邊", "一边"],
        modelAnswer: "他們一邊試用新地圖，一邊逛師大路。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đủ cặp 一邊…一邊… với hai động từ được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Trước tiên đi thẳng, đến ngã tư tiếp theo rẽ phải.", modelAnswer: "先往前走，到下一個路口往右轉。", pinyin: "Xiān wǎng qián zǒu, dào xià yí ge lùkǒu wǎng yòu zhuǎn.", points: 7, criteria: "先往前走 (3đ) · 到下一個路口 (2đ) · 往右轉 (2đ)", checks: [{ label: "往前走", points: 3, patterns: ["往前走"] }, { label: "下一個路口", points: 2, patterns: ["下一個路口", "下一个路口", "路口"] }, { label: "往右轉", points: 2, patterns: ["往右轉", "往右转"] }] },
      { id: "tr-2", index: 2, vietnamese: "Đi qua đèn đỏ thứ hai là có thể nhìn thấy Sư Đại.", modelAnswer: "過第二個紅綠燈就能看見師大。", pinyin: "Guò dì-èr ge hónglǜdēng jiù néng kànjiàn Shīdà.", points: 7, criteria: "過第二個紅綠燈 (3đ) · 就能看見 (2đ) · 師大 (2đ)", checks: [{ label: "過第二個紅綠燈", points: 3, patterns: ["過第二個紅綠燈", "过第二个红绿灯", "第二個紅綠燈", "第二个红绿灯"] }, { label: "就…看見", points: 2, patterns: ["就能看見", "就能看见", "就看見", "就看见"] }, { label: "師大", points: 2, patterns: ["師大", "师大"] }] },
      { id: "tr-3", index: 3, vietnamese: "Gần đây không có ngân hàng, nhưng cửa hàng tiện lợi và bưu điện đều có máy ATM.", modelAnswer: "附近沒有銀行，不過超商和郵局都有提款機。", pinyin: "Fùjìn méiyǒu yínháng, búguò chāoshāng hé yóujú dōu yǒu tíkuǎnjī.", points: 7, criteria: "附近沒有銀行 (2đ) · 不過/可是 (1đ) · 超商和郵局都有 (2đ) · 提款機 (2đ)", checks: [{ label: "沒有銀行", points: 2, patterns: ["沒有銀行", "没有银行"] }, { label: "不過/可是", points: 1, patterns: ["不過", "不过", "可是", "但是"] }, { label: "超商和郵局都有", points: 2, patterns: ["超商", "便利商店", "郵局", "邮局"] }, { label: "提款機", points: 2, patterns: ["提款機", "提款机"] }] },
      { id: "tr-4", index: 4, vietnamese: "Họ vừa dùng thử bản đồ mới vừa đi dạo phố Sư Đại.", modelAnswer: "他們一邊試用新地圖，一邊逛師大路。", pinyin: "Tāmen yìbiān shìyòng xīn dìtú, yìbiān guàng Shīdà Lù.", points: 7, criteria: "一邊…一邊… (3đ) · 試用新地圖 (2đ) · 逛師大路 (2đ)", checks: [{ label: "一邊…一邊…", points: 3, patterns: ["一邊", "一边"] }, { label: "新地圖", points: 2, patterns: ["新地圖", "新地图", "地圖", "地图"] }, { label: "師大路", points: 2, patterns: ["師大路", "师大路", "逛"] }] },
      { id: "tr-5", index: 5, vietnamese: "An Đồng mua một chiếc ba lô trong con hẻm.", modelAnswer: "安同在巷子裡買了一個背包。", pinyin: "Āntóng zài xiàngzi lǐ mǎi le yí ge bēibāo.", points: 6, criteria: "在巷子裡 (2đ) · 買了 (2đ) · 一個背包 (2đ)", checks: [{ label: "在巷子裡", points: 2, patterns: ["巷子裡", "巷子里"] }, { label: "買了", points: 2, patterns: ["買了", "买了"] }, { label: "背包", points: 2, patterns: ["背包"] }] },
      { id: "tr-6", index: 6, vietnamese: "Có bản đồ mới, tìm đường dễ hơn nhiều rồi.", modelAnswer: "有了新地圖，找路容易多了。", pinyin: "Yǒu le xīn dìtú, zhǎolù róngyì duō le.", points: 6, criteria: "有了新地圖 (2đ) · 找路 (2đ) · 容易多了 (2đ)", checks: [{ label: "新地圖", points: 2, patterns: ["新地圖", "新地图"] }, { label: "找路", points: 2, patterns: ["找路"] }, { label: "容易多了", points: 2, patterns: ["容易多了"] }] },
    ],
    acceptedAlternatives: [
      "(3) Có thể dùng 便利商店 thay cho 超商 đều tự nhiên ở Đài Loan.",
      "(6) Có thể viết 容易很多 thay cho 容易多了.",
    ],
    commonMistakes: [
      { wrong: "走往前然後轉右", explanation: "Giới từ 往 phải đứng trước phương hướng và đứng trước động từ.", correct: "往前走，然後往右轉。" },
      { wrong: "在銀行提款機沒有", explanation: "Trật tự câu tồn tại với 沒有 là: địa điểm + 沒有 + danh từ.", correct: "附近沒有銀行。" },
    ],
    aiPromptNote: "Chấm rõ giới từ 往 + phương hướng + động từ, lượng từ 條/家/個/枝/本 và cấu trúc 一邊…一邊….",
    footerNote: "A2 Bài 1 · Chủ đề hỏi đường, rút tiền ở siêu thị/bưu điện và dạo phố Sư Đại.",
  },

  // ======================== A2 BÀI 2 ========================
  {
    id: "a2-bai-2",
    label: "Bài 2",
    level: "A2",
    courseTitle: "Lesson 2 · 第二課 (A2)",
    title: "第二課：搭捷運與去綠島玩",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "白如玉 (Bái Rúyù, du học sinh Mỹ)",
      "馬安同 (Mǎ Āntóng, bạn học)",
      "美美 (Měiměi, bạn người Pháp của Như Ngọc)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Đưa ra đề nghị sau khi cân nhắc: 還是…吧 (vẫn nên… đi)",
      "Phủ định mạnh: 一點也不… (chút nào cũng không…)",
      "Cách dùng 不必 (không cần) và 轉機 / 換車 (quá cảnh / chuyển tuyến)",
      "Từ vựng giao thông Đài Loan: 捷運、公車、班次、悠遊卡、火車、搭船",
      "Địa danh du lịch: 世貿展覽館、台北101、台北車站、綠島、台東",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "週末台北世貿展覽館有一個大型電腦展，就在台北101附近。白如玉原本打算坐公車去，因為她覺得坐公車不必換車，比較省事。可是馬安同提醒她，週末容易塞車，坐公車可能要花一個多小時。",
        pinyin:
          "Zhōumò Táiběi Shìmào Zhǎnlǎnguǎn yǒu yí ge dàxíng diànnǎozhǎn, jiù zài Táiběi yī-líng-yī fùjìn. Bái Rúyù yuánběn dǎsuàn zuò gōngchē qù, yīnwèi tā juéde zuò gōngchē búbì huànchē, bǐjiào shěngshì. Kěshì Mǎ Āntóng tíxǐng tā, zhōumò róngyì sāichē, zuò gōngchē kěnéng yào huā yí ge duō xiǎoshí.",
        vietnamese:
          "Cuối tuần này tại Trung tâm Triển lãm Thế giới Đài Bắc (gần Taipei 101) có một triển lãm máy tính lớn. Bạch Như Ngọc ban đầu định đi xe buýt vì thấy đi xe buýt không cần đổi tuyến, đỡ rắc rối hơn. Nhưng Mã An Đồng nhắc cậu rằng cuối tuần rất dễ kẹt xe, đi xe buýt có thể mất hơn một tiếng.",
      },
      {
        id: "p2",
        hanzi: "安同建議她改搭捷運：先坐二號線到台北車站，再換車去世貿展覽館。雖然要換一次車，不過捷運班次很多，又快又準時，一點也不麻煩。如玉聽了覺得很有道理，便笑著說：「那我們還是坐捷運吧！」",
        pinyin:
          "Āntóng jiànyì tā gǎi dā jiéyùn: xiān zuò èr hào xiàn dào Táiběi Chēzhàn, zài huànchē qù Shìmào Zhǎnlǎnguǎn. Suīrán yào huàn yí cì chē, búguò jiéyùn bāncì hěn duō, yòu kuài yòu zhǔnshí, yìdiǎn yě bù máfan. Rúyù tīng le juéde hěn yǒu dàolǐ, biàn xiàozhe shuō: \"Nà wǒmen háishì zuò jiéyùn ba!\"",
        vietnamese:
          "An Đồng khuyên cậu đổi sang đi tàu điện ngầm: trước tiên đi tuyến số 2 đến Ga Đài Bắc, rồi đổi tàu đến Trung tâm Triển lãm. Tuy phải đổi tàu một lần nhưng chuyến tàu rất dày, vừa nhanh vừa đúng giờ, chẳng phiền phức chút nào. Như Ngọc nghe xong thấy rất có lý, liền cười nói: \"Vậy chúng ta vẫn nên đi tàu điện ngầm thôi!\"",
      },
      {
        id: "p3",
        hanzi: "另外，如玉的法國朋友美美下個星期要來台灣玩兩個星期。美美從歐洲出發，先在越南轉機，再到台灣。下飛機以後，她會先坐機場巴士到台北，再搭捷運去旅館，並且買一張悠遊卡方便天天搭車。",
        pinyin:
          "Lìngwài, Rúyù de Fǎguó péngyou Měiměi xià ge xīngqī yào lái Táiwān wán liǎng ge xīngqī. Měiměi cóng Ōuzhōu chūfā, xiān zài Yuènán zhuǎnjī, zài dào Táiwān. Xià fēijī yǐhòu, tā huì xiān zuò jīchǎng bāshì dào Táiběi, zài dā jiéyùn qù lǚguǎn, bìngqiě mǎi yì zhāng Yōuyóukǎ fāngbiàn tiāntiān dāchē.",
        vietnamese:
          "Ngoài ra, bạn người Pháp của Như Ngọc là Mỹ Mỹ tuần sau sẽ sang Đài Loan chơi hai tuần. Mỹ Mỹ xuất phát từ châu Âu, quá cảnh ở Việt Nam trước rồi mới đến Đài Loan. Xuống máy bay xong, cô ấy sẽ đi xe buýt sân bay về Đài Bắc, rồi đi tàu điện ngầm tới khách sạn, đồng thời mua một thẻ EasyCard để tiện đi lại hằng ngày.",
      },
      {
        id: "p4",
        hanzi: "第二個星期，如玉打算帶美美去台灣東南邊的綠島玩。去綠島交通選擇不少，她們計畫先坐火車到台東，看看東部的海景，再從台東搭船或是坐小飛機過去。美美聽了非常期待這趟旅行。",
        pinyin:
          "Dì-èr ge xīngqī, Rúyù dǎsuàn dài Měiměi qù Táiwān dōngnánbiān de Lǜdǎo wán. Qù Lǜdǎo jiāotōng xuǎnzé bùshǎo, tāmen jìhuà xiān zuò huǒchē dào Táidōng, kànkàn dōngbù de hǎijǐng, zài cóng Táidōng dāchuán huòshì zuò xiǎo fēijī guòqù. Měiměi tīng le fēicháng qīdài zhè tàng lǚxíng.",
        vietnamese:
          "Tuần thứ hai, Như Ngọc dự định đưa Mỹ Mỹ đến Đảo Xanh ở phía đông nam Đài Loan chơi. Đi Đảo Xanh có không ít lựa chọn giao thông, họ lên kế hoạch trước tiên đi tàu hỏa tới Đài Đông ngắm cảnh biển miền đông, sau đó từ Đài Đông đi tàu thủy hoặc máy bay nhỏ sang đảo. Mỹ Mỹ nghe xong vô cùng mong đợi chuyến đi này.",
      },
    ],
    newWords: [
      {
        word: "悠遊卡",
        pinyin: "Yōuyóukǎ",
        partOfSpeech: "Danh từ",
        meaning: "thẻ giao thông EasyCard (Đài Loan)",
        example: "買一張悠遊卡，搭捷運和公車都很方便。(Mua một thẻ EasyCard, đi tàu điện và xe buýt đều rất tiện.)",
      },
      {
        word: "班次",
        pinyin: "bāncì",
        partOfSpeech: "Danh từ",
        meaning: "chuyến, tần suất chuyến (xe/tàu)",
        example: "捷運班次很多，不必等太久。(Tàu điện có rất nhiều chuyến, không cần đợi lâu.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 還是…吧",
      detail: "Dùng khi đã so sánh hai hoặc nhiều phương án và đưa ra lựa chọn cuối cùng mang sắc thái khuyên nhủ, quyết định nhẹ nhàng.",
      correctExample: "公車太慢了，我們還是坐捷運吧！",
      wrongExample: "公車太慢了，我們或者坐捷運吧！",
    },
    trueFalse: [
      { id: "tf-1", statement: "世貿展覽館在台北101附近。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 台北世貿展覽館有一個大型電腦展，就在台北101附近。" },
      { id: "tf-2", statement: "如玉一開始覺得坐公車比較快。", answer: false, points: 3, explanation: "Sai. Như Ngọc muốn đi xe buýt vì 不必換車 (không phải đổi xe), còn thực tế xe buýt chậm hơn (mất hơn 1 tiếng)." },
      { id: "tf-3", statement: "坐捷運去世貿展覽館要在台北車站換車。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 先坐二號線到台北車站，再換車去世貿展覽館。" },
      { id: "tf-4", statement: "美美從歐洲直接飛到台灣，沒有轉機。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 美美從歐洲出發，先在越南轉機，再到台灣。" },
      { id: "tf-5", statement: "從台東可以搭船或坐飛機去綠島。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 再從台東搭船或是坐小飛機過去。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "安同為什麼建議改搭捷運？", options: [{ key: "A", label: "因為捷運不用買票" }, { key: "B", label: "因為週末公車容易塞車，捷運又快又準時" }, { key: "C", label: "因為捷運不必換車" }], answer: "B", points: 5 },
      { id: "mc-2", question: "美美從哪裡來台灣玩？", options: [{ key: "A", label: "美國" }, { key: "B", label: "法國" }, { key: "C", label: "日本" }], answer: "B", points: 5 },
      { id: "mc-3", question: "美美買悠遊卡是為了什麼？", options: [{ key: "A", label: "方便天天搭車" }, { key: "B", label: "買電腦展的票" }, { key: "C", label: "訂旅館" }], answer: "A", points: 5 },
      { id: "mc-4", question: "綠島在台灣哪裡？", options: [{ key: "A", label: "西北邊" }, { key: "B", label: "東北邊" }, { key: "C", label: "東南邊" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "去世貿展覽館坐捷運怎麼走？", points: 5, sampleAnswer: "先坐二號線到台北車站，再換車去世貿展覽館。", rubric: "二號線 (1.5đ) + 台北車站 (1.5đ) + 換車 (2đ)." },
      { id: "oe-2", question: "如玉和美美打算怎麼去綠島？", points: 5, sampleAnswer: "她們打算先坐火車到台東，再從台東搭船或是坐飛機去綠島。", rubric: "坐火車到台東 (2.5đ) + 搭船或是坐飛機 (2.5đ)." },
      { id: "oe-3", question: "你平常出門喜歡坐公車還是捷運？為什麼？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我比較喜歡坐捷運，因為捷運不會塞車，班次也很多，一點也不麻煩。", rubric: "Đúng ngữ pháp (3đ) + nêu lý do rõ ràng (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 還是…吧 và 一點也不…",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 還是…吧 đưa ra quyết định: đi tàu điện ngầm thay vì xe buýt.",
        prefix: "公車太慢了，我們",
        fullPatterns: ["還是坐捷運吧", "还是坐捷运吧", "還是搭捷運吧", "还是搭捷运吧"],
        partialPatterns: ["還是", "还是"],
        modelAnswer: "公車太慢了，我們還是坐捷運吧！",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng khung 還是 + V + 吧 được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 一點也不… để nhấn mạnh: đổi tàu không phiền phức chút nào.",
        prefix: "換一次車",
        fullPatterns: ["一點也不麻煩", "一点也不麻烦", "一點都不麻煩", "一点都不麻烦"],
        partialPatterns: ["一點也不", "一点也不", "一點都不", "一点都不"],
        modelAnswer: "換一次車一點也不麻煩。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 一點也不/都不 + tính từ 麻煩 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Đi xe buýt không cần đổi tuyến, nhưng có thể mất hơn một tiếng.", modelAnswer: "坐公車不必換車，可是可能要花一個多小時。", pinyin: "Zuò gōngchē búbì huànchē, kěshì kěnéng yào huā yí ge duō xiǎoshí.", points: 7, criteria: "坐公車不必換車 (3đ) · 可是/但是 (1đ) · 花一個多小時 (3đ)", checks: [{ label: "不必換車", points: 3, patterns: ["不必換車", "不必换车", "不用換車", "不用换车"] }, { label: "可是/但是", points: 1, patterns: ["可是", "但是", "不過", "不过"] }, { label: "一個多小時", points: 3, patterns: ["一個多小時", "一个多小时"] }] },
      { id: "tr-2", index: 2, vietnamese: "Tàu điện có nhiều chuyến, vừa nhanh vừa đúng giờ.", modelAnswer: "捷運班次很多，又快又準時。", pinyin: "Jiéyùn bāncì hěn duō, yòu kuài yòu zhǔnshí.", points: 7, criteria: "捷運班次很多 (3đ) · 又快又準時 (4đ)", checks: [{ label: "班次很多", points: 3, patterns: ["班次很多", "班次多"] }, { label: "又快又準時", points: 4, patterns: ["又快又準時", "又快又准时"] }] },
      { id: "tr-3", index: 3, vietnamese: "Đổi một lần tàu chẳng phiền phức chút nào, chúng ta vẫn nên đi tàu điện đi!", modelAnswer: "換一次車一點也不麻煩，我們還是坐捷運吧！", pinyin: "Huàn yí cì chē yìdiǎn yě bù máfan, wǒmen háishì zuò jiéyùn ba!", points: 7, criteria: "一點也不麻煩 (3đ) · 還是坐捷運吧 (4đ)", checks: [{ label: "一點也不麻煩", points: 3, patterns: ["一點也不麻煩", "一点也不麻烦", "一點都不麻煩", "一点都不麻烦"] }, { label: "還是坐捷運吧", points: 4, patterns: ["還是坐捷運吧", "还是坐捷运吧", "還是搭捷運吧", "还是搭捷运吧"] }] },
      { id: "tr-4", index: 4, vietnamese: "Mỹ Mỹ quá cảnh ở Việt Nam trước rồi mới đến Đài Loan.", modelAnswer: "美美先在越南轉機，再到台灣。", pinyin: "Měiměi xiān zài Yuènán zhuǎnjī, zài dào Táiwān.", points: 7, criteria: "先在越南轉機 (4đ) · 再到台灣 (3đ)", checks: [{ label: "在越南轉機", points: 4, patterns: ["在越南轉機", "在越南转机"] }, { label: "再到台灣", points: 3, patterns: ["再到台灣", "再到臺灣", "再到台湾"] }] },
      { id: "tr-5", index: 5, vietnamese: "Cô ấy mua một thẻ EasyCard để tiện đi xe hằng ngày.", modelAnswer: "她買一張悠遊卡，方便天天搭車。", pinyin: "Tā mǎi yì zhāng Yōuyóukǎ, fāngbiàn tiāntiān dāchē.", points: 6, criteria: "一張悠遊卡 (3đ) · 方便天天搭車 (3đ)", checks: [{ label: "悠遊卡", points: 3, patterns: ["悠遊卡", "悠游卡"] }, { label: "方便…搭車", points: 3, patterns: ["方便", "搭車", "搭车", "坐車", "坐车"] }] },
      { id: "tr-6", index: 6, vietnamese: "Trước tiên đi tàu hỏa đến Đài Đông, sau đó đi thuyền sang Đảo Xanh.", modelAnswer: "先坐火車到台東，再搭船去綠島。", pinyin: "Xiān zuò huǒchē dào Táidōng, zài dāchuán qù Lǜdǎo.", points: 6, criteria: "先坐火車到台東 (3đ) · 再搭船去綠島 (3đ)", checks: [{ label: "坐火車到台東", points: 3, patterns: ["坐火車到台東", "坐火车到台东", "坐火車到臺東"] }, { label: "搭船去綠島", points: 3, patterns: ["搭船去綠島", "搭船去绿岛", "坐船去綠島", "坐船去绿岛"] }] },
    ],
    acceptedAlternatives: [
      "(1) Có thể dùng 不用換車 thay cho 不必換車.",
      "(6) Có thể dùng 坐船 thay cho 搭船.",
    ],
    commonMistakes: [
      { wrong: "我們或者坐捷運吧", explanation: "或者 dùng trong câu trần thuật, không dùng để chốt đề nghị kiểu 還是…吧.", correct: "我們還是坐捷運吧！" },
      { wrong: "換車不一點麻煩", explanation: "Cụm nhấn mạnh phủ định phải là 一點也不 + tính từ.", correct: "換車一點也不麻煩。" },
    ],
    aiPromptNote: "Kiểm tra cấu trúc 還是…吧, 一點也不…, 先…再… và từ vựng phương tiện giao thông.",
    footerNote: "A2 Bài 2 · Chủ đề đi tàu điện ngầm, thẻ EasyCard và lên kế hoạch du lịch Đảo Xanh.",
  },

  // ======================== A2 BÀI 3 ========================
  {
    id: "a2-bai-3",
    label: "Bài 3",
    level: "A2",
    courseTitle: "Lesson 3 · 第三課 (A2)",
    title: "第三課：中文進步與週末生活",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "田中 (Tiánzhōng, du học sinh Nhật Bản)",
      "白如玉 (Bái Rúyù, du học sinh Mỹ)",
      "馬安同 (Mǎ Āntóng, bạn học tại Sư Đại)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Liên từ 雖然…但是… (tuy… nhưng…)",
      "Phó từ 才 (chỉ mới / mãi đến… mới)",
      "Cách dùng 不夠 + tính từ (chưa đủ…: 不夠流利)",
      "Từ vựng học tập: 聽寫考試、漢字、進步、報紙、語言交換",
      "Hoạt động cuối tuần Đài Bắc: 活動中心、貓空喝茶、陽明山爬山、捷運廣告",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "今天中文班有聽寫考試。下課以後，田中和白如玉聊起學中文的經驗。田中是日本人，他從小學就開始學漢字，所以寫漢字對他來說比較容易。不過他覺得自己來了快一年，說中文還是不夠流利。",
        pinyin:
          "Jīntiān Zhōngwén bān yǒu tīngxiě kǎoshì. Xiàkè yǐhòu, Tiánzhōng hé Bái Rúyù liáoqǐ xué Zhōngwén de jīngyàn. Tiánzhōng shì Rìběnrén, tā cóng xiǎoxué jiù kāishǐ xué Hànzì, suǒyǐ xiě Hànzì duì tā lái shuō bǐjiào róngyì. Búguò tā juéde zìjǐ lái le kuài yì nián, shuō Zhōngwén háishì búgòu liúlì.",
        vietnamese:
          "Hôm nay lớp tiếng Trung có bài kiểm tra nghe viết. Sau giờ học, Điền Trung và Bạch Như Ngọc trò chuyện về kinh nghiệm học tiếng Trung. Điền Trung là người Nhật, cậu học chữ Hán từ hồi tiểu học nên viết chữ Hán đối với cậu tương đối dễ. Nhưng cậu cảm thấy mình sang đây gần một năm rồi mà nói tiếng Trung vẫn chưa đủ lưu loát.",
      },
      {
        id: "p2",
        hanzi: "如玉在美國讀高中的時候學過一點中文，可是來台灣才半年，她就覺得自己進步了很多。她希望不久以後能看懂中文報紙。他們兩個都同意，在說中文的環境裡學習，進步比在國外快得多。",
        pinyin:
          "Rúyù zài Měiguó dú gāozhōng de shíhou xuéguo yìdiǎn Zhōngwén, kěshì lái Táiwān cái bàn nián, tā jiù juéde zìjǐ jìnbù le hěn duō. Tā xīwàng bùjiǔ yǐhòu néng kàndǒng Zhōngwén bàozhǐ. Tāmen liǎng ge dōu tóngyì, zài shuō Zhōngwén de huánjìng lǐ xuéxí, jìnbù bǐ zài guówài kuài de duō.",
        vietnamese:
          "Như Ngọc từng học một chút tiếng Trung hồi cấp ba ở Mỹ, nhưng mới sang Đài Loan có nửa năm mà cô đã thấy mình tiến bộ rất nhiều. Cô hy vọng không lâu nữa có thể đọc hiểu báo tiếng Trung. Cả hai đều đồng ý rằng học trong môi trường nói tiếng Trung thì tiến bộ nhanh hơn ở nước ngoài rất nhiều.",
      },
      {
        id: "p3",
        hanzi: "下課後，如玉要去活動中心跟語言交換的朋友見面。那個活動中心很好找，就是一樓有麵包店的那棟樓。語言交換不但可以練習口說，還能認識熱心的台灣朋友。",
        pinyin:
          "Xiàkè hòu, Rúyù yào qù huódòng zhōngxīn gēn yǔyán jiāohuàn de péngyou jiànmiàn. Nà ge huódòng zhōngxīn hěn hǎozhǎo, jiù shì yī lóu yǒu miànbāodiàn de nà dòng lóu. Yǔyán jiāohuàn búdàn kěyǐ liànxí kǒushuō, hái néng rènshì rèxīn de Táiwān péngyou.",
        vietnamese:
          "Tan học, Như Ngọc phải đến trung tâm hoạt động gặp bạn trao đổi ngôn ngữ. Trung tâm hoạt động đó rất dễ tìm, chính là tòa nhà có tiệm bánh mì ở tầng một. Trao đổi ngôn ngữ không chỉ luyện nói được mà còn quen thêm những người bạn Đài Loan nhiệt tình.",
      },
      {
        id: "p4",
        hanzi: "另一位同學馬安同每天在師大上三個小時的課，晚上常常練習寫漢字，寫到半夜十二點多才睡覺。雖然平日很忙，但是週末他會去貓空喝茶，或是去陽明山爬山放鬆，有時候也會跟語言交換的朋友一起看捷運廣告學新詞。",
        pinyin:
          "Lìng yí wèi tóngxué Mǎ Āntóng měitiān zài Shīdà shàng sān ge xiǎoshí de kè, wǎnshàng chángcháng liànxí xiě Hànzì, xiě dào bànyè shí-èr diǎn duō cái shuìjiào. Suīrán píngrì hěn máng, dànshì zhōumò tā huì qù Māokōng hēchá, huòshì qù Yángmíngshān páshān fàngsōng, yǒu shíhou yě huì gēn yǔyán jiāohuàn de péngyou yìqǐ kàn jiéyùn guǎnggào xué xīncí.",
        vietnamese:
          "Một bạn học khác là Mã An Đồng mỗi ngày học ba tiếng ở Sư Đại, buổi tối thường luyện viết chữ Hán, viết đến hơn mười hai giờ đêm mới đi ngủ. Tuy ngày thường rất bận nhưng cuối tuần cậu sẽ đi Miêu Không uống trà hoặc lên núi Dương Minh leo núi thư giãn, đôi khi cũng cùng bạn trao đổi ngôn ngữ đọc quảng cáo trên tàu điện để học từ mới.",
      },
    ],
    newWords: [
      {
        word: "聽寫",
        pinyin: "tīngxiě",
        partOfSpeech: "Động từ / Danh từ",
        meaning: "nghe viết, chính tả",
        example: "老師明天要考聽寫。(Ngày mai cô giáo sẽ kiểm tra nghe viết.)",
      },
      {
        word: "語言交換",
        pinyin: "yǔyán jiāohuàn",
        partOfSpeech: "Danh từ",
        meaning: "trao đổi ngôn ngữ",
        example: "我每個星期都去參加語言交換。(Mỗi tuần tôi đều đi tham gia trao đổi ngôn ngữ.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng phó từ 才 (cái)",
      detail: "才 đặt trước động từ hoặc số lượng để nhấn mạnh sự việc xảy ra muộn (mãi đến… mới) hoặc số lượng ít/thời gian ngắn (mới có…).",
      correctExample: "他寫漢字寫到半夜十二點多才睡覺。",
      wrongExample: "他寫漢字寫到半夜十二點多就睡覺才。",
    },
    trueFalse: [
      { id: "tf-1", statement: "田中從小學就開始學漢字。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 田中是日本人，他從小學就開始學漢字。" },
      { id: "tf-2", statement: "田中覺得自己說中文已經非常流利了。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 他覺得自己來了快一年，說中文還是不夠流利。" },
      { id: "tf-3", statement: "如玉希望以後能看懂中文報紙。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 她希望不久以後能看懂中文報紙。" },
      { id: "tf-4", statement: "活動中心一樓是一家咖啡店。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 就是一樓有麵包店的那棟樓 (tiệm bánh mì)." },
      { id: "tf-5", statement: "安同週末有時候會去貓空喝茶或去陽明山爬山。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 週末他會去貓空喝茶，或是去陽明山爬山放鬆。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "如玉來台灣學中文多久了？", options: [{ key: "A", label: "才半年" }, { key: "B", label: "快一年" }, { key: "C", label: "兩年多" }], answer: "A", points: 5 },
      { id: "mc-2", question: "如玉下課以後要去哪裡？", options: [{ key: "A", label: "貓空" }, { key: "B", label: "活動中心" }, { key: "C", label: "陽明山" }], answer: "B", points: 5 },
      { id: "mc-3", question: "安同每天在師大上幾個小時的課？", options: [{ key: "A", label: "兩個小時" }, { key: "B", label: "三個小時" }, { key: "C", label: "四個小時" }], answer: "B", points: 5 },
      { id: "mc-4", question: "安同怎麼跟語言交換的朋友學新詞？", options: [{ key: "A", label: "一起看捷運廣告" }, { key: "B", label: "一起寫聽寫考試" }, { key: "C", label: "一起買麵包" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "為什麼田中和如玉都覺得在台灣學中文比較快？", points: 5, sampleAnswer: "因為在說中文的環境裡學習，進步比在國外快得多。", rubric: "說中文的環境 (2.5đ) + 進步比在國外快 (2.5đ)." },
      { id: "oe-2", question: "安同平日晚上和週末通常做什麼？", points: 5, sampleAnswer: "平日晚上他常常練習寫漢字到半夜十二點多，週末會去貓空喝茶或陽明山爬山。", rubric: "寫漢字到半夜 (2.5đ) + 貓空喝茶/陽明山爬山 (2.5đ)." },
      { id: "oe-3", question: "你覺得學中文最難的是聽、說、讀還是寫？為什麼？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我覺得寫漢字最難，因為筆畫很多。不過我每天練習，已經進步了不少。", rubric: "Đúng ngữ pháp (3đ) + có giải thích hợp lý (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 雖然…但是… và phó từ 才",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 雖然…但是… ghép hai vế: ngày thường rất bận / cuối tuần cậu ấy vẫn đi leo núi.",
        prefix: "安同",
        fullPatterns: ["雖然平日很忙，但是週末還是會去爬山", "虽然平日很忙，但是周末还是会去爬山", "雖然平日很忙，但是週末會去爬山", "虽然平日很忙，但是周末会去爬山"],
        partialPatterns: ["雖然", "虽然", "但是"],
        modelAnswer: "安同雖然平日很忙，但是週末會去爬山。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đủ cặp 雖然…但是… với hai vế đúng nghĩa được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 才 diễn tả: cậu ấy mãi đến hơn 12 giờ đêm mới đi ngủ.",
        prefix: "他半夜十二點多",
        fullPatterns: ["才睡覺", "才睡觉"],
        partialPatterns: ["才睡"],
        modelAnswer: "他半夜十二點多才睡覺。",
        points: 5,
        partialPoints: 3,
        note: "Đặt 才 ngay trước 睡覺 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Cậu ấy đến Đài Loan gần một năm rồi, nói tiếng Trung vẫn chưa đủ lưu loát.", modelAnswer: "他來了快一年，說中文還是不夠流利。", pinyin: "Tā lái le kuài yì nián, shuō Zhōngwén háishì búgòu liúlì.", points: 7, criteria: "來了快一年 (2đ) · 說中文 (2đ) · 還是不夠流利 (3đ)", checks: [{ label: "快一年", points: 2, patterns: ["快一年"] }, { label: "說中文", points: 2, patterns: ["說中文", "说中文"] }, { label: "不夠流利", points: 3, patterns: ["不夠流利", "不够流利"] }] },
      { id: "tr-2", index: 2, vietnamese: "Như Ngọc mới sang Đài Loan có nửa năm mà đã tiến bộ rất nhiều.", modelAnswer: "如玉來台灣才半年，就進步了很多。", pinyin: "Rúyù lái Táiwān cái bàn nián, jiù jìnbù le hěn duō.", points: 7, criteria: "才半年 (3đ) · 就進步了很多 (4đ)", checks: [{ label: "才半年", points: 3, patterns: ["才半年"] }, { label: "進步了很多", points: 4, patterns: ["進步了很多", "进步了很多", "進步很多", "进步很多"] }] },
      { id: "tr-3", index: 3, vietnamese: "Học trong môi trường nói tiếng Trung tiến bộ nhanh hơn ở nước ngoài nhiều.", modelAnswer: "在說中文的環境裡學習，進步比在國外快得多。", pinyin: "Zài shuō Zhōngwén de huánjìng lǐ xuéxí, jìnbù bǐ zài guówài kuài de duō.", points: 7, criteria: "說中文的環境裡 (3đ) · 比在國外快得多 (4đ)", checks: [{ label: "中文的環境", points: 3, patterns: ["中文的環境", "中文的环境", "環境裡", "环境里"] }, { label: "比…快得多", points: 4, patterns: ["快得多", "快很多", "快多了"] }] },
      { id: "tr-4", index: 4, vietnamese: "Chính là tòa nhà có tiệm bánh mì ở tầng một đó.", modelAnswer: "就是一樓有麵包店的那棟樓。", pinyin: "Jiù shì yī lóu yǒu miànbāodiàn de nà dòng lóu.", points: 7, criteria: "一樓有麵包店 (4đ) · 那棟樓 (3đ)", checks: [{ label: "一樓有麵包店", points: 4, patterns: ["一樓有麵包店", "一楼有面包店", "麵包店", "面包店"] }, { label: "那棟樓", points: 3, patterns: ["那棟樓", "那栋楼"] }] },
      { id: "tr-5", index: 5, vietnamese: "Cậu ấy thường luyện viết chữ Hán đến hơn 12 giờ đêm mới ngủ.", modelAnswer: "他常常練習寫漢字到半夜十二點多才睡覺。", pinyin: "Tā chángcháng liànxí xiě Hànzì dào bànyè shí-èr diǎn duō cái shuìjiào.", points: 6, criteria: "練習寫漢字 (2đ) · 半夜十二點多 (2đ) · 才睡覺 (2đ)", checks: [{ label: "寫漢字", points: 2, patterns: ["寫漢字", "写汉字"] }, { label: "十二點多", points: 2, patterns: ["十二點多", "十二点多", "12點多", "12点多"] }, { label: "才睡覺", points: 2, patterns: ["才睡覺", "才睡觉"] }] },
      { id: "tr-6", index: 6, vietnamese: "Tuy ngày thường rất bận nhưng cuối tuần cậu ấy sẽ đi Miêu Không uống trà.", modelAnswer: "雖然平日很忙，但是週末他會去貓空喝茶。", pinyin: "Suīrán píngrì hěn máng, dànshì zhōumò tā huì qù Māokōng hēchá.", points: 6, criteria: "雖然…但是… (3đ) · 貓空喝茶 (3đ)", checks: [{ label: "雖然…但是…", points: 3, patterns: ["雖然", "虽然", "但是", "可是"] }, { label: "貓空喝茶", points: 3, patterns: ["貓空喝茶", "猫空喝茶"] }] },
    ],
    acceptedAlternatives: [
      "(3) Có thể dùng 快很多 hoặc 快多了 thay cho 快得多.",
      "(6) Có thể dùng 平常 thay cho 平日.",
    ],
    commonMistakes: [
      { wrong: "他半夜十二點多就睡覺（ý muốn nói ngủ rất muộn）", explanation: "就 mang nghĩa sớm/nhanh; để nhấn mạnh muộn phải dùng 才.", correct: "他半夜十二點多才睡覺。" },
      { wrong: "雖然他很忙，可是但是他還是去爬山", explanation: "Chỉ dùng một liên từ 但是 hoặc 可是, không ghép cả hai.", correct: "雖然他很忙，但是他還是去爬山。" },
    ],
    aiPromptNote: "Chú ý phân biệt 就 và 才, định ngữ dài với 的 (一樓有麵包店的那棟樓) và cặp 雖然…但是….",
    footerNote: "A2 Bài 3 · Chủ đề học tiếng Trung, trao đổi ngôn ngữ và sinh hoạt cuối tuần ở Đài Bắc.",
  },

  // ======================== A2 BÀI 4 ========================
  {
    id: "a2-bai-4",
    label: "Bài 4",
    level: "A2",
    courseTitle: "Lesson 4 · 第四課 (A2)",
    title: "第四課：面談與教法文打工",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "高美玲 (Gāo Měilíng, 28 tuổi, người Pháp)",
      "黃主任 (Huáng zhǔrèn, Chủ nhiệm trung tâm ngôn ngữ, Hoa kiều Pháp)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Mẫu câu 除了…以外，還… (ngoài… ra, còn…)",
      "Mẫu câu 按照… (theo đúng…: 按照法律、按照大學教授的鐘點費算)",
      "Từ vựng xin việc: 打工、履歷表、面談、語言助教、鐘點費、月底",
      "Từ vựng học thuật: 亞洲文化、語言學、語言中心",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "高美玲今年二十八歲，來自法國。她已經在台灣學了一年中文，按照台灣的法律，現在可以合法打工了。最近，她在學校的語言中心看到徵法文老師的公告，就準備好履歷表，預約跟黃主任面談。",
        pinyin:
          "Gāo Měilíng jīnnián èrshíbā suì, láizì Fǎguó. Tā yǐjīng zài Táiwān xué le yì nián Zhōngwén, ànzhào Táiwān de fǎlǜ, xiànzài kěyǐ héfǎ dǎgōng le. Zuìjìn, tā zài xuéxiào de yǔyán zhōngxīn kàndào zhēng Fǎwén lǎoshī de gōnggào, jiù zhǔnbèi hǎo lǚlìbiǎo, yùyuē gēn Huáng zhǔrèn miàntán.",
        vietnamese:
          "Cao Mỹ Linh năm nay 28 tuổi, đến từ Pháp. Cô đã học tiếng Trung ở Đài Loan được một năm; theo luật pháp Đài Loan, hiện tại cô đã có thể đi làm thêm hợp pháp. Gần đây, cô thấy thông báo tuyển giáo viên tiếng Pháp ở trung tâm ngôn ngữ của trường nên chuẩn bị sẵn sơ yếu lý lịch và hẹn phỏng vấn với Chủ nhiệm Hoàng.",
      },
      {
        id: "p2",
        hanzi: "面談的時候，黃主任非常親切。原來黃主任是法國華僑，在台灣住了十多年，也在這所大學工作十年了。黃主任看了美玲的履歷表，發現她在大學主修亞洲文化和語言學，以前還當過語言助教和西班牙語老師。",
        pinyin:
          "Miàntán de shíhou, Huáng zhǔrèn fēicháng qīnqiè. Yuánlái Huáng zhǔrèn shì Fǎguó Huáqiáo, zài Táiwān zhù le shí duō nián, yě zài zhè suǒ dàxué gōngzuò shí nián le. Huáng zhǔrèn kàn le Měilíng de lǚlìbiǎo, fāxiàn tā zài dàxué zhǔxiū Yàzhōu wénhuà hé yǔyánxué, yǐqián hái dāngguo yǔyán zhùjiào hé Xībānyáyǔ lǎoshī.",
        vietnamese:
          "Khi phỏng vấn, Chủ nhiệm Hoàng rất thân thiện. Hóa ra thầy Hoàng là Hoa kiều Pháp, đã sống ở Đài Loan hơn mười năm và làm việc tại trường đại học này mười năm rồi. Xem hồ sơ của Mỹ Linh, thầy thấy hồi đại học cô học chuyên ngành văn hóa châu Á và ngôn ngữ học, trước đây còn từng làm trợ giảng ngôn ngữ và giáo viên tiếng Tây Ban Nha.",
      },
      {
        id: "p3",
        hanzi: "美玲的語言能力很強，除了法文和中文以外，她還會說流利的英文和西班牙語。因為她上午得在師大上中文課，所以希望能安排每個星期三個下午來語言中心教法文，這樣既不影響學業，又能累積教學經驗。",
        pinyin:
          "Měilíng de yǔyán nénglì hěn qiáng, chúle Fǎwén hé Zhōngwén yǐwài, tā hái huì shuō liúlì de Yīngwén hé Xībānyáyǔ. Yīnwèi tā shàngwǔ děi zài Shīdà shàng Zhōngwén kè, suǒyǐ xīwàng néng ānpái měi ge xīngqī sān ge xiàwǔ lái yǔyán zhōngxīn jiāo Fǎwén, zhèyàng jì bù yǐngxiǎng xuéyè, yòu néng lěijī jiàoxué jīngyàn.",
        vietnamese:
          "Năng lực ngôn ngữ của Mỹ Linh rất giỏi, ngoài tiếng Pháp và tiếng Trung ra, cô còn nói lưu loát tiếng Anh và tiếng Tây Ban Nha. Vì buổi sáng cô phải học tiếng Trung ở Sư Đại nên hy vọng có thể sắp xếp ba buổi chiều mỗi tuần đến trung tâm ngôn ngữ dạy tiếng Pháp, như vậy vừa không ảnh hưởng việc học vừa tích lũy được kinh nghiệm giảng dạy.",
      },
      {
        id: "p4",
        hanzi: "黃主任對她的背景和教學熱情都很滿意，當場就錄取了她。主任說明，薪水是按照大學教授的鐘點費算的，每個月月底發薪。美玲下個月一號就可以正式開始上班，她高興極了。",
        pinyin:
          "Huáng zhǔrèn duì tā de bèijǐng hé jiàoxué rèqíng dōu hěn mǎnyì, dāngchǎng jiù lùqǔ le tā. Zhǔrèn shuōmíng, xīnshuǐ shì ànzhào dàxué jiàoshòu de zhōngdiǎnfèi suàn de, měi ge yuè yuèdǐ fāxīn. Měilíng xià ge yuè yī hào jiù kěyǐ zhèngshì kāishǐ shàngbān, tā gāoxìng jí le.",
        vietnamese:
          "Chủ nhiệm Hoàng rất hài lòng với nền tảng và sự nhiệt huyết giảng dạy của cô nên nhận cô ngay tại chỗ. Thầy giải thích rằng tiền lương được tính theo thù lao theo giờ của giảng viên đại học, phát lương vào cuối mỗi tháng. Mùng một tháng sau Mỹ Linh đã có thể chính thức đi làm, cô vui mừng khôn xiết.",
      },
    ],
    newWords: [
      {
        word: "履歷表",
        pinyin: "lǚlìbiǎo",
        partOfSpeech: "Danh từ",
        meaning: "sơ yếu lý lịch, CV xin việc",
        example: "去面談以前要先準備好履歷表。(Trước khi đi phỏng vấn phải chuẩn bị sẵn CV.)",
      },
      {
        word: "鐘點費",
        pinyin: "zhōngdiǎnfèi",
        partOfSpeech: "Danh từ",
        meaning: "tiền lương tính theo giờ dạy/làm việc",
        example: "這份打工按照鐘點費算薪水。(Công việc làm thêm này tính lương theo giờ.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 除了…以外，還…",
      detail: "Dùng để bổ sung thêm thông tin (ngoài A ra, còn B). Trong khẩu ngữ có thể lược 以外, nhưng vế sau cần có 還 hoặc 也.",
      correctExample: "除了法文和中文以外，她還會說英文。",
      wrongExample: "除了法文和中文，她說英文。",
    },
    trueFalse: [
      { id: "tf-1", statement: "高美玲在台灣已經學了一年中文，所以現在可以打工。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 她已經在台灣學了一年中文，按照台灣的法律，現在可以合法打工了。" },
      { id: "tf-2", statement: "黃主任剛從法國來台灣工作一年。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 黃主任在台灣住了十多年，也在這所大學工作十年了。" },
      { id: "tf-3", statement: "美玲以前當過西班牙語老師。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 以前還當過語言助教和西班牙語老師。" },
      { id: "tf-4", statement: "美玲打算每天上午去語言中心教法文。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 她上午上中文課，希望每個星期三個下午教法文。" },
      { id: "tf-5", statement: "這份工作每個月月底發薪水，下個月一號開始上班。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 每個月月底發薪。美玲下個月一號就可以正式開始上班。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "美玲去面談的時候帶了什麼？", options: [{ key: "A", label: "中文報紙" }, { key: "B", label: "履歷表" }, { key: "C", label: "悠遊卡" }], answer: "B", points: 5 },
      { id: "mc-2", question: "美玲在大學主修什麼？", options: [{ key: "A", label: "亞洲文化和語言學" }, { key: "B", label: "企業管理" }, { key: "C", label: "國際關係" }], answer: "A", points: 5 },
      { id: "mc-3", question: "美玲會說幾種語言？", options: [{ key: "A", label: "兩種" }, { key: "B", label: "三種" }, { key: "C", label: "四種" }], answer: "C", points: 5 },
      { id: "mc-4", question: "美玲的薪水怎麼算？", options: [{ key: "A", label: "按照學生人數算" }, { key: "B", label: "按照大學教授的鐘點費算" }, { key: "C", label: "按照一天工作幾小時算" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "美玲為什麼希望每個星期教三個下午？", points: 5, sampleAnswer: "因為她上午要上中文課，教三個下午既不影響學業，又能累積教學經驗。", rubric: "上午上中文課 (2.5đ) + 不影響學業/累積經驗 (2.5đ)." },
      { id: "oe-2", question: "除了法文和中文以外，美玲還會說哪些語言？", points: 5, sampleAnswer: "除了法文和中文以外，她還會說英文和西班牙語。", rubric: "除了…以外，還… (2đ) + 英文和西班牙語 (3đ)." },
      { id: "oe-3", question: "如果有機會打工，你想找什麼樣的工作？為什麼？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "我想找跟語言有關的打工，因為除了賺錢以外，還可以練習跟人溝通。", rubric: "Đúng ngữ pháp (3đ) + dùng từ vựng bài học (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 除了…以外，還… và 按照…算",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng 除了…以外，還… diễn tả: ngoài tiếng Pháp ra, cô ấy còn biết nói tiếng Trung và tiếng Anh.",
        prefix: "她",
        fullPatterns: ["除了法文以外，還會說中文和英文", "除了法文以外，还会说中文和英文", "除了法文，還會說中文和英文", "除了法文，还会说中文和英文"],
        partialPatterns: ["除了", "還會", "还会"],
        modelAnswer: "她除了法文以外，還會說中文和英文。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đủ 除了…(以外)，還… được 5đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng 按照…算 diễn tả: tiền lương được tính theo thù lao theo giờ (鐘點費).",
        prefix: "薪水是",
        fullPatterns: ["按照鐘點費算的", "按照钟点费算的", "按照鐘點費算", "按照钟点费算"],
        partialPatterns: ["按照", "鐘點費", "钟点费"],
        modelAnswer: "薪水是按照鐘點費算的。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng khung 按照 + 鐘點費 + 算 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Theo luật pháp Đài Loan, cô ấy hiện tại đã có thể đi làm thêm rồi.", modelAnswer: "按照台灣的法律，她現在可以打工了。", pinyin: "Ànzhào Táiwān de fǎlǜ, tā xiànzài kěyǐ dǎgōng le.", points: 7, criteria: "按照台灣的法律 (3đ) · 現在可以打工了 (4đ)", checks: [{ label: "按照…法律", points: 3, patterns: ["按照", "法律"] }, { label: "可以打工", points: 4, patterns: ["可以打工", "合法打工"] }] },
      { id: "tr-2", index: 2, vietnamese: "Cô ấy chuẩn bị sẵn CV và hẹn phỏng vấn với Chủ nhiệm Hoàng.", modelAnswer: "她準備好履歷表，預約跟黃主任面談。", pinyin: "Tā zhǔnbèi hǎo lǚlìbiǎo, yùyuē gēn Huáng zhǔrèn miàntán.", points: 7, criteria: "準備好履歷表 (3đ) · 跟黃主任面談 (4đ)", checks: [{ label: "履歷表", points: 3, patterns: ["履歷表", "履历表"] }, { label: "黃主任面談", points: 4, patterns: ["面談", "面谈", "黃主任", "黄主任"] }] },
      { id: "tr-3", index: 3, vietnamese: "Ngoài tiếng Pháp và tiếng Trung ra, cô ấy còn biết nói tiếng Anh và tiếng Tây Ban Nha.", modelAnswer: "除了法文和中文以外，她還會說英文和西班牙語。", pinyin: "Chúle Fǎwén hé Zhōngwén yǐwài, tā hái huì shuō Yīngwén hé Xībānyáyǔ.", points: 7, criteria: "除了…以外，還… (3đ) · 英文和西班牙語 (4đ)", checks: [{ label: "除了…還…", points: 3, patterns: ["除了", "還會", "还会"] }, { label: "西班牙語", points: 4, patterns: ["西班牙語", "西班牙语", "西班牙文"] }] },
      { id: "tr-4", index: 4, vietnamese: "Trước đây cô ấy từng làm trợ giảng ngôn ngữ.", modelAnswer: "她以前當過語言助教。", pinyin: "Tā yǐqián dāngguo yǔyán zhùjiào.", points: 7, criteria: "以前當過 (3đ) · 語言助教 (4đ)", checks: [{ label: "當過", points: 3, patterns: ["當過", "当过", "做過", "做过"] }, { label: "語言助教", points: 4, patterns: ["語言助教", "语言助教"] }] },
      { id: "tr-5", index: 5, vietnamese: "Tiền lương được tính theo thù lao theo giờ, phát lương vào cuối tháng.", modelAnswer: "薪水按照鐘點費算，月底發薪。", pinyin: "Xīnshuǐ ànzhào zhōngdiǎnfèi suàn, yuèdǐ fāxīn.", points: 6, criteria: "按照鐘點費算 (3đ) · 月底發薪 (3đ)", checks: [{ label: "按照鐘點費算", points: 3, patterns: ["鐘點費", "钟点费"] }, { label: "月底發薪", points: 3, patterns: ["月底"] }] },
      { id: "tr-6", index: 6, vietnamese: "Mùng một tháng sau cô ấy có thể bắt đầu đi làm rồi.", modelAnswer: "下個月一號她就可以開始上班了。", pinyin: "Xià ge yuè yī hào tā jiù kěyǐ kāishǐ shàngbān le.", points: 6, criteria: "下個月一號 (3đ) · 開始上班 (3đ)", checks: [{ label: "下個月一號", points: 3, patterns: ["下個月一號", "下个月一号", "下個月1號", "下个月1号"] }, { label: "開始上班", points: 3, patterns: ["開始上班", "开始上班", "上班"] }] },
    ],
    acceptedAlternatives: [
      "(3) Có thể dùng 西班牙文 thay cho 西班牙語.",
      "(5) Có thể viết 每個月月底發薪水.",
    ],
    commonMistakes: [
      { wrong: "除了法文，她也中文會說", explanation: "Chủ ngữ đặt sau dấu phẩy, phó từ 還/也 đứng trước động từ 會說.", correct: "除了法文以外，她還會說中文。" },
      { wrong: "她以前當語言助教過", explanation: "Trợ từ 過 phải đứng ngay sau động từ 當, không đặt cuối câu.", correct: "她以前當過語言助教。" },
    ],
    aiPromptNote: "Kiểm tra cấu trúc 除了…以外，還…, V+過 (kinh nghiệm) và 按照…算.",
    footerNote: "A2 Bài 4 · Chủ đề phỏng vấn xin việc làm thêm và giảng dạy ngoại ngữ tại Đài Loan.",
  },

  // ======================== A2 BÀI 5 ========================
  {
    id: "a2-bai-5",
    label: "Bài 5",
    level: "A2",
    courseTitle: "Lesson 5 · 第五課 (A2)",
    title: "第五課：參加婚禮吃喜酒",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "李明華 (Lǐ Mínghuá, anh trai của cô dâu)",
      "馬安同 (Mǎ Āntóng, khách mời)",
      "高美玲 (Gāo Měilíng, khách mời)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Trợ từ trạng thái V + 著 (穿著白西裝、拿著照相機、端著糖果)",
      "Bổ ngữ mức độ cao: …得不得了 (熱鬧得不得了、高興得不得了)",
      "Phong tục cưới hỏi Đài Loan: 吃喜酒、找好日子、紅包、敬酒、送客",
      "Lời chúc đám cưới: 百年好合、早生貴子",
    ],
    paragraphs: [
      {
        id: "p1",
        hanzi: "這個星期六晚上，李明華的妹妹結婚，明華特地邀請馬安同和高美玲一起去參加婚禮、吃喜酒。喜宴六點半開始，因為這是一個正式的場合，安同特別穿了西裝，美玲也換上漂亮的洋裝，兩個人還按照台灣的習慣準備了紅包。",
        pinyin:
          "Zhè ge xīngqīliù wǎnshàng, Lǐ Mínghuá de mèimei jiéhūn, Mínghuá tèdì yāoqǐng Mǎ Āntóng hé Gāo Měilíng yìqǐ qù cānjiā hūnlǐ, chī xǐjiǔ. Xǐyàn liù diǎn bàn kāishǐ, yīnwèi zhè shì yí ge zhèngshì de chǎnghé, Āntóng tèbié chuān le xīzhuāng, Měilíng yě huànshàng piàoliang de yángzhuāng, liǎng ge rén hái ànzhào Táiwān de xíguàn zhǔnbèi le hóngbāo.",
        vietnamese:
          "Tối thứ bảy tuần này em gái Lý Minh Hoa kết hôn, Minh Hoa đặc biệt mời Mã An Đồng và Cao Mỹ Linh cùng đến dự đám cưới, ăn tiệc cưới. Tiệc bắt đầu lúc sáu giờ rưỡi, vì đây là dịp trang trọng nên An Đồng mặc riêng bộ vest, Mỹ Linh cũng diện chiếc váy đẹp, hai người còn chuẩn bị phong bì đỏ theo phong tục Đài Loan.",
      },
      {
        id: "p2",
        hanzi: "他們走進飯店時，門口已經站了不少人。新郎穿著一套白西裝，正微笑著跟客人聊天；新郎的弟弟手裡拿著照相機，忙著幫大家拍照；旁邊穿著紅色禮服的那位女士，就是新郎的媽媽。現場佈置得非常喜氣。",
        pinyin:
          "Tāmen zǒujìn fàndiàn shí, ménkǒu yǐjīng zhàn le bùshǎo rén. Xīnláng chuānzhe yí tào bái xīzhuāng, zhèng wēixiàozhe gēn kèrén liáotiān; xīnláng de dìdi shǒu lǐ názhe zhàoxiàngjī, mángzhe bāng dàjiā pāizhào; pángbiān chuānzhe hóngsè lǐfú de nà wèi nǚshì, jiù shì xīnláng de māma. Xiànchǎng bùzhì de fēicháng xǐqì.",
        vietnamese:
          "Khi họ bước vào khách sạn, ngoài cửa đã đứng rất nhiều người. Chú rể mặc bộ vest trắng, đang mỉm cười trò chuyện với khách; em trai chú rể tay cầm máy ảnh, bận rộn chụp hình giúp mọi người; quý bà mặc lễ phục màu đỏ bên cạnh chính là mẹ chú rể. Không gian buổi tiệc được trang trí vô cùng rộn ràng vui tươi.",
      },
      {
        id: "p3",
        hanzi: "明華向他們介紹台灣的婚禮習俗：結婚前雙方家庭通常會先找一個好日子。喜宴開始後，餐廳裡熱鬧得不得了，桌上擺滿了豐盛的菜。新人和雙方父母一桌一桌地向客人敬酒，大家紛紛舉起杯子，祝福新人「百年好合」、「早生貴子」。",
        pinyin:
          "Mínghuá xiàng tāmen jièshào Táiwān de hūnlǐ xísú: jiéhūn qián shuāngfāng jiātíng tōngcháng huì xiān zhǎo yí ge hǎo rìzi. Xǐyàn kāishǐ hòu, cāntīng lǐ rènào de bùdéliǎo, zhuō shàng bǎimǎn le fēngshèng de cài. Xīnrén hé shuāngfāng fùmǔ yì zhuō yì zhuō de xiàng kèrén jìngjiǔ, dàjiā fēnfēn jǔqǐ bēizi, zhùfú xīnrén \"bǎinián hǎohé\", \"zǎoshēng guìzǐ\".",
        vietnamese:
          "Minh Hoa giới thiệu với họ phong tục cưới hỏi Đài Loan: trước khi kết hôn, hai bên gia đình thường chọn một ngày lành trước. Khi tiệc bắt đầu, trong nhà hàng náo nhiệt vô cùng, trên bàn bày kín các món ăn thịnh soạn. Cô dâu chú rể cùng bố mẹ hai bên đi từng bàn chúc rượu khách, mọi người cùng nâng ly chúc đôi tân hôn \"trăm năm hòa hợp\", \"sớm sinh quý tử\".",
      },
      {
        id: "p4",
        hanzi: "喜宴快結束的時候，新娘換了一套漂亮的禮服，和新郎一起站在門口送客。新娘手裡端著一盤糖果，每位客人離開前都會拿幾顆喜糖，並跟新人合照留念。安同和美玲第一次參加台灣婚禮，覺得既新奇又難忘。",
        pinyin:
          "Xǐyàn kuài jiéshù de shíhou, xīnniáng huàn le yí tào piàoliang de lǐfú, hé xīnláng yìqǐ zhàn zài ménkǒu sòngkè. Xīnniáng shǒu lǐ duānzhe yì pán tángguǒ, měi wèi kèrén líkāi qián dōu huì ná jǐ kē xǐtáng, bìng gēn xīnrén hézhào liúniàn. Āntóng hé Měilíng dì-yī cì cānjiā Táiwān hūnlǐ, juéde jì xīnqí yòu nánwàng.",
        vietnamese:
          "Khi tiệc cưới sắp tàn, cô dâu thay một bộ lễ phục lộng lẫy, cùng chú rể đứng ở cửa tiễn khách. Trên tay cô dâu bưng một đĩa kẹo, mỗi vị khách trước khi ra về đều lấy vài viên kẹo hỷ và chụp ảnh kỷ niệm cùng đôi uyên ương. Lần đầu dự đám cưới Đài Loan, An Đồng và Mỹ Linh thấy vừa mới mẻ vừa khó quên.",
      },
    ],
    newWords: [
      {
        word: "喜酒",
        pinyin: "xǐjiǔ",
        partOfSpeech: "Danh từ",
        meaning: "tiệc cưới (吃喜酒: đi ăn cưới)",
        example: "這個週末我要去吃朋友的喜酒。(Cuối tuần này tôi phải đi ăn tiệc cưới của bạn.)",
      },
      {
        word: "敬酒",
        pinyin: "jìngjiǔ",
        partOfSpeech: "Động từ ly hợp",
        meaning: "mời rượu, chúc rượu",
        example: "新人和父母一桌一桌向客人敬酒。(Cô dâu chú rể và bố mẹ đi từng bàn chúc rượu khách.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý trợ từ trạng thái V + 著 (zhe)",
      detail: "Đặt 著 ngay sau động từ (穿、拿、站、坐、端) để miêu tả trạng thái đang duy trì (đang mặc, đang cầm, đang đứng).",
      correctExample: "新郎穿著白西裝，弟弟拿著照相機。",
      wrongExample: "新郎穿白西裝著，弟弟拿照相機著。",
    },
    trueFalse: [
      { id: "tf-1", statement: "明華邀請安同和美玲去參加他妹妹的婚禮。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 李明華的妹妹結婚，明華特地邀請馬安同和高美玲一起去參加婚禮。" },
      { id: "tf-2", statement: "新郎穿著紅色的西裝站在門口。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 新郎穿著一套白西裝 (vest trắng), còn mẹ chú rể mặc 紅色禮服." },
      { id: "tf-3", statement: "新郎的弟弟拿著照相機幫大家拍照。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 新郎的弟弟手裡拿著照相機，忙著幫大家拍照。" },
      { id: "tf-4", statement: "台灣人結婚前通常不找好日子。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 結婚前雙方家庭通常會先找一個好日子。" },
      { id: "tf-5", statement: "喜宴結束時，新娘拿著糖果在門口送客。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 新娘手裡端著一盤糖果，和新郎一起站在門口送客。" },
    ],
    multipleChoice: [
      { id: "mc-1", question: "安同和美玲參加婚禮前準備了什麼？", options: [{ key: "A", label: "喜糖" }, { key: "B", label: "紅包" }, { key: "C", label: "照相機" }], answer: "B", points: 5 },
      { id: "mc-2", question: "穿著紅色禮服的人是誰？", options: [{ key: "A", label: "新娘的妹妹" }, { key: "B", label: "高美玲" }, { key: "C", label: "新郎的媽媽" }], answer: "C", points: 5 },
      { id: "mc-3", question: "大家敬酒的時候祝福新人什麼？", options: [{ key: "A", label: "一路順風" }, { key: "B", label: "百年好合、早生貴子" }, { key: "C", label: "身體健康" }], answer: "B", points: 5 },
      { id: "mc-4", question: "客人離開前除了跟新人合照，還會做什麼？", options: [{ key: "A", label: "拿幾顆喜糖" }, { key: "B", label: "換一套禮服" }, { key: "C", label: "幫忙擺菜" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "oe-1", question: "安同和美玲走進飯店時，看見門口有哪些人？他們在做什麼？", points: 5, sampleAnswer: "新郎穿著白西裝跟客人聊天，新郎的弟弟拿著照相機拍照，新郎的媽媽穿著紅色禮服。", rubric: "新郎穿白西裝 (2đ) + 弟弟拿照相機 (1.5đ) + 媽媽穿紅色禮服 (1.5đ)." },
      { id: "oe-2", question: "喜宴快結束的時候，新娘做了什麼？", points: 5, sampleAnswer: "新娘換了一套禮服，拿著糖果在門口送客，還跟客人合照。", rubric: "換禮服 (1.5đ) + 拿/端糖果送客 (2đ) + 合照 (1.5đ)." },
      { id: "oe-3", question: "在你的國家，參加婚禮有什麼特別的習俗？", points: 5, note: "Câu hỏi mở: trả lời ít nhất 2 câu.", sampleAnswer: "在越南，大家參加婚禮也會準備紅包送給新人。喜宴上常常有音樂，非常熱鬧。", rubric: "Đúng ngữ pháp (3đ) + miêu tả phong tục rõ ràng (2đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với V + 著 và …得不得了",
    transformABuA: [
      {
        id: "abua-1",
        statement: "Dùng V + 著 miêu tả: chú rể mặc vest trắng, em trai cầm máy ảnh.",
        prefix: "新郎",
        fullPatterns: ["穿著白西裝，弟弟拿著照相機", "穿着白西装，弟弟拿着照相机", "穿著白色西裝，弟弟拿著照相機"],
        partialPatterns: ["穿著", "穿着", "拿著", "拿着"],
        modelAnswer: "新郎穿著白西裝，弟弟拿著照相機。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng cả 穿著 và 拿著 được 5đ; đúng một từ được 3đ.",
      },
      {
        id: "abua-2",
        statement: "Dùng …得不得了 nhấn mạnh: tiệc cưới náo nhiệt vô cùng.",
        prefix: "喜宴",
        fullPatterns: ["熱鬧得不得了", "热闹得不得了"],
        partialPatterns: ["得不得了"],
        modelAnswer: "喜宴熱鬧得不得了。",
        points: 5,
        partialPoints: 3,
        note: "Dùng đúng 熱鬧 + 得不得了 được 5đ.",
      },
    ],
    translations: [
      { id: "tr-1", index: 1, vietnamese: "Minh Hoa mời An Đồng và Mỹ Linh đi ăn tiệc cưới.", modelAnswer: "明華邀請安同和美玲去吃喜酒。", pinyin: "Mínghuá yāoqǐng Āntóng hé Měilíng qù chī xǐjiǔ.", points: 7, criteria: "明華邀請 (3đ) · 去吃喜酒 (4đ)", checks: [{ label: "邀請/請", points: 3, patterns: ["邀請", "邀请", "請", "请"] }, { label: "吃喜酒", points: 4, patterns: ["吃喜酒"] }] },
      { id: "tr-2", index: 2, vietnamese: "Chú rể đang mặc bộ vest trắng, mẹ chú rể đang mặc lễ phục màu đỏ.", modelAnswer: "新郎穿著白西裝，新郎的媽媽穿著紅色禮服。", pinyin: "Xīnláng chuānzhe bái xīzhuāng, xīnláng de māma chuānzhe hóngsè lǐfú.", points: 7, criteria: "穿著白西裝 (3.5đ) · 穿著紅色禮服 (3.5đ)", checks: [{ label: "穿著白西裝", points: 3.5, patterns: ["穿著白西裝", "穿着白西装", "穿著白色西裝", "穿着白色西装"] }, { label: "穿著紅色禮服", points: 3.5, patterns: ["紅色禮服", "红色礼服"] }] },
      { id: "tr-3", index: 3, vietnamese: "Em trai chú rể tay đang cầm máy ảnh giúp mọi người chụp ảnh.", modelAnswer: "新郎的弟弟拿著照相機幫大家拍照。", pinyin: "Xīnláng de dìdi názhe zhàoxiàngjī bāng dàjiā pāizhào.", points: 7, criteria: "拿著照相機 (4đ) · 幫大家拍照 (3đ)", checks: [{ label: "拿著照相機", points: 4, patterns: ["拿著照相機", "拿着照相机", "拿著相機", "拿着相机"] }, { label: "幫大家拍照", points: 3, patterns: ["拍照", "照相"] }] },
      { id: "tr-4", index: 4, vietnamese: "Tiệc cưới bắt đầu rồi, trong nhà hàng náo nhiệt vô cùng.", modelAnswer: "喜宴開始了，餐廳裡熱鬧得不得了。", pinyin: "Xǐyàn kāishǐ le, cāntīng lǐ rènào de bùdéliǎo.", points: 7, criteria: "喜宴開始 (3đ) · 熱鬧得不得了 (4đ)", checks: [{ label: "喜宴開始", points: 3, patterns: ["喜宴開始", "喜宴开始"] }, { label: "熱鬧得不得了", points: 4, patterns: ["熱鬧得不得了", "热闹得不得了"] }] },
      { id: "tr-5", index: 5, vietnamese: "Mọi người chúc đôi tân hôn trăm năm hòa hợp, sớm sinh quý tử.", modelAnswer: "大家祝福新人百年好合、早生貴子。", pinyin: "Dàjiā zhùfú xīnrén bǎinián hǎohé, zǎoshēng guìzǐ.", points: 6, criteria: "祝福新人 (2đ) · 百年好合 (2đ) · 早生貴子 (2đ)", checks: [{ label: "祝福新人", points: 2, patterns: ["祝福", "祝"] }, { label: "百年好合", points: 2, patterns: ["百年好合"] }, { label: "早生貴子", points: 2, patterns: ["早生貴子", "早生贵子"] }] },
      { id: "tr-6", index: 6, vietnamese: "Cô dâu cầm kẹo đứng ở cửa tiễn khách và chụp ảnh chung.", modelAnswer: "新娘拿著糖果站在門口送客，並跟客人合照。", pinyin: "Xīnniáng názhe tángguǒ zhàn zài ménkǒu sòngkè, bìng gēn kèrén hézhào.", points: 6, criteria: "拿著/端著糖果 (2đ) · 站在門口送客 (2đ) · 合照 (2đ)", checks: [{ label: "拿著/端著糖果", points: 2, patterns: ["拿著糖", "拿着糖", "端著糖", "端着糖"] }, { label: "門口送客", points: 2, patterns: ["門口送客", "门口送客", "送客"] }, { label: "合照", points: 2, patterns: ["合照", "拍照"] }] },
    ],
    acceptedAlternatives: [
      "(3) Có thể dùng 相機 thay cho 照相機.",
      "(6) Có thể dùng 端著一盤糖果 thay cho 拿著糖果.",
    ],
    commonMistakes: [
      { wrong: "餐廳裡很熱鬧得不得了", explanation: "Đã dùng 得不得了 (mức độ cực cao) thì không thêm 很 phía trước tính từ.", correct: "餐廳裡熱鬧得不得了。" },
      { wrong: "新郎穿白西裝著", explanation: "Trợ từ 著 phải bám sát ngay sau động từ 穿.", correct: "新郎穿著白西裝。" },
    ],
    aiPromptNote: "Chấm kỹ trợ từ 著 ngay sau động từ và cấu trúc tính từ + 得不得了 (không kèm 很).",
    footerNote: "A2 Bài 5 · Chủ đề tham dự đám cưới, ăn tiệc cưới và phong tục cưới hỏi Đài Loan.",
  },
];
