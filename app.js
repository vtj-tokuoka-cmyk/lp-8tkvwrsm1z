/* =========================================================================
   澤村友里 LP  共通スクリプト
   言語切替 / ヘッダー・フッターの共通描画 / スクロール演出
   ========================================================================= */

/* ---------- UI文言（3言語） ---------- */
const UI = {
  /* 共通 */
  name:        { ja: "澤村 友里",  en: "Yuri Sawamura", vi: "Yuri Sawamura" },
  nameSur:     { ja: "澤村",       en: "Yuri",          vi: "Yuri" },
  nameGiven:   { ja: "友里",       en: "Sawamura",      vi: "Sawamura" },

  /* ナビ */
  navHome:     { ja: "トップ",       en: "Home",      vi: "Trang chủ" },
  navProfile:  { ja: "プロフィール", en: "Profile",   vi: "Hồ sơ" },
  navLecture:  { ja: "講演実績",     en: "Speaking",  vi: "Diễn thuyết" },
  navBlog:     { ja: "ブログ",       en: "Blog",      vi: "Blog" },
  navGallery:  { ja: "ギャラリー",   en: "Gallery",   vi: "Thư viện ảnh" },
  navGroup:    { ja: "グループ",     en: "Group",     vi: "Tập đoàn" },
  navContact:  { ja: "お問い合わせ", en: "Contact",   vi: "Liên hệ" },
  navCta:      { ja: "講演の相談をする", en: "Enquire about a talk", vi: "Trao đổi về diễn thuyết" },

  /* ヒーロー */
  scroll:      { ja: "SCROLL", en: "SCROLL", vi: "SCROLL" },

  /* 数字 */
  statTalks:   { ja: "これまでの登壇", en: "Talks delivered", vi: "Buổi đã diễn thuyết" },
  statSince:   { ja: "学生起業から",   en: "Founded as a student", vi: "Khởi nghiệp sinh viên" },
  statGroup:   { ja: "教育実績（ベトナム人材）", en: "Trained (Vietnamese talent)", vi: "Đã đào tạo (nhân lực Việt)" },
  statLang:    { ja: "受入れ支援した事業所（九州各県）", en: "Client workplaces across Kyushu", vi: "Cơ sở đã hỗ trợ tại Kyushu" },
  unitTimes:   { ja: "回",  en: "",  vi: "" },
  unitYear:    { ja: "年",   en: "",   vi: "" },
  unitCorp:    { ja: "名", en: "",   vi: "" },
  unitLang:    { ja: "", en: "",   vi: "" },

  /* セクション見出し */
  secTopics:   { ja: "講演テーマ",         en: "Speaking Topics",  vi: "Chủ đề diễn thuyết" },
  secTopicsLead:{ ja: "ご要望に応じて、対象や時間に合わせて構成します。下記以外のテーマもご相談ください。",
                  en: "Each talk is shaped around your audience and time slot. Other topics can be arranged on request.",
                  vi: "Mỗi buổi nói chuyện được thiết kế theo đối tượng và thời lượng. Các chủ đề khác xin vui lòng trao đổi." },
  secLecture:  { ja: "講演・出演の実績",   en: "Speaking History",  vi: "Hoạt động diễn thuyết" },
  secUpcoming: { ja: "開催予定",           en: "Upcoming",          vi: "Sắp diễn ra" },
  secPast:     { ja: "これまでの登壇",     en: "Past appearances",  vi: "Đã diễn ra" },
  secProfile:  { ja: "澤村友里について",   en: "About Yuri Sawamura", vi: "Về Yuri Sawamura" },
  secStory:    { ja: "歩み",               en: "Journey",           vi: "Hành trình" },
  secKodawari: { ja: "澤村友里のこだわり", en: "What I Insist On",  vi: "Điều tôi luôn giữ" },
  secGroup:    { ja: "グループ体制",       en: "Our Group",         vi: "Tập đoàn" },
  secGroupLead:{ ja: "日本とベトナムにまたがる3法人と、それを支える関連サービス。各サイトへは下のカードから移動できます。",
                 en: "Three entities across Japan and Vietnam, plus the services that support them. Follow any card to its own site.",
                 vi: "Ba pháp nhân tại Nhật và Việt Nam, cùng các dịch vụ liên quan. Nhấn vào thẻ để đến trang riêng." },
  secServices: { ja: "関連サービス",       en: "Related Services",  vi: "Dịch vụ liên quan" },
  secBlog:     { ja: "ブログ",             en: "Blog",              vi: "Blog" },
  secGallery:  { ja: "フォトギャラリー",   en: "Photo Gallery",     vi: "Thư viện ảnh" },
  secAlbums:   { ja: "写真集・フォト集",   en: "Photo Books",       vi: "Bộ ảnh" },
  secContact:  { ja: "お問い合わせ",       en: "Contact",           vi: "Liên hệ" },
  secIndex:    { ja: "目次",               en: "Contents",          vi: "Mục lục" },

  /* ボタン */
  moreLecture: { ja: "講演実績をすべて見る", en: "View all speaking history", vi: "Xem tất cả hoạt động" },
  moreBlog:    { ja: "ブログをすべて見る",   en: "Read all posts",            vi: "Xem tất cả bài viết" },
  moreGallery: { ja: "ギャラリーをすべて見る", en: "View full gallery",       vi: "Xem toàn bộ thư viện" },
  visitSite:   { ja: "サイトを見る",         en: "Visit site",                vi: "Xem trang" },
  btnApply:    { ja: "申し込む",             en: "Register",                  vi: "Đăng ký" },
  btnSite:     { ja: "イベントHP",           en: "Event website",             vi: "Trang sự kiện" },
  btnFlyer:    { ja: "チラシを見る",         en: "View flyer",                vi: "Xem tờ rơi" },
  openFull:    { ja: "原寸で開く",           en: "Open full size",            vi: "Mở kích thước gốc" },
  regClosed:   { ja: "申込受付は終了しました", en: "Registration closed",     vi: "Đã hết hạn đăng ký" },
  lblHost:     { ja: "主催",                 en: "Host",                      vi: "Đơn vị tổ chức" },
  lblVenue:    { ja: "会場",                 en: "Venue",                     vi: "Địa điểm" },
  lblAudience: { ja: "対象",                 en: "Audience",                  vi: "Đối tượng" },
  lblTime:     { ja: "時間",                 en: "Time",                      vi: "Thời gian" },
  lblFee:      { ja: "参加費",               en: "Fee",                       vi: "Phí tham dự" },
  lblDeadline: { ja: "申込締切",             en: "Register by",               vi: "Hạn đăng ký" },
  viewAlbum:   { ja: "写真集を見る",         en: "View photo book",           vi: "Xem bộ ảnh" },
  readMore:    { ja: "続きを読む",           en: "Read more",                 vi: "Đọc tiếp" },
  backToList:  { ja: "← 一覧にもどる",       en: "← Back to list",            vi: "← Quay lại danh sách" },
  preparing:   { ja: "準備中",               en: "Coming soon",               vi: "Đang chuẩn bị" },

  /* フォーム */
  formLead:    { ja: "講演・MC・その他のご相談は、こちらのフォームからお送りください。内容を確認のうえ、2〜3営業日以内にご返信いたします。",
                 en: "Please use the form below for speaking, MC or any other enquiry. We usually reply within two to three business days.",
                 vi: "Vui lòng dùng biểu mẫu dưới đây cho mọi yêu cầu. Chúng tôi thường phản hồi trong 2–3 ngày làm việc." },
  fType:       { ja: "ご依頼の種類", en: "Type of enquiry",  vi: "Loại yêu cầu" },
  fName:       { ja: "お名前",       en: "Your name",        vi: "Họ và tên" },
  fCompany:    { ja: "会社・団体名", en: "Organisation",     vi: "Tổ chức" },
  fEmail:      { ja: "メールアドレス", en: "Email",          vi: "Email" },
  fTel:        { ja: "お電話番号",   en: "Phone",            vi: "Số điện thoại" },
  fDate:       { ja: "開催予定日",   en: "Event date",       vi: "Ngày tổ chức" },
  fPlace:      { ja: "開催場所",     en: "Location",         vi: "Địa điểm" },
  fBody:       { ja: "ご相談内容",   en: "Your message",     vi: "Nội dung" },
  fBodyPh:     { ja: "対象者・人数・ご予算・ご希望のテーマなど、決まっている範囲でお書きください。",
                 en: "Audience, headcount, budget, preferred topic — whatever you already know.",
                 vi: "Đối tượng, số lượng, ngân sách, chủ đề mong muốn — những gì đã xác định." },
  fRequired:   { ja: "必須",   en: "required", vi: "bắt buộc" },
  fOptional:   { ja: "任意",   en: "optional", vi: "tùy chọn" },
  fSubmit:     { ja: "この内容で送信する", en: "Send enquiry", vi: "Gửi yêu cầu" },
  fSending:    { ja: "送信中…", en: "Sending…", vi: "Đang gửi…" },
  fDone:       { ja: "送信しました。ありがとうございます。<br>2〜3営業日以内にご返信いたします。",
                 en: "Thank you — your message has been sent.<br>We will reply within two to three business days.",
                 vi: "Cảm ơn bạn — tin nhắn đã được gửi.<br>Chúng tôi sẽ phản hồi trong 2–3 ngày làm việc." },
  fError:      { ja: "送信に失敗しました。お手数ですが、お電話またはメールでご連絡ください。",
                 en: "Sending failed. Please contact us by phone or email instead.",
                 vi: "Gửi thất bại. Vui lòng liên hệ qua điện thoại hoặc email." },
  fMailFall:   { ja: "メールソフトが開きます。そのまま送信してください。",
                 en: "Your mail app will open — please send the message from there.",
                 vi: "Ứng dụng email sẽ mở ra — vui lòng gửi từ đó." },
  orPhone:     { ja: "お急ぎの場合はお電話でも承ります", en: "For urgent enquiries, please call", vi: "Trường hợp gấp, xin gọi điện" },

  /* サンプル注意書き */
  sampleNote:  { ja: "※ 表示中のデータはサンプルです。data.js を書き換えると実際の内容に差し替わります。",
                 en: "Note: the entries shown are sample data. Edit data.js to replace them.",
                 vi: "Lưu ý: dữ liệu hiển thị là mẫu. Hãy chỉnh sửa data.js để thay thế." },

  /* フッター */
  ftTagline:   { ja: "日本とベトナムをつなぐ架け橋となり、日越両国100年先の未来のために行動する。",
                 en: "Be the bridge between Japan and Vietnam, and act for the next hundred years of both countries.",
                 vi: "Trở thành cầu nối Nhật – Việt, hành động vì tương lai 100 năm tới của hai nước." },
  ftMenu:      { ja: "メニュー",   en: "Menu",     vi: "Menu" },
  ftGroupSite: { ja: "グループサイト", en: "Group sites", vi: "Trang của tập đoàn" },
  ftSns:       { ja: "SNS",        en: "Social",   vi: "Mạng xã hội" },

  /* 追加セクション */
  navSns:      { ja: "SNS・動画",  en: "Social & Video", vi: "Mạng XH & Video" },
  secPackage:  { ja: "講演パッケージ", en: "Speaking Packages", vi: "Gói diễn thuyết" },
  secPackageLead:{ ja: "ご依頼の目的に合わせて、4つの形をご用意しています。ここにない形でもご相談ください。",
                   en: "Four formats to match your purpose. Other arrangements can be discussed.",
                   vi: "Bốn hình thức theo mục đích của bạn. Các hình thức khác xin vui lòng trao đổi." },
  secSteps:    { ja: "ご依頼の流れ", en: "How to Book", vi: "Quy trình đặt lịch" },
  secStepsLead:{ ja: "はじめてのご依頼でも迷わないよう、お問い合わせから当日まで6つのステップでご案内します。",
                 en: "Six steps from first enquiry to the day itself, so first-time organisers never feel lost.",
                 vi: "Sáu bước từ khi liên hệ đến ngày diễn ra, để bạn không bối rối." },
  secMedia:    { ja: "メディア出演", en: "In the Media", vi: "Truyền thông" },
  secSpeaker:  { ja: "講師情報", en: "Speaker Information", vi: "Thông tin diễn giả" },
  secSpeakerLead:{ ja: "ご検討にあたって必要な情報をまとめました。記載のない条件もご相談ください。",
                   en: "The practical details you need in order to decide. Other arrangements can be discussed.",
                   vi: "Thông tin thực tế cần cho quyết định của bạn. Điều kiện khác xin trao đổi." },
  secBio:      { ja: "略歴", en: "Biography", vi: "Tiểu sử" },
  secVideo:    { ja: "最新の動画", en: "Latest Video", vi: "Video mới nhất" },
  secVideoLead:{ ja: "YouTubeチャンネルの最新回をそのまま再生できます。",
                 en: "Play the latest episode from the YouTube channel right here.",
                 vi: "Xem tập mới nhất từ kênh YouTube ngay tại đây." },
  secPickup:   { ja: "ピックアップ動画", en: "Featured Videos", vi: "Video nổi bật" },

  /* ボタン・ラベル */
  perTime:     { ja: "所要時間", en: "Duration", vi: "Thời lượng" },
  included:    { ja: "含まれるもの", en: "What's included", vi: "Bao gồm" },
  bestFor:     { ja: "こんな場面に", en: "Best for", vi: "Phù hợp với" },
  quoteOnly:   { ja: "個別お見積り", en: "Quoted individually", vi: "Báo giá riêng" },
  popular:     { ja: "いちばん多いご依頼", en: "Most requested", vi: "Được yêu cầu nhiều nhất" },
  forWhom:     { ja: "こんな方へ", en: "For", vi: "Dành cho" },
  askThis:     { ja: "このテーマで相談する", en: "Enquire about this topic", vi: "Hỏi về chủ đề này" },
  pickPackage: { ja: "このパッケージで相談する", en: "Enquire about this package", vi: "Hỏi về gói này" },
  moreSns:     { ja: "SNS・動画をすべて見る", en: "See all social and video", vi: "Xem tất cả mạng xã hội & video" },
  secLectureInfo:{ ja: "講演のご依頼", en: "Speaking Engagements", vi: "Mời diễn thuyết" },
  secLectureInfoLead:{ ja: "テーマ・パッケージ・ご依頼の流れ・これまでの登壇は、専用ページにまとめています。",
                       en: "Topics, packages, how to book and past appearances are all gathered on the dedicated page.",
                       vi: "Chủ đề, gói dịch vụ, quy trình và hoạt động đã qua đều được tập hợp ở trang riêng." },
  teaserTopics:  { ja: "話せるテーマ",   en: "Topics",   vi: "Chủ đề" },
  teaserPacks:   { ja: "講演パッケージ", en: "Packages", vi: "Gói dịch vụ" },
  teaserSteps:   { ja: "ご依頼の流れ",   en: "How to book", vi: "Quy trình" },
  teaserRecent:  { ja: "直近の登壇",     en: "Recent appearances", vi: "Hoạt động gần đây" },
  moreLecDetail: { ja: "講演依頼の詳細を見る", en: "See full speaking details", vi: "Xem chi tiết diễn thuyết" },
  moreProfile:   { ja: "略歴・歩みをすべて見る", en: "Full biography and journey", vi: "Xem toàn bộ tiểu sử" },
  secThemes:     { ja: "お話しできるテーマ", en: "Topics I speak on", vi: "Chủ đề tôi có thể chia sẻ" },
  secMediaMini:  { ja: "メディア出演", en: "In the media", vi: "Truyền thông" },
  watchOnYt:   { ja: "YouTubeで見る", en: "Watch on YouTube", vi: "Xem trên YouTube" },
  followUs:    { ja: "フォローする", en: "Follow", vi: "Theo dõi" },
  watchVideo:  { ja: "動画を見る", en: "Watch", vi: "Xem video" },
  readArticle: { ja: "記事を読む", en: "Read", vi: "Đọc bài" },
  chipAll:     { ja: "すべて", en: "All", vi: "Tất cả" },
  ctaTitle:    { ja: "講演・MCのご相談を<br>お待ちしています。",
                 en: "Planning an event?<br>Let's talk.",
                 vi: "Rất mong nhận được<br>sự trao đổi từ bạn." },
  ctaLead:     { ja: "テーマ・時間・ご予算はご相談に応じます。まずはお気軽にお問い合わせください。",
                 en: "Topic, length and budget are all negotiable. Please get in touch.",
                 vi: "Chủ đề, thời lượng và ngân sách đều có thể trao đổi. Xin vui lòng liên hệ." },
  secAccounts: { ja: "各SNSのご紹介", en: "My Accounts", vi: "Các tài khoản" },
  secAccountsLead: { ja: "それぞれ発信している内容がちがいます。目的に合わせてフォローしてください。",
                 en: "Each account carries different content — follow whichever fits your interest.",
                 vi: "Mỗi tài khoản có nội dung khác nhau — hãy theo dõi kênh phù hợp với bạn." },
  langMenu:    { ja: "表示言語", en: "Language", vi: "Ngôn ngữ" },
  autoNote:    { ja: "中文・Français・한국어 はAIによる自動翻訳です。",
                 en: "Chinese, French and Korean are machine-translated by AI.",
                 vi: "Tiếng Trung, tiếng Pháp và tiếng Hàn được dịch tự động bằng AI." },
  navStory: { ja: "素顔", en: "Her Story", vi: "Chân dung" },
  secFaces: { ja: "素顔の澤村友里", en: "Yuri, Up Close", vi: "Chân dung Yuri" },
  secFacesLead: { ja: "学生起業家、女性起業家、キャリアウーマン、そして働く母。4つの顔から、澤村友里をご紹介します。", en: "Student founder, woman entrepreneur, career woman and working mother — four sides of Yuri Sawamura.", vi: "Khởi nghiệp sinh viên, nữ doanh nhân, phụ nữ sự nghiệp và người mẹ đi làm — bốn góc nhìn về Yuri Sawamura." },
  moreStory: { ja: "素顔のページを見る", en: "Read her story", vi: "Xem chân dung" },
  secWords: { ja: "大切にしていることば", en: "Words she lives by", vi: "Những câu nói cô trân trọng" },
  secQA: { ja: "10の質問", en: "Ten questions", vi: "10 câu hỏi" },
  secDream: { ja: "これからの夢", en: "What comes next", vi: "Ước mơ phía trước" },
  storySources: { ja: "このページの言葉とエピソードは、講演資料と次の取材にもとづいています。", en: "The words and episodes on this page come from her talks and the following interviews.", vi: "Những câu nói và câu chuyện trên trang này dựa trên các bài nói chuyện và các bài phỏng vấn sau." },
  secAffil: { ja: "関わっている会社・団体", en: "Companies and organisations", vi: "Công ty và tổ chức" },
  secAppear: { ja: "出演・メディア掲載", en: "Media and appearances", vi: "Truyền thông và sự kiện" },
  secAppearLead: { ja: "講演・研修などの登壇とは分けて、テレビ・ラジオ・新聞などへの出演と掲載、イベントへの出演をまとめています。",
                   en: "Separate from talks and training: TV, radio and print appearances, and appearances at events.",
                   vi: "Tách riêng với các buổi diễn thuyết: xuất hiện trên truyền hình, phát thanh, báo chí và tại các sự kiện." },
  secRegistry: { ja: "登録講師", en: "Registered speaker", vi: "Giảng viên đã đăng ký" },
  secRegistryLead: { ja: "教育機関・自治体などの講師名簿に登録されています。", en: "Listed in the speaker directories of educational and public bodies.", vi: "Có tên trong danh sách giảng viên của các cơ quan giáo dục và chính quyền." },
  btnScan: { ja: "紙面を見る", en: "View clipping", vi: "Xem bản báo" },
  navTorikumi: { ja: "これまでの取り組み", en: "Initiatives", vi: "Hoạt động" },
  secCharity: { ja: "寄付・チャリティ", en: "Giving and charity", vi: "Quyên góp và từ thiện" },
  secVietnamNow: { ja: "数字で見る、いまのベトナム", en: "Vietnam today, in numbers", vi: "Việt Nam hôm nay qua những con số" },
  lblSource: { ja: "出典", en: "Source", vi: "Nguồn" },
  lblPartner: { ja: "相手先", en: "With", vi: "Đối tác" },
  multiLang: { ja: "このサイトは6言語でご覧いただけます", en: "This site is available in six languages", vi: "Trang web có 6 ngôn ngữ" }
};

