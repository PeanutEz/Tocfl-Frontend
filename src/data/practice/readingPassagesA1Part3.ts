import type { ReadingPassage } from "./readingPassagesTypes";

export const READING_PASSAGES_A1_PART_3: ReadingPassage[] = [
  // ======================== BÀI 11 ========================
  {
    id: "bai-11",
    label: "Bài 11",
    level: "A1",
    courseTitle: "Lesson 11 · 第十一課",
    title: "第十一課：看房子與租房子",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "白如玉 (Bái Rúyù)",
      "房東林先生 (Lín xiānshēng, chủ nhà)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Từ vựng thuê nhà (客廳、廚房、浴室、套房、房東、房租、熱水器、有線電視)",
      "Biểu thị khoảng cách gần với 走路五分鐘就到了",
      "Trạng thái đã hoàn thành với 已經…了 (已經收到了、習慣了)",
      "Đề nghị giúp đỡ với 可以幫我…嗎 và điều kiện 不過…得自己付錢",
    ],
    paragraphs: [
      {
        id: "b11-p1",
        hanzi: "白如玉去林先生家看房子。房子裡有客廳，廚房在左邊，右邊有浴室。附近有超市和捷運站，走路五分鐘就到了，非常方便。",
        pinyin:
          "Bái Rúyù qù Lín xiānshēng jiā kàn fángzi. Fángzi lǐ yǒu kètīng, chúfáng zài zuǒbiān, yòubiān yǒu yùshì. Fùjìn yǒu chāoshì hàn jiéyùn zhàn, zǒulù wǔ fēnzhōng jiù dào le, fēicháng fāngbiàn.",
        vietnamese:
          "Bạch Như Ngọc đến nhà ông Lâm xem phòng. Trong nhà có phòng khách, nhà bếp ở bên trái, bên phải có phòng tắm. Gần đó có siêu thị và trạm tàu điện ngầm, đi bộ năm phút là tới, rất tiện lợi.",
      },
      {
        id: "b11-p2",
        hanzi: "那裡還有兩間空房間，一間是套房，一間不是。如玉看了可以上網的套房，覺得很不錯，回去想想以後就決定租下來了。",
        pinyin:
          "Nàlǐ hái yǒu liǎng jiān kōng fángjiān, yì jiān shì tàofáng, yì jiān bú shì. Rúyù kàn le kěyǐ shàngwǎng de tàofáng, juéde hěn búcuò, huíqù xiǎngxiang yǐhòu jiù juédìng zū xiàlái le.",
        vietnamese:
          "Ở đó còn hai phòng trống, một phòng là phòng khép kín, một phòng không phải. Như Ngọc xem phòng khép kín có thể lên mạng, thấy rất ổn, về suy nghĩ một chút rồi quyết định thuê luôn.",
      },
      {
        id: "b11-p3",
        hanzi: "住進去以後，如玉打電話給房東，問他收到房租了沒有。房東說已經收到了，也問她住得習慣不習慣。",
        pinyin:
          "Zhù jìnqù yǐhòu, Rúyù dǎ diànhuà gěi fángdōng, wèn tā shōudào fángzū le méiyǒu. Fángdōng shuō yǐjīng shōudào le, yě wèn tā zhù de xíguàn bù xíguàn.",
        vietnamese:
          "Sau khi dọn vào ở, Như Ngọc gọi điện cho chủ nhà hỏi ông đã nhận được tiền thuê nhà chưa. Chủ nhà nói đã nhận được rồi và cũng hỏi cô sống ở đó có quen không.",
      },
      {
        id: "b11-p4",
        hanzi: "如玉說住得很習慣，可是熱水器的水好像不熱。房東答應明天下午兩點來看。另外，如玉想買電視，房東說可以幫她裝有線電視，不過她得自己付錢。",
        pinyin:
          "Rúyù shuō zhù de hěn xíguàn, kěshì rèshuǐqì de shuǐ hǎoxiàng bú rè. Fángdōng dāyìng míngtiān xiàwǔ liǎng diǎn lái kàn. Lìngwài, Rúyù xiǎng mǎi diànshì, fángdōng shuō kěyǐ bāng tā zhuāng yǒuxiàn diànshì, búguò tā děi zìjǐ fù qián.",
        vietnamese:
          "Như Ngọc nói ở rất quen rồi nhưng nước của bình nóng lạnh hình như không nóng. Chủ nhà hẹn 2 giờ chiều mai qua kiểm tra. Ngoài ra, Như Ngọc muốn mua tivi, chủ nhà nói có thể giúp cô lắp truyền hình cáp nhưng cô phải tự trả tiền.",
      },
    ],
    newWords: [
      {
        word: "答應",
        pinyin: "dāyìng",
        partOfSpeech: "Động từ",
        meaning: "đồng ý, nhận lời",
        example: "房東答應明天下午兩點來。(Chủ nhà đồng ý 2 giờ chiều mai sẽ đến.)",
      },
      {
        word: "另外",
        pinyin: "lìngwài",
        partOfSpeech: "Liên từ",
        meaning: "ngoài ra, thêm nữa",
        example: "另外，她還想裝有線電視。(Ngoài ra, cô ấy còn muốn lắp truyền hình cáp.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cách dùng 已經…了",
      detail: "Dùng để nhấn mạnh hành động đã hoàn thành; phủ định dùng 還沒(有) + Động từ (không dùng 已經不).",
      correctExample: "房東已經收到房租了。",
      wrongExample: "房東已經不收到房租了。",
    },
    trueFalse: [
      { id: "b11-tf-1", statement: "這棟房子的廚房在右邊，浴室在左邊。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 廚房在左邊，右邊有浴室." },
      { id: "b11-tf-2", statement: "從房子走路五分鐘就到捷運站。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 走路五分鐘就到了." },
      { id: "b11-tf-3", statement: "如玉租的是可以上網的套房。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 如玉租了可以上網的套房." },
      { id: "b11-tf-4", statement: "房東還沒收到如玉的房租。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 房東說已經收到了." },
      { id: "b11-tf-5", statement: "房東會免費幫如玉付有線電視的錢。", answer: false, points: 3, explanation: "Sai. Đoạn 4: 不過她得自己付錢 (phải tự trả tiền)." },
    ],
    multipleChoice: [
      { id: "b11-mc-1", question: "房子裡還有幾間空房間？", options: [{ key: "A", label: "一間" }, { key: "B", label: "兩間" }, { key: "C", label: "三間" }], answer: "B", points: 5 },
      { id: "b11-mc-2", question: "如玉的房間出了什麼問題？", options: [{ key: "A", label: "不能上網" }, { key: "B", label: "熱水器的水好像不熱" }, { key: "C", label: "冷氣壞了" }], answer: "B", points: 5 },
      { id: "b11-mc-3", question: "房東什麼時候要來如玉家看熱水器？", options: [{ key: "A", label: "今天晚上" }, { key: "B", label: "明天早上" }, { key: "C", label: "明天下午兩點" }], answer: "C", points: 5 },
      { id: "b11-mc-4", question: "關於裝有線電視，房東怎麼說？", options: [{ key: "A", label: "可以裝，如玉得自己付錢" }, { key: "B", label: "不可以裝" }, { key: "C", label: "房東會付錢" }], answer: "A", points: 5 },
    ],
    openEnded: [
      { id: "b11-oe-1", question: "這棟房子附近有什麼？", points: 5, sampleAnswer: "附近有超市和捷運站，走路五分鐘就到了。", rubric: "超市 (2đ) + 捷運站 (2đ) + 方便/走路五分鐘 (1đ)." },
      { id: "b11-oe-2", question: "如玉為什麼打電話給房東？", points: 5, sampleAnswer: "她想問房東收到房租了沒有，也告訴他熱水器的水好像不熱。", rubric: "Nêu được 2 lý do: hỏi tiền nhà và báo bình nóng lạnh (5đ)." },
      { id: "b11-oe-3", question: "你租房子的時候，最在意什麼條件？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我租房子的時候最在意交通方便。我希望附近有超市和捷運站，房間裡可以上網。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng từ vựng bài 11 (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu với 已經…了 và 可以幫我…嗎",
    transformABuA: [
      { id: "b11-tr4-1", statement: "Chủ nhà đã nhận được tiền thuê nhà rồi.", prefix: "房東", fullPatterns: ["已經收到房租了", "已经收到房租了", "已經收到了", "已经收到了"], partialPatterns: ["已經", "已经"], modelAnswer: "房東已經收到房租了。", points: 5, partialPoints: 3, note: "Dùng 已經 + Động từ + 了." },
      { id: "b11-tr4-2", statement: "Xin hỏi có thể giúp tôi lắp truyền hình cáp không?", prefix: "請問", fullPatterns: ["可以幫我裝有線電視嗎", "可以帮我装有线电视吗", "你可以幫我裝有線電視嗎", "你可以帮我装有线电视吗"], partialPatterns: ["幫我裝", "帮我装"], modelAnswer: "請問可以幫我裝有線電視嗎？", points: 5, partialPoints: 3, note: "Cấu trúc nhờ vả lịch sự: 請問可以幫我 + V + 嗎？" },
    ],
    translations: [
      { id: "b11-t1", index: 1, vietnamese: "Đây là phòng khách, nhà bếp ở bên trái, bên phải có phòng tắm.", modelAnswer: "這裡是客廳，廚房在左邊，右邊有浴室。", pinyin: "Zhèlǐ shì kètīng, chúfáng zài zuǒbiān, yòubiān yǒu yùshì.", points: 8, criteria: "客廳 (2đ) · 廚房在左邊 (3đ) · 右邊有浴室 (3đ)", checks: [{ label: "客廳", points: 2, patterns: ["客廳", "客厅"] }, { label: "廚房在左邊", points: 3, patterns: ["廚房在左邊", "厨房在左边"] }, { label: "右邊有浴室", points: 3, patterns: ["右邊有浴室", "右边有浴室", "浴室在右邊", "浴室在右边"] }] },
      { id: "b11-t2", index: 2, vietnamese: "Gần đây có siêu thị và trạm tàu điện ngầm, đi bộ 5 phút là tới.", modelAnswer: "附近有超市和捷運站，走路五分鐘就到了。", pinyin: "Fùjìn yǒu chāoshì hàn jiéyùn zhàn, zǒulù wǔ fēnzhōng jiù dào le.", points: 8, criteria: "超市和捷運站 (4đ) · 走路五分鐘就到了 (4đ)", checks: [{ label: "超市和捷運站", points: 4, patterns: ["超市和捷運站", "超市和捷运站", "超市跟捷運站"] }, { label: "走路五分鐘就到了", points: 4, patterns: ["走路五分鐘就到了", "走路五分钟就到了", "走五分鐘就到了"] }] },
      { id: "b11-t3", index: 3, vietnamese: "Tôi muốn xem phòng khép kín, bên trong có thể lên mạng không?", modelAnswer: "我想看套房，裡面可以上網嗎？", pinyin: "Wǒ xiǎng kàn tàofáng, lǐmiàn kěyǐ shàngwǎng ma?", points: 6, criteria: "看套房 (3đ) · 可以上網嗎 (3đ)", checks: [{ label: "套房", points: 3, patterns: ["套房"] }, { label: "可以上網", points: 3, patterns: ["可以上網", "可以上网", "能上網", "能上网"] }] },
      { id: "b11-t4", index: 4, vietnamese: "Ông đã nhận được tiền thuê nhà của tôi chưa?", modelAnswer: "你收到我的房租了嗎？", pinyin: "Nǐ shōudào wǒ de fángzū le ma?", points: 6, criteria: "收到 (3đ) · 我的房租了嗎 (3đ)", checks: [{ label: "收到", points: 3, patterns: ["收到"] }, { label: "房租", points: 3, patterns: ["房租"] }] },
      { id: "b11-t5", index: 5, vietnamese: "Nước của bình nóng lạnh hình như không nóng.", modelAnswer: "熱水器的水好像不熱。", pinyin: "Rèshuǐqì de shuǐ hǎoxiàng bú rè.", points: 6, criteria: "熱水器 (3đ) · 好像不熱 (3đ)", checks: [{ label: "熱水器", points: 3, patterns: ["熱水器", "热水器"] }, { label: "好像不熱", points: 3, patterns: ["好像不熱", "好像不热"] }] },
      { id: "b11-t6", index: 6, vietnamese: "Có thể lắp truyền hình cáp, nhưng bạn phải tự trả tiền.", modelAnswer: "可以裝有線電視，不過你得自己付錢。", pinyin: "Kěyǐ zhuāng yǒuxiàn diànshì, búguò nǐ děi zìjǐ fù qián.", points: 6, criteria: "裝有線電視 (3đ) · 得自己付錢 (3đ)", checks: [{ label: "有線電視", points: 3, patterns: ["有線電視", "有线电视"] }, { label: "自己付錢", points: 3, patterns: ["自己付錢", "自己付钱"] }] },
    ],
    acceptedAlternatives: [
      "(4) 你收到我的房租了沒有？ cũng hoàn toàn đúng.",
      "(6) Dùng 可是 hoặc 但是 thay 不過 đều đúng.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "你收到我的房租沒有嗎？", explanation: "Không dùng 嗎 chung với 了沒有", correct: "你收到我的房租了嗎？" },
      { wrong: "走路到五分鐘", explanation: "Thời lượng 五分鐘 đặt trước 就到了", correct: "走路五分鐘就到了" },
      { wrong: "我已經不收到房租", explanation: "Phủ định của 已經 là 還沒(有)", correct: "我還沒收到房租" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: phủ định của 已經 là 還沒; thời lượng đứng trước 就到了; không ghép 沒有 với 嗎.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 11 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 12 ========================
  {
    id: "bai-12",
    label: "Bài 12",
    level: "A1",
    courseTitle: "Lesson 12 · 第十二課",
    title: "第十二課：學中文計畫與工作",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "安同 (Āntóng)",
      "田中 (Tiánzhōng)",
      "月美 (Yuèměi)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Trình tự thời gian với 先…，再… (先念一年語言中心，再念四年大學)",
      "Cấu trúc nhấn mạnh 是…的 (是公司替我付的、是什麼時候來的)",
      "Cấu trúc song hành 又要…，又要… (又要上班，又要念書)",
      "Học tập & công việc (獎學金、學費、成績、做生意、回國以後)",
    ],
    paragraphs: [
      {
        id: "b12-p1",
        hanzi: "安同計畫在臺灣學五年的中文。他打算先在語言中心念一年，再念四年大學。雖然需要花不少錢，不過他有獎學金，只要成績好就沒問題。",
        pinyin:
          "Āntóng jìhuà zài Táiwān xué wǔ nián de Zhōngwén. Tā dǎsuàn xiān zài yǔyán zhōngxīn niàn yì nián, zài niàn sì nián dàxué. Suīrán xūyào huā bù shǎo qián, búguò tā yǒu jiǎngxuéjīn, zhǐyào chéngjī hǎo jiù méi wèntí.",
        vietnamese:
          "An Đồng lên kế hoạch học tiếng Trung ở Đài Loan năm năm. Cậu dự định học một năm ở trung tâm ngôn ngữ trước rồi học bốn năm đại học. Tuy cần tốn khá nhiều tiền nhưng cậu có học bổng, chỉ cần thành tích tốt là không sao.",
      },
      {
        id: "b12-p2",
        hanzi: "田中去年來臺灣工作，已經工作一年了。因為他們公司跟臺灣人做生意，老闆希望員工都會說中文，所以田中的學費是公司替他付的。",
        pinyin:
          "Tiánzhōng qùnián lái Táiwān gōngzuò, yǐjīng gōngzuò yì nián le. Yīnwèi tāmen gōngsī gēn Táiwān rén zuò shēngyì, lǎobǎn xīwàng yuángōng dōu huì shuō Zhōngwén, suǒyǐ Tiánzhōng de xuéfèi shì gōngsī tì tā fù de.",
        vietnamese:
          "Điền Trung sang Đài Loan làm việc từ năm ngoái, đã làm được một năm rồi. Vì công ty anh làm ăn với người Đài Loan, ông chủ mong nhân viên đều biết nói tiếng Trung nên học phí của Điền Trung do công ty trả thay.",
      },
      {
        id: "b12-p3",
        hanzi: "公司決定讓田中學兩年中文。田中現在又要上班，又要念書，覺得非常累，可是安同鼓勵他一起加油。",
        pinyin:
          "Gōngsī juédìng ràng Tiánzhōng xué liǎng nián Zhōngwén. Tiánzhōng xiànzài yòu yào shàngbān, yòu yào niànshū, juéde fēicháng lèi, kěshì Āntóng gǔlì tā yìqǐ jiāyóu.",
        vietnamese:
          "Công ty quyết định cho Điền Trung học hai năm tiếng Trung. Hiện tại Điền Trung vừa phải đi làm vừa phải đi học nên thấy rất mệt, nhưng An Đồng động viên anh cùng cố gắng.",
      },
      {
        id: "b12-p4",
        hanzi: "月美回國以後，想找一個有機會說中文的工作。她說要是工作難找，那麼她就再來臺灣學中文，田中聽了非常高興。",
        pinyin:
          "Yuèměi huíguó yǐhòu, xiǎng zhǎo yí ge yǒu jīhuì shuō Zhōngwén de gōngzuò. Tā shuō yàoshì gōngzuò nán zhǎo, nàme tā jiù zài lái Táiwān xué Zhōngwén, Tiánzhōng tīng le fēicháng gāoxìng.",
        vietnamese:
          "Sau khi về nước, Nguyệt Mỹ muốn tìm một công việc có cơ hội nói tiếng Trung. Cô nói nếu công việc khó tìm thì cô sẽ lại sang Đài Loan học tiếng Trung, Điền Trung nghe vậy rất vui.",
      },
    ],
    newWords: [
      {
        word: "員工",
        pinyin: "yuángōng",
        partOfSpeech: "Danh từ",
        meaning: "nhân viên",
        example: "老闆希望員工都會說中文。(Ông chủ mong nhân viên đều biết nói tiếng Trung.)",
      },
      {
        word: "鼓勵",
        pinyin: "gǔlì",
        partOfSpeech: "Động từ",
        meaning: "động viên, khích lệ",
        example: "安同鼓勵田中一起加油。(An Đồng động viên Điền Trung cùng cố gắng.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cấu trúc nhấn mạnh 是…的 và 替",
      detail: "Dùng 是 + Tác nhân + Động từ + 的 để nhấn mạnh ai làm việc gì; 替 nghĩa là \"thay cho\".",
      correctExample: "我的學費是公司替我付的。",
      wrongExample: "我的學費是公司付替我。",
    },
    trueFalse: [
      { id: "b12-tf-1", statement: "安同打算先念一年語言中心，再念四年大學。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 先在語言中心念一年，再念四年大學." },
      { id: "b12-tf-2", statement: "安同沒有獎學金，得自己花很多錢。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 不過他有獎學金." },
      { id: "b12-tf-3", statement: "田中的學費是他的公司替他付的。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 田中的學費是公司替他付的." },
      { id: "b12-tf-4", statement: "田中覺得現在的生活非常輕鬆。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 又要上班，又要念書，覺得非常累." },
      { id: "b12-tf-5", statement: "月美回國以後想找有機會說中文的工作。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 想找一個有機會說中文的工作." },
    ],
    multipleChoice: [
      { id: "b12-mc-1", question: "安同計畫在臺灣學幾年中文？", options: [{ key: "A", label: "一年" }, { key: "B", label: "兩年" }, { key: "C", label: "五年" }], answer: "C", points: 5 },
      { id: "b12-mc-2", question: "為什麼田中的公司要替他付學費？", options: [{ key: "A", label: "因為公司跟臺灣人做生意，希望員工會說中文" }, { key: "B", label: "因為田中成績很好" }, { key: "C", label: "因為田中要念大學" }], answer: "A", points: 5 },
      { id: "b12-mc-3", question: "田中已經在臺灣工作多久了？", options: [{ key: "A", label: "半年" }, { key: "B", label: "一年" }, { key: "C", label: "兩年" }], answer: "B", points: 5 },
      { id: "b12-mc-4", question: "要是回國後工作難找，月美打算怎麼辦？", options: [{ key: "A", label: "換別的語言" }, { key: "B", label: "去日本工作" }, { key: "C", label: "再來臺灣學中文" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "b12-oe-1", question: "為什麼田中覺得現在很累？", points: 5, sampleAnswer: "因為他又要上班，又要念書，所以覺得很累。", rubric: "又要上班 (2đ) + 又要念書 (3đ)." },
      { id: "b12-oe-2", question: "安同要是成績不好，會怎麼樣？", points: 5, sampleAnswer: "要是成績不好，就沒有獎學金了。", rubric: "要是…就… (2đ) + 沒有獎學金了 (3đ)." },
      { id: "b12-oe-3", question: "你為什麼學中文？以後有什麼計畫？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我想找有機會說中文的工作，所以我很努力學中文。我計畫明年考TOCFL。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 計畫 / 工作 / 說中文 (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu với 先…再… và 又要…又要…",
    transformABuA: [
      { id: "b12-tr4-1", statement: "Học trung tâm ngôn ngữ 1 năm trước, rồi học đại học 4 năm.", prefix: "我", fullPatterns: ["先念一年語言中心，再念四年大學", "先在語言中心念一年，再念四年大學", "先在语言中心念一年，再念四年大学", "先念一年语言中心，再念四年大学"], partialPatterns: ["先", "再念四年大學", "再念四年大学"], modelAnswer: "我先在語言中心念一年，再念四年大學。", points: 5, partialPoints: 3, note: "Dùng cặp 先…，再… diễn tả thứ tự hành động." },
      { id: "b12-tr4-2", statement: "Tôi vừa phải đi làm, vừa phải đi học.", prefix: "我", fullPatterns: ["又要上班，又要念書", "又要上班，又要念书", "又要上班又要念書", "又要上班又要念书"], partialPatterns: ["又要上班", "又要念書", "又要念书"], modelAnswer: "我又要上班，又要念書。", points: 5, partialPoints: 3, note: "Dùng 又要 A，又要 B khi đồng thời phải làm hai việc." },
    ],
    translations: [
      { id: "b12-t1", index: 1, vietnamese: "Bạn lên kế hoạch học tiếng Trung ở Đài Loan bao lâu?", modelAnswer: "你計畫在臺灣學多久的中文？", pinyin: "Nǐ jìhuà zài Táiwān xué duō jiǔ de Zhōngwén?", points: 6, criteria: "計畫 (2đ) · 在臺灣 (2đ) · 學多久 (2đ)", checks: [{ label: "計畫", points: 2, patterns: ["計畫", "计划"] }, { label: "在臺灣", points: 2, patterns: ["在臺灣", "在台灣", "在台湾"] }, { label: "多久", points: 2, patterns: ["多久"] }] },
      { id: "b12-t2", index: 2, vietnamese: "Nếu thành tích không tốt thì sẽ không có học bổng nữa.", modelAnswer: "要是成績不好，就沒有獎學金了。", pinyin: "Yàoshì chéngjī bù hǎo, jiù méiyǒu jiǎngxuéjīn le.", points: 8, criteria: "要是成績不好 (4đ) · 就沒獎學金了 (4đ)", checks: [{ label: "成績不好", points: 4, patterns: ["成績不好", "成绩不好"] }, { label: "獎學金", points: 4, patterns: ["獎學金", "奖学金"] }] },
      { id: "b12-t3", index: 3, vietnamese: "Học phí của tôi là công ty trả thay cho tôi.", modelAnswer: "我的學費是公司替我付的。", pinyin: "Wǒ de xuéfèi shì gōngsī tì wǒ fù de.", points: 8, criteria: "學費 (2đ) · 是…的 (3đ) · 替我付 (3đ)", checks: [{ label: "學費", points: 2, patterns: ["學費", "学费"] }, { label: "替我付", points: 3, patterns: ["替我付", "幫我付", "帮我付"] }, { label: "是…的", points: 3, patterns: ["是公司"] }] },
      { id: "b12-t4", index: 4, vietnamese: "Tôi vừa phải đi làm vừa phải đi học, thật sự rất mệt.", modelAnswer: "我又要上班，又要念書，真的很累。", pinyin: "Wǒ yòu yào shàngbān, yòu yào niànshū, zhēnde hěn lèi.", points: 6, criteria: "又要…又要… (4đ) · 很累 (2đ)", checks: [{ label: "又要上班", points: 2, patterns: ["又要上班"] }, { label: "又要念書", points: 2, patterns: ["又要念書", "又要念书", "又要讀書", "又要读书"] }, { label: "很累", points: 2, patterns: ["很累"] }] },
      { id: "b12-t5", index: 5, vietnamese: "Vì công ty chúng tôi làm ăn với người Đài Loan.", modelAnswer: "因為我們公司跟臺灣人做生意。", pinyin: "Yīnwèi wǒmen gōngsī gēn Táiwān rén zuò shēngyì.", points: 6, criteria: "跟臺灣人 (3đ) · 做生意 (3đ)", checks: [{ label: "跟臺灣人", points: 3, patterns: ["跟臺灣人", "跟台灣人", "跟台湾人", "和臺灣人", "和台湾人"] }, { label: "做生意", points: 3, patterns: ["做生意"] }] },
      { id: "b12-t6", index: 6, vietnamese: "Sau khi về nước, tôi muốn tìm một công việc có cơ hội nói tiếng Trung.", modelAnswer: "回國以後，我想找一個有機會說中文的工作。", pinyin: "Huíguó yǐhòu, wǒ xiǎng zhǎo yí ge yǒu jīhuì shuō Zhōngwén de gōngzuò.", points: 6, criteria: "回國以後 (2đ) · 有機會說中文的工作 (4đ)", checks: [{ label: "回國以後", points: 2, patterns: ["回國以後", "回国以后"] }, { label: "說中文的工作", points: 4, patterns: ["說中文的工作", "说中文的工作"] }] },
    ],
    acceptedAlternatives: [
      "(3) 幫我付 thay cho 替我付 vẫn tự nhiên.",
      "(6) 找個有機會說中文的工作 (lược 一) hoàn toàn đúng.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "以後回國", explanation: "以後 đứng sau động từ/cụm thời gian (回國以後)", correct: "回國以後" },
      { wrong: "公司付替我學費", explanation: "Giới từ 替我 đứng trước động từ 付", correct: "公司替我付學費" },
      { wrong: "工作有機會說中文", explanation: "Định ngữ 有機會說中文的 phải đứng trước danh từ 工作", correct: "有機會說中文的工作" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: 回國以後 đặt 以後 ở sau; 替我 đứng trước 付; định ngữ đứng trước 工作.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 12 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 13 ========================
  {
    id: "bai-13",
    label: "Bài 13",
    level: "A1",
    courseTitle: "Lesson 13 · 第十三課",
    title: "第十三課：過生日",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "怡君 (Yíjūn)",
      "安同 (Āntóng)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Cấu trúc hành động nối tiếp 一…，就… (一下課，就去學校找你)",
      "Từ vựng văn hóa sinh nhật Đài Loan (過生日、禮物、豬腳麵線、傳統、生日蛋糕)",
      "Đại từ nghi vấn phiếm chỉ 什麼都… (我什麼都吃)",
      "Câu chúc sinh nhật (祝你生日快樂、萬事如意、心想事成)",
    ],
    paragraphs: [
      {
        id: "b13-p1",
        hanzi: "怡君剛從臺東回來，就打電話給安同，因為明天是安同的生日。安同最近太忙了，自己都忘了，聽到怡君還記得，他非常感動。",
        pinyin:
          "Yíjūn gāng cóng Táidōng huílái, jiù dǎ diànhuà gěi Āntóng, yīnwèi míngtiān shì Āntóng de shēngrì. Āntóng zuìjìn tài máng le, zìjǐ dōu wàng le, tīngdào Yíjūn hái jìdé, tā fēicháng gǎndòng.",
        vietnamese:
          "Di Quân vừa từ Đài Đông trở về liền gọi điện cho An Đồng vì ngày mai là sinh nhật của cậu. An Đồng dạo này bận quá nên tự mình cũng quên mất, nghe Di Quân vẫn còn nhớ thì cậu vô cùng cảm động.",
      },
      {
        id: "b13-p2",
        hanzi: "以前語言交換的時候，安同很熱心教怡君西班牙文，所以怡君想請安同吃晚飯，給他過生日。怡君說她明天一下課，就去學校門口找他，大概五點左右見面。",
        pinyin:
          "Yǐqián yǔyán jiāohuàn de shíhòu, Āntóng hěn rèxīn jiāo Yíjūn Xībānyáwén, suǒyǐ Yíjūn xiǎng qǐng Āntóng chī wǎnfàn, gěi tā guò shēngrì. Yíjūn shuō tā míngtiān yí xiàkè, jiù qù xuéxiào ménkǒu zhǎo tā, dàgài wǔ diǎn zuǒyòu jiànmiàn.",
        vietnamese:
          "Trước đây lúc trao đổi ngôn ngữ, An Đồng rất nhiệt tình dạy Di Quân tiếng Tây Ban Nha nên Di Quân muốn mời An Đồng ăn tối tổ chức sinh nhật. Di Quân nói ngày mai vừa tan học sẽ đến cổng trường tìm cậu, gặp nhau khoảng 5 giờ.",
      },
      {
        id: "b13-p3",
        hanzi: "隔天晚上，怡君帶安同到一家有名的餐廳，還送給他一份禮物。安同什麼都吃，怡君已經先訂了臺灣傳統的豬腳麵線和蛋，讓安同體驗一下。",
        pinyin:
          "Gétiān wǎnshàng, Yíjūn dài Āntóng dào yì jiā yǒumíng de cāntīng, hái sòng gěi tā yí fèn lǐwù. Āntóng shénme dōu chī, Yíjūn yǐjīng xiān dìng le Táiwān chuántǒng de zhūjiǎo miànxiàn hàn dàn, ràng Āntóng tǐyàn yíxià.",
        vietnamese:
          "Tối hôm sau, Di Quân đưa An Đồng đến một nhà hàng nổi tiếng và còn tặng cậu một món quà. An Đồng ăn gì cũng được, Di Quân đã đặt trước món mì chân giò và trứng truyền thống của Đài Loan để cậu trải nghiệm.",
      },
      {
        id: "b13-p4",
        hanzi: "怡君告訴安同，現在大部分年輕人過生日不吃豬腳麵線了，而是吃生日蛋糕。所以她今天也訂了一個蛋糕，並祝安同生日快樂、萬事如意、心想事成。",
        pinyin:
          "Yíjūn gàosù Āntóng, xiànzài dàbùfèn niánqīng rén guò shēngrì bù chī zhūjiǎo miànxiàn le, érshì chī shēngrì dàngāo. Suǒyǐ tā jīntiān yě dìng le yí ge dàngāo, bìng zhù Āntóng shēngrì kuàilè, wàn shì rúyì, xīn xiǎng shì chéng.",
        vietnamese:
          "Di Quân nói với An Đồng rằng hiện nay phần lớn người trẻ đón sinh nhật không ăn mì chân giò nữa mà ăn bánh kem. Vì vậy hôm nay cô cũng đặt một chiếc bánh kem và chúc An Đồng sinh nhật vui vẻ, vạn sự như ý, tâm tưởng sự thành.",
      },
    ],
    newWords: [
      {
        word: "感動",
        pinyin: "gǎndòng",
        partOfSpeech: "Tính từ / Động từ",
        meaning: "cảm động",
        example: "安同聽到朋友還記得生日，非常感動。(An Đồng nghe bạn vẫn nhớ sinh nhật thì rất cảm động.)",
      },
      {
        word: "體驗",
        pinyin: "tǐyàn",
        partOfSpeech: "Động từ",
        meaning: "trải nghiệm",
        example: "怡君讓安同體驗臺灣的傳統。(Di Quân cho An Đồng trải nghiệm truyền thống Đài Loan.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý cấu trúc 一…，就…",
      detail: "Diễn tả hai hành động xảy ra nối tiếp ngay lập tức: vừa làm A liền làm B.",
      correctExample: "我一下課，就去學校找你。",
      wrongExample: "我下課一，就去學校找你。",
    },
    trueFalse: [
      { id: "b13-tf-1", statement: "怡君剛從花蓮回來。", answer: false, points: 3, explanation: "Sai. Đoạn 1: 怡君剛從臺東回來 (Đài Đông)." },
      { id: "b13-tf-2", statement: "安同以前教過怡君西班牙文。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 語言交換的時候，安同很熱心教怡君西班牙文." },
      { id: "b13-tf-3", statement: "他們約下午五點左右在學校門口見面。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 去學校門口找他，大概五點左右見面." },
      { id: "b13-tf-4", statement: "臺灣傳統上過生日吃豬腳麵線和蛋。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 臺灣傳統的豬腳麵線和蛋." },
      { id: "b13-tf-5", statement: "現在大部分臺灣年輕人過生日不吃蛋糕。", answer: false, points: 3, explanation: "Sai. Đoạn 4: Phần lớn người trẻ bây giờ ăn bánh kem (吃生日蛋糕)." },
    ],
    multipleChoice: [
      { id: "b13-mc-1", question: "為什麼安同忘了自己的生日？", options: [{ key: "A", label: "因為最近太忙了" }, { key: "B", label: "因為他去旅行了" }, { key: "C", label: "因為他生病了" }], answer: "A", points: 5 },
      { id: "b13-mc-2", question: "怡君給安同準備了什麼？", options: [{ key: "A", label: "只有禮物" }, { key: "B", label: "禮物、豬腳麵線和生日蛋糕" }, { key: "C", label: "只有牛肉麵" }], answer: "B", points: 5 },
      { id: "b13-mc-3", question: "安同有沒有不吃的東西？", options: [{ key: "A", label: "他不吃蛋" }, { key: "B", label: "他什麼都吃" }, { key: "C", label: "他不吃蛋糕" }], answer: "B", points: 5 },
      { id: "b13-mc-4", question: "哪一句是生日祝福語？", options: [{ key: "A", label: "好久不見" }, { key: "B", label: "哪裡，哪裡" }, { key: "C", label: "祝你生日快樂、心想事成" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "b13-oe-1", question: "明天怡君什麼時候去學校找安同？", points: 5, sampleAnswer: "她明天一下課就去學校找安同，大概五點左右。", rubric: "一下課就去 (3đ) + 五點左右 (2đ)." },
      { id: "b13-oe-2", question: "臺灣人傳統上和現在過生日吃什麼不同？", points: 5, sampleAnswer: "傳統上吃豬腳麵線和蛋，現在大部分年輕人吃生日蛋糕。", rubric: "傳統吃豬腳麵線和蛋 (2đ) + 現在吃蛋糕 (3đ)." },
      { id: "b13-oe-3", question: "你過生日的時候通常怎麼過？吃什麼？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我過生日的時候，常跟家人和朋友一起吃晚飯。我們也會吃一個生日蛋糕。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 過生日 / 蛋糕 (1đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu với 一…就… và 什麼都…",
    transformABuA: [
      { id: "b13-tr4-1", statement: "Ngày mai tôi vừa tan học liền đi tìm bạn.", prefix: "明天我", fullPatterns: ["一下課就去找你", "一下课就去找你", "一下課，就去找你", "一下课，就去找你"], partialPatterns: ["一下課就", "一下课就"], modelAnswer: "明天我一下課，就去找你。", points: 5, partialPoints: 3, note: "Đặt 一 trước động từ 下課 và 就 ở vế sau." },
      { id: "b13-tr4-2", statement: "Tôi ăn gì cũng được (gì cũng ăn).", prefix: "我", fullPatterns: ["什麼都吃", "什么都吃"], partialPatterns: ["什麼都", "什么都"], modelAnswer: "我什麼都吃。", points: 5, partialPoints: 3, note: "Cấu trúc 什麼 + 都 + Động từ diễn tả \"cái gì cũng…\"." },
    ],
    translations: [
      { id: "b13-t1", index: 1, vietnamese: "Lâu rồi không gặp, tôi vừa từ Đài Đông về.", modelAnswer: "好久不見，我剛從臺東回來。", pinyin: "Hǎo jiǔ bú jiàn, wǒ gāng cóng Táidōng huílái.", points: 6, criteria: "好久不見 (2đ) · 剛從臺東回來 (4đ)", checks: [{ label: "好久不見", points: 2, patterns: ["好久不見", "好久不见"] }, { label: "剛從臺東回來", points: 4, patterns: ["剛從臺東回來", "刚从台东回来", "從臺東回來", "从台东回来"] }] },
      { id: "b13-t2", index: 2, vietnamese: "Ngày mai tôi muốn mời bạn ăn tối, tổ chức sinh nhật cho bạn.", modelAnswer: "明天我想請你吃晚飯，給你過生日。", pinyin: "Míngtiān wǒ xiǎng qǐng nǐ chī wǎnfàn, gěi nǐ guò shēngrì.", points: 8, criteria: "請你吃晚飯 (4đ) · 給你過生日 (4đ)", checks: [{ label: "請你吃晚飯", points: 4, patterns: ["請你吃晚飯", "请你吃晚饭", "請你吃飯"] }, { label: "過生日", points: 4, patterns: ["過生日", "过生日"] }] },
      { id: "b13-t3", index: 3, vietnamese: "Ngày mai tôi vừa tan học liền đến cổng trường tìm bạn.", modelAnswer: "明天我一下課，就去學校門口找你。", pinyin: "Míngtiān wǒ yí xiàkè, jiù qù xuéxiào ménkǒu zhǎo nǐ.", points: 8, criteria: "一下課就 (4đ) · 學校門口找你 (4đ)", checks: [{ label: "一下課就", points: 4, patterns: ["一下課，就", "一下課就", "一下课，就", "一下课就"] }, { label: "學校門口", points: 4, patterns: ["學校門口", "学校门口"] }] },
      { id: "b13-t4", index: 4, vietnamese: "Đây là món quà tôi tặng bạn.", modelAnswer: "這是我給你的禮物。", pinyin: "Zhè shì wǒ gěi nǐ de lǐwù.", points: 6, criteria: "這是我給你的 (3đ) · 禮物 (3đ)", checks: [{ label: "給你的", points: 3, patterns: ["給你的", "给你的", "送你的", "送給你的"] }, { label: "禮物", points: 3, patterns: ["禮物", "礼物"] }] },
      { id: "b13-t5", index: 5, vietnamese: "Tôi ăn gì cũng được.", modelAnswer: "我什麼都吃。", pinyin: "Wǒ shénme dōu chī.", points: 6, criteria: "什麼 (3đ) · 都吃 (3đ)", checks: [{ label: "什麼都吃", points: 6, patterns: ["什麼都吃", "什么都吃"] }] },
      { id: "b13-t6", index: 6, vietnamese: "Chúc bạn sinh nhật vui vẻ, vạn sự như ý!", modelAnswer: "祝你生日快樂、萬事如意！", pinyin: "Zhù nǐ shēngrì kuàilè, wàn shì rúyì!", points: 6, criteria: "祝你生日快樂 (3đ) · 萬事如意 (3đ)", checks: [{ label: "祝你生日快樂", points: 3, patterns: ["祝你生日快樂", "祝你生日快乐"] }, { label: "萬事如意", points: 3, patterns: ["萬事如意", "万事如意"] }] },
    ],
    acceptedAlternatives: [
      "(4) 這是我送給你的禮物 cũng hoàn toàn tự nhiên.",
      "(6) Thêm 心想事成 vẫn đúng trọn điểm.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "我吃什麼都", explanation: "什麼都 phải đặt trước động từ 吃", correct: "我什麼都吃" },
      { wrong: "我下課就一去找你", explanation: "一 phải đứng ngay trước động từ thứ nhất (一下課)", correct: "我一下課就去找你" },
      { wrong: "禮物我給你", explanation: "Định ngữ 我給你的 phải đặt trước danh từ 禮物", correct: "我給你的禮物" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: 什麼都 đứng trước động từ; cấu trúc 一 + V1 + 就 + V2; định ngữ đứng trước 禮物.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 13 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 14 ========================
  {
    id: "bai-14",
    label: "Bài 14",
    level: "A1",
    courseTitle: "Lesson 14 · 第十四課",
    title: "第十四課：天氣與颱風",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "如玉 (Rúyù)",
      "明華 (Mínghuá)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Từ vựng thời tiết & bốn mùa (風、下雪、滑雪、春天、夏天、秋天、冬天、颱風、傘)",
      "So sánh mức độ cao hơn với 比…更… (這次的颱風比上次的更大)",
      "So sánh phủ định 沒有…那麼… (沒有上次的那麼可怕)",
      "Hành động sắp xảy ra 快要…了 (颱風快要來了、新年快到了)",
    ],
    paragraphs: [
      {
        id: "b14-p1",
        hanzi: "今天外面風很大，如玉覺得今天比昨天冷。明華告訴她，臺灣只有很高的山像玉山才會下雪；如玉說美國每年差不多十二月開始下雪，下雪的時候她常去山上滑雪。",
        pinyin:
          "Jīntiān wàimiàn fēng hěn dà, Rúyù juéde jīntiān bǐ zuótiān lěng. Mínghuá gàosù tā, Táiwān zhǐyǒu hěn gāo de shān xiàng Yùshān cái huì xiàxuě; Rúyù shuō Měiguó měi nián chàbùduō shí'èr yuè kāishǐ xiàxuě, xiàxuě de shíhòu tā cháng qù shānshàng huáxuě.",
        vietnamese:
          "Hôm nay bên ngoài gió rất lớn, Như Ngọc cảm thấy hôm nay lạnh hơn hôm qua. Minh Hoa nói với cô rằng ở Đài Loan chỉ những ngọn núi rất cao như Ngọc Sơn mới có tuyết rơi; Như Ngọc kể ở Mỹ mỗi năm khoảng tháng 12 bắt đầu có tuyết, khi tuyết rơi cô thường lên núi trượt tuyết.",
      },
      {
        id: "b14-p2",
        hanzi: "明華怕冷，比較喜歡舒服的春天。去年五月他在紐約玩了兩個星期，風景非常美。如玉在臺灣住了半年多，有點想家，她打算十二月底回美國看父母，一月五號再回來。",
        pinyin:
          "Mínghuá pà lěng, bǐjiào xǐhuān shūfú de chūntiān. Qùnián wǔ yuè tā zài Niǔyuē wán le liǎng ge xīngqí, fēngjǐng fēicháng měi. Rúyù zài Táiwān zhù le bàn nián duō, yǒudiǎn xiǎng jiā, tā dǎsuàn shí'èr yuè dǐ huí Měiguó kàn fùmǔ, yí yuè wǔ hào zài huílái.",
        vietnamese:
          "Minh Hoa sợ lạnh nên thích mùa xuân dễ chịu hơn. Tháng 5 năm ngoái cậu chơi ở New York hai tuần, phong cảnh rất đẹp. Như Ngọc sống ở Đài Loan hơn nửa năm nên hơi nhớ nhà, cô định cuối tháng 12 về Mỹ thăm bố mẹ và ngày 5 tháng 1 sẽ quay lại.",
      },
      {
        id: "b14-p3",
        hanzi: "臺灣每年夏天都有颱風。今天雨下得很大，如玉忘了帶傘。明華說颱風快要來了，颱風來的時候風和雨都很大，哪裡都濕濕的，做什麼都很不方便。",
        pinyin:
          "Táiwān měi nián xiàtiān dōu yǒu táifēng. Jīntiān yǔ xià de hěn dà, Rúyù wàng le dài sǎn. Mínghuá shuō táifēng kuàiyào lái le, táifēng lái de shíhòu fēng hàn yǔ dōu hěn dà, nǎlǐ dōu shīshī de, zuò shénme dōu hěn bù fāngbiàn.",
        vietnamese:
          "Ở Đài Loan mùa hè nào cũng có bão. Hôm nay mưa rất to mà Như Ngọc lại quên mang ô. Minh Hoa nói bão sắp đến rồi, lúc bão tới gió mưa đều rất lớn, đâu đâu cũng ướt nhẹp, làm gì cũng bất tiện.",
      },
      {
        id: "b14-p4",
        hanzi: "電視新聞說這次的颱風會比上次的更大，請大家多小心。如玉希望這次的沒有上次的那麼可怕。後來雨停了，如玉謝謝明華借她傘，高興地回家了。",
        pinyin:
          "Diànshì xīnwén shuō zhè cì de táifēng huì bǐ shàng cì de gèng dà, qǐng dàjiā duō xiǎoxīn. Rúyù xīwàng zhè cì de méiyǒu shàng cì de nàme kěpà. Hòulái yǔ tíng le, Rúyù xièxie Mínghuá jiè tā sǎn, gāoxìng de huíjiā le.",
        vietnamese:
          "Tin tức truyền hình nói cơn bão lần này sẽ lớn hơn lần trước, nhắc mọi người cẩn thận. Như Ngọc hy vọng lần này không đáng sợ như lần trước. Sau đó mưa tạnh, Như Ngọc cảm ơn Minh Hoa đã cho mượn ô rồi vui vẻ về nhà.",
      },
    ],
    newWords: [
      {
        word: "只有…才…",
        pinyin: "zhǐyǒu…cái…",
        partOfSpeech: "Cặp liên từ",
        meaning: "chỉ có… mới…",
        example: "臺灣只有很高的山才會下雪。(Ở Đài Loan chỉ núi rất cao mới có tuyết rơi.)",
      },
      {
        word: "後來",
        pinyin: "hòulái",
        partOfSpeech: "Danh từ chỉ thời gian",
        meaning: "sau đó, về sau",
        example: "後來雨停了，她就回家了。(Sau đó mưa tạnh, cô ấy liền về nhà.)",
      },
    ],
    grammarTip: {
      title: "Phân biệt 比…更… và 沒有…那麼…",
      detail: "A 比 B 更 + Tính từ (A còn … hơn B); A 沒有 B 那麼 + Tính từ (A không … bằng B).",
      correctExample: "這次的颱風比上次的更大。",
      wrongExample: "這次的颱風比上次的很大。",
    },
    trueFalse: [
      { id: "b14-tf-1", statement: "如玉覺得今天比昨天冷。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 如玉覺得今天比昨天冷." },
      { id: "b14-tf-2", statement: "明華最喜歡冬天，因為他喜歡滑雪。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 明華怕冷，比較喜歡春天." },
      { id: "b14-tf-3", statement: "如玉打算十二月底回美國看父母。", answer: true, points: 3, explanation: "Đúng. Đoạn 2: 打算十二月底回美國看父母." },
      { id: "b14-tf-4", statement: "臺灣每年冬天都有颱風。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 臺灣每年夏天都有颱風 (mùa hè)." },
      { id: "b14-tf-5", statement: "電視新聞說這次的颱風會比上次的更大。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 這次的颱風會比上次的更大." },
    ],
    multipleChoice: [
      { id: "b14-mc-1", question: "在臺灣哪裡常下雪？", options: [{ key: "A", label: "臺南" }, { key: "B", label: "玉山" }, { key: "C", label: "貓空" }], answer: "B", points: 5 },
      { id: "b14-mc-2", question: "如玉打算什麼時候回臺灣？", options: [{ key: "A", label: "十二月底" }, { key: "B", label: "一月五號" }, { key: "C", label: "明年秋天" }], answer: "B", points: 5 },
      { id: "b14-mc-3", question: "為什麼如玉今天沒帶傘？", options: [{ key: "A", label: "因為她沒有傘" }, { key: "B", label: "因為她忘了帶" }, { key: "C", label: "因為沒下雨" }], answer: "B", points: 5 },
      { id: "b14-mc-4", question: "明華想明年秋天去美國做什麼？", options: [{ key: "A", label: "滑雪" }, { key: "B", label: "看紅葉" }, { key: "C", label: "看海" }], answer: "B", points: 5 },
    ],
    openEnded: [
      { id: "b14-oe-1", question: "颱風來的時候，天氣怎麼樣？", points: 5, sampleAnswer: "颱風來的時候，風和雨都很大，哪裡都濕濕的，很不方便。", rubric: "風和雨都很大 (3đ) + 濕濕的/不方便 (2đ)." },
      { id: "b14-oe-2", question: "如玉對這次的颱風有什麼希望？", points: 5, sampleAnswer: "她希望這次的颱風沒有上次的那麼可怕。", rubric: "希望 (1đ) + 沒有上次的那麼可怕 (4đ)." },
      { id: "b14-oe-3", question: "你最喜歡哪個季節？為什麼？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我最喜歡秋天。因為秋天的天氣很舒服，不太冷也不太熱。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + nêu mùa và thời tiết (1đ)." },
    ],
    transformTitle: "Bài 4 · Hoàn thành câu với 快要…了 và 沒有…那麼…",
    transformABuA: [
      { id: "b14-tr4-1", statement: "Bão sắp đến rồi.", prefix: "颱風", fullPatterns: ["快要來了", "快要来了", "快來了", "快来了"], partialPatterns: ["快要", "來了", "来了"], modelAnswer: "颱風快要來了。", points: 5, partialPoints: 3, note: "Dùng 快要 + Động từ + 了 để diễn tả sự việc sắp xảy ra." },
      { id: "b14-tr4-2", statement: "Hy vọng cơn bão lần này không đáng sợ như lần trước.", prefix: "希望這次的颱風", fullPatterns: ["沒有上次的那麼可怕", "没有上次的那么可怕", "沒有上次那麼可怕", "没有上次那么可怕"], partialPatterns: ["沒有上次", "没有上次"], modelAnswer: "希望這次的颱風沒有上次的那麼可怕。", points: 5, partialPoints: 3, note: "Cấu trúc A 沒有 B 那麼 + Tính từ." },
    ],
    translations: [
      { id: "b14-t1", index: 1, vietnamese: "Hôm nay lạnh hơn hôm qua.", modelAnswer: "今天比昨天冷。", pinyin: "Jīntiān bǐ zuótiān lěng.", points: 6, criteria: "今天 (2đ) · 比昨天 (2đ) · 冷 (2đ)", checks: [{ label: "今天", points: 2, patterns: ["今天"] }, { label: "比昨天", points: 2, patterns: ["比昨天"] }, { label: "冷", points: 2, patterns: ["冷"] }] },
      { id: "b14-t2", index: 2, vietnamese: "Tôi sợ lạnh, tôi thích mùa xuân hơn.", modelAnswer: "我怕冷，我比較喜歡春天。", pinyin: "Wǒ pà lěng, wǒ bǐjiào xǐhuān chūntiān.", points: 6, criteria: "怕冷 (2đ) · 比較喜歡春天 (4đ)", checks: [{ label: "怕冷", points: 2, patterns: ["怕冷"] }, { label: "喜歡春天", points: 4, patterns: ["喜歡春天", "喜欢春天"] }] },
      { id: "b14-t3", index: 3, vietnamese: "Mưa lớn thế này, sao bạn không mang ô?", modelAnswer: "雨下得這麼大，你怎麼沒帶傘？", pinyin: "Yǔ xià de zhème dà, nǐ zěnme méi dài sǎn?", points: 8, criteria: "雨下得這麼大 (4đ) · 怎麼沒帶傘 (4đ)", checks: [{ label: "雨下得這麼大", points: 4, patterns: ["雨下得這麼大", "雨下得这么大", "下得這麼大"] }, { label: "沒帶傘", points: 4, patterns: ["沒帶傘", "没带伞"] }] },
      { id: "b14-t4", index: 4, vietnamese: "Bão sắp đến rồi, xin mọi người cẩn thận.", modelAnswer: "颱風快要來了，請大家多小心。", pinyin: "Táifēng kuàiyào lái le, qǐng dàjiā duō xiǎoxīn.", points: 6, criteria: "颱風快要來了 (3đ) · 請大家小心 (3đ)", checks: [{ label: "颱風快要來了", points: 3, patterns: ["颱風快要來了", "台风快要来了", "颱風快來了", "台风快来了"] }, { label: "小心", points: 3, patterns: ["小心"] }] },
      { id: "b14-t5", index: 5, vietnamese: "Tin tức tivi nói cơn bão lần này sẽ lớn hơn lần trước.", modelAnswer: "電視新聞說這次的颱風會比上次的更大。", pinyin: "Diànshì xīnwén shuō zhè cì de táifēng huì bǐ shàng cì de gèng dà.", points: 8, criteria: "電視新聞 (3đ) · 比上次更大 (5đ)", checks: [{ label: "電視新聞", points: 3, patterns: ["電視新聞", "电视新闻", "新聞", "新闻"] }, { label: "比上次", points: 5, patterns: ["比上次的更大", "比上次更大", "比上次大"] }] },
      { id: "b14-t6", index: 6, vietnamese: "Mưa tạnh rồi, cảm ơn chiếc ô của bạn.", modelAnswer: "雨停了，謝謝你的傘。", pinyin: "Yǔ tíng le, xièxie nǐ de sǎn.", points: 6, criteria: "雨停了 (3đ) · 謝謝你的傘 (3đ)", checks: [{ label: "雨停了", points: 3, patterns: ["雨停了"] }, { label: "謝謝你的傘", points: 3, patterns: ["謝謝你的傘", "谢谢你的伞"] }] },
    ],
    acceptedAlternatives: [
      "(4) 颱風快來了 = 颱風快要來了.",
      "(5) 比上次大 hoặc 比上次更大 đều đúng.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "今天比昨天很冷", explanation: "Câu so sánh 比 không dùng 很, có thể dùng 更 hoặc 冷得多", correct: "今天比昨天冷" },
      { wrong: "你怎麼不帶傘？", explanation: "Hỏi nguyên nhân thực tế đã không mang dùng 沒帶傘", correct: "你怎麼沒帶傘？" },
      { wrong: "下大雨得這麼", explanation: "Bổ ngữ trạng thái với 雨 là 雨下得這麼大", correct: "雨下得這麼大" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: câu 比 không dùng 很; sự việc đã xảy ra phủ định bằng 沒; 雨下得這麼大.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 14 – Maomi Chinese Dictionary (TOCFL A1).",
  },

  // ======================== BÀI 15 ========================
  {
    id: "bai-15",
    label: "Bài 15",
    level: "A1",
    courseTitle: "Lesson 15 · 第十五課",
    title: "第十五課：生病與看醫生",
    subtitle: "Đoạn văn đọc hiểu + Bài tập dịch Việt → Trung",
    characters: [
      "白如玉 (Bái Rúyù)",
      "安同 (Āntóng)",
      "醫生 (yīshēng, bác sĩ)",
    ],
    duration: "25–30 phút",
    maxScore: 100,
    objectives: [
      "Từ vựng khám bệnh & triệu chứng (流鼻水、頭痛、發炎、發燒、感冒、肚子不舒服、吐)",
      "Câu chữ 把 (回去把藥吃了) và câu mệnh lệnh phủ định 別 (最好都別吃)",
      "Lời khuyên sức khỏe (多喝水、多休息、早一點睡覺、藥局、健康保險)",
      "So sánh mức độ vượt trội với 比…好得多 (臉色比早上好得多)",
    ],
    paragraphs: [
      {
        id: "b15-p1",
        hanzi: "白如玉這四、五天一直流鼻水，頭很痛，胃口很差，什麼東西都不想吃，所以她去看醫生。醫生檢查以後說她喉嚨有一點發炎，也有一點發燒，是感冒了。",
        pinyin:
          "Bái Rúyù zhè sì, wǔ tiān yìzhí liú bíshuǐ, tóu hěn tòng, wèikǒu hěn chà, shénme dōngxi dōu bù xiǎng chī, suǒyǐ tā qù kàn yīshēng. Yīshēng jiǎnchá yǐhòu shuō tā hóulóng yǒu yìdiǎn fāyán, yě yǒu yìdiǎn fāshāo, shì gǎnmào le.",
        vietnamese:
          "Bạch Như Ngọc suốt bốn, năm ngày nay cứ chảy nước mũi, đau đầu, ăn uống kém và chẳng muốn ăn gì nên cô đi khám bác sĩ. Bác sĩ khám xong nói cổ họng cô hơi viêm, lại hơi sốt nhẹ, là bị cảm cúm rồi.",
      },
      {
        id: "b15-p2",
        hanzi: "醫生叫她到藥局拿藥，回去把藥吃了，還要多喝水、多休息、早一點睡覺，很快就會好。",
        pinyin:
          "Yīshēng jiào tā dào yàojú ná yào, huíqù bǎ yào chī le, hái yào duō hē shuǐ, duō xiūxí, zǎo yìdiǎn shuìjiào, hěn kuài jiù huì hǎo.",
        vietnamese:
          "Bác sĩ bảo cô đến hiệu thuốc lấy thuốc, về nhà uống thuốc, còn phải uống nhiều nước, nghỉ ngơi nhiều và ngủ sớm một chút thì sẽ rất nhanh khỏi.",
      },
      {
        id: "b15-p3",
        hanzi: "另一天，安同的臉色很難看。他昨天晚上肚子很不舒服，吃了東西就吐，吐了好幾次。因為安同在臺灣沒有健康保險，他不想去醫院，只想去藥局買藥，回家休息。",
        pinyin:
          "Lìng yì tiān, Āntóng de liǎnsè hěn nánkàn. Tā zuótiān wǎnshàng dùzi hěn bù shūfú, chī le dōngxi jiù tù, tù le hǎo jǐ cì. Yīnwèi Āntóng zài Táiwān méiyǒu jiànkāng bǎoxiǎn, tā bù xiǎng qù yīyuàn, zhǐ xiǎng qù yàojú mǎi yào, huíjiā xiūxí.",
        vietnamese:
          "Một hôm khác, sắc mặt An Đồng rất kém. Tối qua bụng cậu rất khó chịu, cứ ăn gì vào là nôn, nôn mấy lần liền. Vì An Đồng không có bảo hiểm y tế ở Đài Loan nên cậu không muốn đến bệnh viện, chỉ muốn ra hiệu thuốc mua thuốc rồi về nhà nghỉ.",
      },
      {
        id: "b15-p4",
        hanzi: "如玉幫安同跟老師請假，也提醒他油的、冰的東西最好都別吃。安同吃了一包藥、睡了幾個小時以後，臉色比早上好得多了。",
        pinyin:
          "Rúyù bāng Āntóng gēn lǎoshī qǐngjià, yě tíxǐng tā yóu de, bīng de dōngxi zuìhǎo dōu bié chī. Āntóng chī le yì bāo yào, shuì le jǐ ge xiǎoshí yǐhòu, liǎnsè bǐ zǎoshàng hǎo de duō le.",
        vietnamese:
          "Như Ngọc xin nghỉ giúp An Đồng với thầy giáo, đồng thời nhắc cậu tốt nhất đừng ăn đồ dầu mỡ và đồ lạnh. Sau khi An Đồng uống một gói thuốc và ngủ vài tiếng, sắc mặt đã tốt hơn buổi sáng nhiều rồi.",
      },
    ],
    newWords: [
      {
        word: "檢查",
        pinyin: "jiǎnchá",
        partOfSpeech: "Động từ",
        meaning: "kiểm tra, khám",
        example: "醫生檢查以後說她是感冒了。(Bác sĩ khám xong nói cô ấy bị cảm cúm.)",
      },
      {
        word: "請假",
        pinyin: "qǐngjià",
        partOfSpeech: "Động từ ly hợp",
        meaning: "xin nghỉ phép",
        example: "如玉幫安同跟老師請假。(Như Ngọc xin nghỉ giúp An Đồng với thầy giáo.)",
      },
    ],
    grammarTip: {
      title: "Lưu ý câu chữ 把 và câu khuyên ngăn 別",
      detail: "把 + Tân ngữ + Động từ + Thành phần khác (把藥吃了); 別 + Động từ nghĩa là \"đừng làm gì\" (別吃冰的東西).",
      correctExample: "回去把藥吃了，冰的東西都別吃。",
      wrongExample: "回去把藥吃，冰的東西都沒吃。",
    },
    trueFalse: [
      { id: "b15-tf-1", statement: "如玉喉嚨有一點發炎，也有一點發燒。", answer: true, points: 3, explanation: "Đúng. Đoạn 1: 喉嚨有一點發炎，也有一點發燒." },
      { id: "b15-tf-2", statement: "醫生說如玉不用吃藥，多喝水就好。", answer: false, points: 3, explanation: "Sai. Đoạn 2: 醫生叫她到藥局拿藥，回去把藥吃了." },
      { id: "b15-tf-3", statement: "安同昨天晚上肚子不舒服，還吐了好幾次。", answer: true, points: 3, explanation: "Đúng. Đoạn 3: 肚子很不舒服，吃了東西就吐，吐了好幾次." },
      { id: "b15-tf-4", statement: "安同在臺灣有健康保險。", answer: false, points: 3, explanation: "Sai. Đoạn 3: 安同在臺灣沒有健康保險." },
      { id: "b15-tf-5", statement: "安同吃藥、睡覺以後，臉色比早上好得多了。", answer: true, points: 3, explanation: "Đúng. Đoạn 4: 臉色比早上好得多了." },
    ],
    multipleChoice: [
      { id: "b15-mc-1", question: "如玉生了什麼病？", options: [{ key: "A", label: "感冒" }, { key: "B", label: "肚子痛" }, { key: "C", label: "腳痛" }], answer: "A", points: 5 },
      { id: "b15-mc-2", question: "醫生叫如玉去哪裡拿藥？", options: [{ key: "A", label: "超商" }, { key: "B", label: "藥局" }, { key: "C", label: "學校" }], answer: "B", points: 5 },
      { id: "b15-mc-3", question: "安同為什麼不想去醫院看病？", options: [{ key: "A", label: "因為他沒時間" }, { key: "B", label: "因為他在臺灣沒有健康保險" }, { key: "C", label: "因為醫院太遠" }], answer: "B", points: 5 },
      { id: "b15-mc-4", question: "如玉提醒安同最好別吃什麼東西？", options: [{ key: "A", label: "水果和青菜" }, { key: "B", label: "熱茶和湯" }, { key: "C", label: "油的、冰的東西" }], answer: "C", points: 5 },
    ],
    openEnded: [
      { id: "b15-oe-1", question: "醫生叫如玉回家以後做什麼？", points: 5, sampleAnswer: "回去把藥吃了，多喝水、多休息、早一點睡覺。", rubric: "Nêu đúng từ 3 lời khuyên trở lên (5đ)." },
      { id: "b15-oe-2", question: "如玉幫安同跟老師說了什麼？", points: 5, sampleAnswer: "她幫安同跟老師請假，說安同生病了，不能上課。", rubric: "請假 / 生病了 / 不能上課 (5đ)." },
      { id: "b15-oe-3", question: "你生病的時候，平常怎麼照顧自己？", points: 5, note: "Câu hỏi mở: viết ít nhất 2 câu.", sampleAnswer: "我生病的時候，會去看醫生、吃藥。我也會多喝水、多休息。", rubric: "Đúng ngữ pháp (3đ) + có từ 2 câu trở lên (1đ) + dùng 看醫生/吃藥/休息 (1đ)." },
    ],
    transformTitle: "Bài 4 · Viết câu chữ 把 và câu khuyên ngăn với 別",
    transformABuA: [
      { id: "b15-tr4-1", statement: "Về nhà uống hết thuốc đi (dùng 把).", prefix: "回去", fullPatterns: ["把藥吃了", "把药吃了"], partialPatterns: ["把藥", "把药"], modelAnswer: "回去把藥吃了。", points: 5, partialPoints: 3, note: "Câu chữ 把 cần có 了 sau động từ 吃 để biểu thị hoàn thành." },
      { id: "b15-tr4-2", statement: "Đồ dầu mỡ, đồ lạnh tốt nhất đều đừng ăn.", prefix: "油的、冰的東西", fullPatterns: ["最好都別吃", "最好都别吃", "都別吃", "都别吃"], partialPatterns: ["別吃", "别吃"], modelAnswer: "油的、冰的東西最好都別吃。", points: 5, partialPoints: 3, note: "Dùng 別 + Động từ để khuyên ngăn." },
    ],
    translations: [
      { id: "b15-t1", index: 1, vietnamese: "Tôi cứ chảy nước mũi suốt, đầu rất đau.", modelAnswer: "我一直流鼻水，頭很痛。", pinyin: "Wǒ yìzhí liú bíshuǐ, tóu hěn tòng.", points: 6, criteria: "一直流鼻水 (4đ) · 頭很痛 (2đ)", checks: [{ label: "一直流鼻水", points: 4, patterns: ["一直流鼻水", "流鼻水"] }, { label: "頭很痛", points: 2, patterns: ["頭很痛", "头很痛", "頭痛", "头痛"] }] },
      { id: "b15-t2", index: 2, vietnamese: "Cổ họng bạn hơi viêm, bị cảm cúm rồi.", modelAnswer: "你喉嚨有一點發炎，是感冒了。", pinyin: "Nǐ hóulóng yǒu yìdiǎn fāyán, shì gǎnmào le.", points: 8, criteria: "喉嚨有一點發炎 (4đ) · 感冒了 (4đ)", checks: [{ label: "喉嚨發炎", points: 4, patterns: ["喉嚨有一點發炎", "喉咙有一点发炎", "喉嚨發炎", "喉咙发炎"] }, { label: "感冒", points: 4, patterns: ["感冒"] }] },
      { id: "b15-t3", index: 3, vietnamese: "Về nhà uống thuốc, uống nhiều nước, nghỉ ngơi nhiều.", modelAnswer: "回去把藥吃了，多喝水，多休息。", pinyin: "Huíqù bǎ yào chī le, duō hē shuǐ, duō xiūxí.", points: 8, criteria: "把藥吃了 (4đ) · 多喝水多休息 (4đ)", checks: [{ label: "把藥吃了", points: 4, patterns: ["把藥吃了", "把药吃了", "吃藥", "吃药"] }, { label: "多喝水多休息", points: 4, patterns: ["多喝水", "多休息"] }] },
      { id: "b15-t4", index: 4, vietnamese: "Tôi không có bảo hiểm y tế ở Đài Loan.", modelAnswer: "我在臺灣沒有健康保險。", pinyin: "Wǒ zài Táiwān méiyǒu jiànkāng bǎoxiǎn.", points: 6, criteria: "在臺灣沒有 (2đ) · 健康保險 (4đ)", checks: [{ label: "在臺灣沒有", points: 2, patterns: ["在臺灣沒有", "在台灣沒有", "在台湾没有"] }, { label: "健康保險", points: 4, patterns: ["健康保險", "健康保险"] }] },
      { id: "b15-t5", index: 5, vietnamese: "Đồ dầu mỡ, đồ lạnh tốt nhất đều đừng ăn.", modelAnswer: "油的、冰的東西最好都別吃。", pinyin: "Yóu de, bīng de dōngxi zuìhǎo dōu bié chī.", points: 6, criteria: "油的冰的東西 (3đ) · 最好都別吃 (3đ)", checks: [{ label: "油的冰的", points: 3, patterns: ["油的、冰的", "油的冰的", "油的和冰的"] }, { label: "別吃", points: 3, patterns: ["別吃", "别吃"] }] },
      { id: "b15-t6", index: 6, vietnamese: "Bây giờ sắc mặt bạn tốt hơn buổi sáng nhiều rồi.", modelAnswer: "現在你臉色比早上好得多了。", pinyin: "Xiànzài nǐ liǎnsè bǐ zǎoshàng hǎo de duō le.", points: 6, criteria: "臉色 (2đ) · 比早上好得多了 (4đ)", checks: [{ label: "臉色", points: 2, patterns: ["臉色", "脸色"] }, { label: "比早上好得多", points: 4, patterns: ["比早上好得多", "比早上好很多"] }] },
    ],
    acceptedAlternatives: [
      "(3) 回去吃藥，多喝水、多休息 cũng đúng ý (dùng 把藥吃了 chuẩn bài hơn).",
      "(6) 比早上好多了 = 比早上好得多了.",
      "Chấp nhận chữ giản thể; thiếu dấu câu không trừ điểm.",
    ],
    commonMistakes: [
      { wrong: "回去把藥吃", explanation: "Câu chữ 把 không kết thúc bằng động từ đơn lẻ, cần thêm 了", correct: "回去把藥吃了" },
      { wrong: "喝多水、休息多", explanation: "Phó từ 多 (nhiều) đặt trước động từ (多喝水、多休息)", correct: "多喝水、多休息" },
      { wrong: "比早上很好", explanation: "Câu so sánh 比 dùng 好得多 / 好多了, không dùng 很好", correct: "比早上好得多了" },
    ],
    aiPromptNote: "Lưu ý lỗi hay gặp: câu 把 cần 了 sau động từ (把藥吃了); 多 đặt trước động từ (多喝水); câu 比 dùng 好得多.",
    footerNote: "Biên soạn dựa trên Hội thoại Bài 15 – Maomi Chinese Dictionary (TOCFL A1).",
  },
];