/* ---------- 言語 ---------- */
const LANGS = [
  { key: "ja", label: "日本語",     code: "JA" },
  { key: "en", label: "English",    code: "EN" },
  { key: "vi", label: "Tiếng Việt", code: "VI" },
  { key: "zh", label: "简体中文",   code: "ZH" },
  { key: "fr", label: "Français",   code: "FR" },
  { key: "ko", label: "한국어",     code: "KO" }
];
/* 言語ごとの国旗（30×20のSVG。英語は英国旗） */
const FLAGS = {
  ja: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',
  en: '<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.5"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3.4"/>',
  vi: '<rect width="30" height="20" fill="#DA251D"/><polygon fill="#FF0" points="15.00,4.00 16.41,8.06 20.71,8.15 17.28,10.74 18.53,14.85 15.00,12.40 11.47,14.85 12.72,10.74 9.29,8.15 13.59,8.06"/>',
  zh: '<rect width="30" height="20" fill="#EE1C25"/><g fill="#FF0"><polygon points="5.00,2.00 5.71,4.03 7.85,4.07 6.14,5.37 6.76,7.43 5.00,6.20 3.24,7.43 3.86,5.37 2.15,4.07 4.29,4.03"/><circle cx="10" cy="2" r=".8"/><circle cx="12" cy="4" r=".8"/><circle cx="12" cy="7" r=".8"/><circle cx="10" cy="9" r=".8"/></g>',
  fr: '<rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ED2939"/>',
  ko: '<rect width="30" height="20" fill="#fff"/><g transform="rotate(33.7 15 10)"><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 0-5 0a2.5 2.5 0 0 1-5 0z" fill="#0047A0"/></g><g fill="#000"><rect x="4.2" y="3.2" width="4.2" height=".7" transform="rotate(33.7 6.3 3.55)"/><rect x="4.9" y="2.2" width="4.2" height=".7" transform="rotate(33.7 7 2.55)"/><rect x="3.5" y="4.2" width="4.2" height=".7" transform="rotate(33.7 5.6 4.55)"/><rect x="21.6" y="15.8" width="4.2" height=".7" transform="rotate(33.7 23.7 16.15)"/><rect x="22.3" y="14.8" width="4.2" height=".7" transform="rotate(33.7 24.4 15.15)"/><rect x="20.9" y="16.8" width="4.2" height=".7" transform="rotate(33.7 23 17.15)"/><rect x="21.6" y="3.2" width="4.2" height=".7" transform="rotate(-33.7 23.7 3.55)"/><rect x="22.3" y="4.2" width="4.2" height=".7" transform="rotate(-33.7 24.4 4.55)"/><rect x="20.9" y="2.2" width="4.2" height=".7" transform="rotate(-33.7 23 2.55)"/><rect x="4.2" y="15.8" width="4.2" height=".7" transform="rotate(-33.7 6.3 16.15)"/><rect x="4.9" y="16.8" width="4.2" height=".7" transform="rotate(-33.7 7 17.15)"/><rect x="3.5" y="14.8" width="4.2" height=".7" transform="rotate(-33.7 5.6 15.15)"/></g>'
};
function flagSvg(key) {
  return `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${FLAGS[key] || ""}</svg>`;
}
/* 中・仏・韓は data.js に書かず、英語の文言を i18n-extra.js の辞書で自動翻訳して表示する。
   辞書に無い文言は英語のまま出る */
const EXTRA_LANGS = ["zh", "fr", "ko"];
const HTML_LANG = { zh: "zh-CN" };
let LANG = "ja";
try { LANG = localStorage.getItem("yslp_lang") || "ja"; } catch (e) { }
if (!LANGS.some(l => l.key === LANG)) LANG = "ja";

/* 多言語オブジェクトから今の言語の値を取り出す。文字列ならそのまま返す */
function L(v) {
  if (v === null || v === undefined) return "";
  if (typeof v === "string" || Array.isArray(v)) return v;
  if (Object.prototype.hasOwnProperty.call(v, LANG)) return v[LANG];   // 空文字も「その言語では表示しない」として尊重
  if (EXTRA_LANGS.includes(LANG) && v.en !== undefined) return Array.isArray(v.en) ? v.en.map(tr) : tr(v.en);
  return v.ja !== undefined ? v.ja : (v.en !== undefined ? v.en : "");
}
/* 英語の文言を、中・仏・韓の辞書で置き換える（無ければ英語のまま） */
function tr(x) {
  if (typeof x !== "string" || typeof I18N_EXTRA === "undefined") return x;
  const e = I18N_EXTRA[x];
  return (e && e[LANG]) || x;
}
/* UI文言のショートカット */
function T(key) { return L(UI[key]); }

function setLang(lang) {
  if (lang !== LANG) track("change_language", { language: lang });
  LANG = lang;
  try { localStorage.setItem("yslp_lang", lang); } catch (e) { }
  document.documentElement.lang = HTML_LANG[lang] || lang;
  render();
}

/* ---------- 日付の表示 ---------- */
function fmtDate(s) {
  const p = String(s).split("-");
  const y = p[0], m = p[1], d = p[2];
  if (!m) return y;
  if (LANG === "ja" || LANG === "zh") return d ? `${y}年${+m}月${+d}日` : `${y}年${+m}月`;
  if (LANG === "ko") return d ? `${y}년 ${+m}월 ${+d}일` : `${y}년 ${+m}월`;
  if (LANG === "fr") {
    const MF = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
    return d ? `${+d} ${MF[+m - 1]} ${y}` : `${MF[+m - 1]} ${y}`;
  }
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const mm = MON[+m - 1] || m;
  if (LANG === "vi") return d ? `${+d}/${+m}/${y}` : `${+m}/${y}`;
  return d ? `${mm} ${+d}, ${y}` : `${mm} ${y}`;
}
function fmtDateShort(s) {
  const p = String(s).split("-");
  return { y: p[0], md: p[2] ? `${+p[1]}.${+p[2]}` : `${+p[1]}` };
}

/* ---------- 今日の日付と「開催予定かどうか」 ---------- */
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
/* upcoming: true でも、開催日を過ぎたら自動で「これまでの登壇」扱いにする */
function isUpcoming(l) {
  if (!l.upcoming) return false;
  const d = String(l.date);
  return d >= todayStr().slice(0, d.length);
}
/* 申込締切を過ぎたか */
function isClosed(l) {
  return !!l.deadline && String(l.deadline) < todayStr();
}
/* 締切の表示（例：10/16（金）まで） */
function fmtDeadline(s) {
  const p = String(s).split("-").map(Number);
  const dt = new Date(p[0], p[1] - 1, p[2]);
  if (LANG === "en") return `${dt.toLocaleDateString("en-US", { month: "short", day: "numeric" })} (${dt.toLocaleDateString("en-US", { weekday: "short" })})`;
  if (LANG === "vi") return `${p[2]}/${p[1]}/${p[0]}`;
  if (LANG === "zh") return `${p[1]}月${p[2]}日（周${"日一二三四五六"[dt.getDay()]}）截止`;
  if (LANG === "ko") return `${p[1]}월 ${p[2]}일(${"일월화수목금토"[dt.getDay()]})까지`;
  if (LANG === "fr") return `jusqu'au ${dt.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })}`;
  return `${p[1]}/${p[2]}（${"日月火水木金土"[dt.getDay()]}）まで`;
}

/* ---------- HTMLエスケープ ---------- */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- SNSアイコン ---------- */
const SNS_ICONS = {
  youtube:   '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.39C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.39 2.12.66.67 1.33 1.09 2.12 1.39.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.12-1.39.67-.66 1.09-1.33 1.39-2.12.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.39-2.12C21.32 1.35 20.65.93 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0z"/><path d="M12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4z"/><circle cx="18.41" cy="5.59" r="1.44"/></svg>',
  tiktok:    '<svg viewBox="0 0 24 24"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1 0-5.18c.27 0 .52.04.76.12V9.69a5.79 5.79 0 0 0-.76-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.29 4.29 0 0 1-3.24-1.48z"/></svg>',
  facebook:  '<svg viewBox="0 0 24 24"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>'
};
function snsIcon(key) { return SNS_ICONS[key] || ""; }

/* ---------- ヘッダー / フッター ---------- */
const NAV_ITEMS = [
  { key: "navHome",     href: "index.html" },
  { key: "navProfile",  href: "profile.html" },
  { key: "navStory",    href: "story.html" },
  { key: "navLecture",  href: "lecture.html" },
  { key: "navTorikumi", href: "torikumi.html" },
  { key: "navSns",      href: "sns.html" },
  { key: "navBlog",     href: "blog.html" },
  { key: "navGallery",  href: "gallery.html" }
];

function renderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;
  const cur = host.dataset.cur || "";
  const onTop = /(^|\/)(index\.html)?$/.test(location.pathname.split("/").pop() || "index.html");
  const nav = NAV_ITEMS.map(it => {
    let href = it.href;
    if (onTop && href.startsWith("index.html#")) href = href.slice("index.html".length);
    const isCur = cur && href.indexOf(cur) === 0;
    return `<a class="navlink${isCur ? " cur" : ""}" href="${href}">${T(it.key)}</a>`;
  }).join("");
  const curL = LANGS.find(l => l.key === LANG) || LANGS[0];
  const langBtns = `
    <button type="button" class="lang-cur" aria-haspopup="true" aria-expanded="false" aria-label="${esc(T("langMenu"))}">
      ${flagSvg(curL.key)}<span>${esc(curL.label)}</span><i class="car"></i></button>
    <div class="lang-menu" role="menu">
      ${LANGS.map(l => `<button type="button" role="menuitemradio" aria-checked="${l.key === LANG}" data-lang="${l.key}" class="${l.key === LANG ? "on" : ""}">${flagSvg(l.key)}<span>${esc(l.label)}</span><small>${l.code}</small></button>`).join("")}
      <p class="lang-note">${esc(T("autoNote"))}</p>
    </div>`;
  const snsBtns = SNS_ACCOUNTS.map(a =>
    `<a href="${a.url}" target="_blank" rel="noopener" aria-label="${esc(a.name)}" title="${esc(a.name)}">${snsIcon(a.key)}</a>`
  ).join("");
  host.innerHTML = `
    <div class="brand"><span class="dot"></span>
      <span>${T("name")}<small>YURI SAWAMURA</small></span>
    </div>
    <button class="burger" id="burger" aria-label="menu"><span></span><span></span><span></span></button>
    <nav id="nav">
      ${nav}
      <div class="sns hd-sns">${snsBtns}</div>
      <a class="navlink nav-cta" href="${onTop ? "#contact" : "index.html#contact"}">${T("navCta")}</a>
      <div class="lang">${langBtns}</div>
    </nav>`;
  const langEl = host.querySelector(".lang"), langCur = langEl.querySelector(".lang-cur");
  langCur.onclick = e => {
    e.stopPropagation();
    langCur.setAttribute("aria-expanded", langEl.classList.toggle("open"));
  };
  langEl.querySelectorAll(".lang-menu button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
  if (!window._langDocBound) {
    window._langDocBound = true;
    document.addEventListener("click", e => {
      const l = document.querySelector("#site-header .lang");
      if (l && !l.contains(e.target)) l.classList.remove("open");
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { const l = document.querySelector("#site-header .lang"); if (l) l.classList.remove("open"); }
    });
  }
  const burger = document.getElementById("burger"), navEl = document.getElementById("nav");
  burger.onclick = () => { burger.classList.toggle("on"); navEl.classList.toggle("open"); };
  navEl.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => { burger.classList.remove("on"); navEl.classList.remove("open"); }));
}

function renderFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  const menu = NAV_ITEMS.map(it => `<a href="${it.href}">${T(it.key)}</a>`).join("");
  const sites = GROUP.filter(g => g.url).map(g =>
    `<a href="${g.url}" target="_blank" rel="noopener">${L(g.name)} ↗</a>`).join("")
    + SERVICES.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${L(s.name)} ↗</a>`).join("");
  host.innerHTML = `
    <div class="ft-top">
      <div>
        <div class="ft-brand">${T("name")}<small>YURI SAWAMURA</small></div>
        <p style="max-width:26em;margin-top:16px;font-size:13px;color:var(--ink-2)">${T("ftTagline")}</p>
        <div class="sns" style="margin-top:20px">
          ${SNS_ACCOUNTS.map(a => `<a href="${a.url}" target="_blank" rel="noopener" aria-label="${esc(a.name)}">${snsIcon(a.key)}</a>`).join("")}
        </div>
      </div>
      <div class="ft-col"><h5>${T("ftMenu")}</h5>${menu}</div>
      <div class="ft-col"><h5>${T("ftGroupSite")}</h5>${sites}</div>
      <div class="ft-col"><h5>${T("ftSns")}</h5>
        ${SNS_ACCOUNTS.map(a => `<a href="${a.url}" target="_blank" rel="noopener">${esc(a.name)} ↗</a>`).join("")}
      </div>
    </div>
    <div class="ft-btm">
      <div>© 2013–2026 VIETNAM TRADING ／ KUMAMOTO・HO CHI MINH</div>
      <div><a href="tel:${CONTACT_TEL}">${CONTACT_TEL_LABEL}</a></div>
    </div>`;
}

/* ---------- スクロール演出 ---------- */
let _io = null;
function bindReveal() {
  if (_io) _io.disconnect();
  _io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); _io.unobserve(e.target); } });
  }, { threshold: .1, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv:not(.in)").forEach((el, i) => {
    el.style.transitionDelay = (i % 4 * 70) + "ms";
    _io.observe(el);
  });
}

function bindScroll() {
  const bar = document.getElementById("bar"), hd = document.getElementById("site-header");
  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (window.scrollY / h * 100) : 0) + "%";
    if (hd) hd.classList.toggle("solid", window.scrollY > 60);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- サンプル注意書き ---------- */
function sampleNote() {
  return SAMPLE_MODE ? `<p class="sample-note">${T("sampleNote")}</p>` : "";
}

/* ---------- 起動 ---------- */
function render() {
  document.documentElement.lang = HTML_LANG[LANG] || LANG;
  renderHeader();
  renderFooter();
  if (typeof renderPage === "function") renderPage();
  bindReveal();
}
/* ---------- Googleアナリティクス ----------
   data.js の GA_ID が入っていて、本番のドメインで開いたときだけ読み込む。
   ページの表示に加え、問い合わせ（送信・メールソフト起動）・電話ボタン・言語切替を記録する。
   お名前やメールアドレスなど、入力された内容は送らない */
function initAnalytics() {
  if (typeof GA_ID !== "string" || !/^G-[A-Z0-9]+$/.test(GA_ID)) return;
  if (typeof GA_HOSTS !== "undefined" && !GA_HOSTS.includes(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GA_ID, { site_language: LANG });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  /* 電話ボタン（どのページ・どの場所でも） */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) track("click_tel", { link_text: a.textContent.trim().slice(0, 40) });
  });
}
/* 計測が無効なときは何もしない */
function track(name, params) {
  if (typeof window.gtag === "function") window.gtag("event", name, params || {});
}

document.addEventListener("DOMContentLoaded", () => { initAnalytics(); render(); bindScroll(); });
