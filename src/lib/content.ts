export type PromptField = {
  key: string;
  label: string;
  placeholder: string;
};

export type PromptCard = {
  id: string;
  title: string;
  summary: string;
  hubSection?: "video" | "image";
  hubFeatured?: boolean;
  hubCta?: string;
  /** 首頁卡片縮圖（public 路徑） */
  hubThumb?: string;
  /** 或沿用產業雪碧圖某一格 */
  hubSpriteIndustryId?: string;
  fields: PromptField[];
  template: string;
};

export const HOME_CARDS: PromptCard[] = [
  {
    id: "video-10",
    title: "10 秒影片",
    summary: "第一次做，選這個",
    hubSection: "video",
    hubFeatured: true,
    hubCta: "開始 >",
    hubThumb: "/assets/home-cards/hub-card-video-10.jpg",
    fields: [
      { key: "who", label: "畫面裡是誰", placeholder: "例如：我自己、店裡的店員" },
      { key: "what", label: "這 10 秒要講什麼", placeholder: "例如：今天現烤出爐" },
    ],
    template:
      "請做一支 10 秒直式短片。主角是「{{who}}」。重點是「{{what}}」。鏡頭穩定、光線自然、字幕清楚。不要誇大療效或保證獲利。",
  },
  {
    id: "host-video",
    title: "主辦單位影片",
    summary: "課程主辦單位，圖都準備好了",
    hubSection: "video",
    hubThumb: "/assets/home-cards/hub-card-host.jpg",
    fields: [
      { key: "who", label: "這次要介紹什麼", placeholder: "例如：本期工作坊主題" },
      { key: "what", label: "想讓學員記住的一句話", placeholder: "例如：跟著步驟做，今天就能完成" },
    ],
    template:
      "請用已準備好的主辦單位產品圖與場景圖，做一支課程宣傳短片。主題是「{{who}}」。結尾字幕或口播記住：「{{what}}」。畫面穩定、字清楚，不要誇大療效或保證獲利。",
  },
  {
    id: "video-30",
    title: "30 秒影片",
    summary: "介紹得更清楚",
    hubSection: "video",
    hubThumb: "/assets/home-cards/hub-card-video-30.jpg",
    fields: [
      { key: "who", label: "要介紹誰或什麼", placeholder: "例如：小安工作室" },
      { key: "what", label: "觀眾聽完要記住什麼", placeholder: "例如：週末可預約體驗課" },
    ],
    template:
      "請做一支 30 秒直式介紹影片。主題是「{{who}}」。結尾讓人記住「{{what}}」。分成開場、說明、行動呼籲三段。語氣親切，不要使用絕對化保證。",
  },
  {
    id: "card",
    title: "節日賀卡",
    summary: "8 種卡片",
    hubSection: "video",
    hubThumb: "/assets/home-cards/hub-card-festival.jpg",
    fields: [
      { key: "who", label: "要送給誰", placeholder: "例如：媽媽、老客戶" },
      { key: "what", label: "想說的一句話", placeholder: "例如：謝謝你一直照顧我們" },
    ],
    template:
      "請做一張溫暖的節日賀卡圖。送給「{{who}}」。卡片上的話是「{{what}}」。字要大、好讀，背景簡潔。",
  },
  {
    id: "portrait",
    title: "人物三視圖",
    summary: "做一次，每支影片都能用",
    hubSection: "image",
    hubThumb: "/assets/home-cards/hub-card-portrait.jpg",
    fields: [
      { key: "who", label: "這個人的特徵", placeholder: "例如：短髮、戴眼鏡、穿白襯衫" },
      { key: "what", label: "要保持的感覺", placeholder: "例如：親切、乾淨、專業" },
    ],
    template:
      "請根據我提供的照片，做同一人的正面、側面、背面三視圖。特徵：{{who}}。整體感覺：{{what}}。五官與服裝保持一致。",
  },
  {
    id: "product",
    title: "產品三視圖、場景圖、首幀圖",
    summary: "選產業，照順序做",
    hubSection: "image",
    hubThumb: "/assets/home-cards/hub-card-product.jpg",
    fields: [
      { key: "who", label: "產品名稱與外觀", placeholder: "例如：白色馬克杯，杯身有藍色線條" },
      { key: "what", label: "要放在什麼場景", placeholder: "例如：早晨窗邊的木桌" },
    ],
    template:
      "請先做「{{who}}」的正面、側面、背面產品圖，再做一張放在「{{what}}」的場景圖，最後給一張可當影片開頭的首幀。產品外觀前後一致。",
  },
];

export function getHomeCard(id: string) {
  return HOME_CARDS.find((card) => card.id === id);
}

export const INDUSTRIES = [
  { id: "food", group: "我賣東西", title: "美食飲品" },
  { id: "farm", group: "我賣東西", title: "農產品" },
  { id: "home", group: "我賣東西", title: "居家用品" },
  { id: "beauty", group: "我賣東西", title: "美妝保養" },
  { id: "health", group: "我賣東西", title: "健康日常" },
  { id: "fashion", group: "我賣東西", title: "服飾配件" },
  { id: "handmade", group: "我賣東西", title: "手作禮品" },
  { id: "tech", group: "我賣東西", title: "科技家電" },
  { id: "pet", group: "我賣東西", title: "寵物用品" },
  { id: "course", group: "我提供服務", title: "課程教學" },
  { id: "local", group: "我提供服務", title: "在地服務" },
  { id: "space", group: "我提供服務", title: "房屋空間" },
  { id: "travel", group: "我提供服務", title: "旅遊體驗" },
  { id: "consult", group: "我提供服務", title: "專業諮詢" },
  { id: "salon", group: "我提供服務", title: "美髮美容" },
  { id: "car", group: "我提供服務", title: "汽車保養" },
  { id: "sport", group: "我提供服務", title: "運動健身" },
  { id: "event", group: "我提供服務", title: "活動策劃" },
] as const;

export function industryPrompt(title: string, product: string, contact: string) {
  return `我在做「${title}」。今天想拍的是「${product}」。請幫我寫：1) 一張開場圖的畫面描述 2) 一段 15 秒口播稿 3) 一句開場白。聯絡方式可寫「${contact || "請私訊我"}」。內容要具體，不要保證效果。`;
}

export const TOOLBOX_CARDS: PromptCard[] = [
  {
    id: "hello",
    title: "剛開始用",
    summary: "打招呼、查資料",
    fields: [
      { key: "who", label: "你想問什麼", placeholder: "例如：用白話解釋什麼是提示詞" },
      { key: "what", label: "希望怎麼回答", placeholder: "例如：三句話、舉一個例子" },
    ],
    template: "請用新手聽得懂的方式回答：{{who}}。回答方式：{{what}}。如果不確定，請直接說不確定。",
  },
  {
    id: "blessing",
    title: "早安祝福圖",
    summary: "早安、節慶圖",
    fields: [
      { key: "who", label: "要送給誰", placeholder: "例如：家人朋友群組" },
      { key: "what", label: "今天想說的話", placeholder: "例如：慢慢來，也很好" },
    ],
    template: "請做一張早安圖，送給{{who}}。圖上文字：{{what}}。字大、背景乾淨、適合傳到手機群組。",
  },
  {
    id: "photo",
    title: "我的照片",
    summary: "修圖、換背景、做頭像",
    fields: [
      { key: "who", label: "照片裡有什麼", placeholder: "例如：我站在店門口" },
      { key: "what", label: "想改成什麼", placeholder: "例如：背景換成乾淨的淺色牆" },
    ],
    template: "請根據我上傳的照片處理。原圖是：{{who}}。我想改成：{{what}}。保留本人樣貌，不要過度美顏。",
  },
  {
    id: "scam",
    title: "防詐查證",
    summary: "詐騙、假影片",
    fields: [
      { key: "who", label: "你看到什麼訊息", placeholder: "例如：有人說中獎要我先匯款" },
      { key: "what", label: "你最擔心哪一點", placeholder: "例如：對方一直催我保密" },
    ],
    template:
      "請幫我檢查這則訊息是否可疑：{{who}}。我擔心的是：{{what}}。請列出可疑點、我現在不該做的事，以及可以向誰查證。不要叫我提供密碼或驗證碼。",
  },
  {
    id: "health",
    title: "健康生活",
    summary: "藥袋、食譜、帳單",
    fields: [
      { key: "who", label: "你手上的資料", placeholder: "例如：這張藥袋上的用法" },
      { key: "what", label: "你想弄懂什麼", placeholder: "例如：飯前還是飯後" },
    ],
    template:
      "請用白話整理：{{who}}。我想知道：{{what}}。這不是醫療診斷，若涉及用藥請提醒我向藥師或醫師確認。",
  },
  {
    id: "trip",
    title: "旅行",
    summary: "行程、緊急小卡",
    fields: [
      { key: "who", label: "要去哪裡、幾天", placeholder: "例如：台南兩天一夜" },
      { key: "what", label: "同行的人與需求", placeholder: "例如：帶長輩，步調慢一點" },
    ],
    template: "請幫我排一份{{who}}的行程。同行與需求：{{what}}。每天不要排太滿，並列出緊急聯絡小卡欄位。",
  },
  {
    id: "fun",
    title: "民俗趣味",
    summary: "解夢、節慶由來",
    fields: [
      { key: "who", label: "你想聊的主題", placeholder: "例如：冬至為什麼要吃湯圓" },
      { key: "what", label: "想聽故事還是由來", placeholder: "例如：用故事講，最後補一句由來" },
    ],
    template: "請用輕鬆的方式說明：{{who}}。方式：{{what}}。民俗說法請標成趣味參考，不要當成必須照做的指令。",
  },
];

/** Quick links in the header — same as the original embed toolbar. */
export const TOOLBAR_APP_LINKS = [
  { name: "Meta AI", href: "https://www.meta.ai/" },
  { name: "Gemini", href: "https://gemini.google.com/chat" },
  { name: "ChatGPT", href: "https://chatgpt.com/" },
  { name: "Muse", href: "https://muse.ai/chat" },
] as const;

/** After copying a prompt — original shows Muse + Google Flow. */
export const OPEN_APP_LINKS = [
  { name: "ChatGPT", href: "https://chatgpt.com/" },
  { name: "Muse", href: "https://muse.ai/chat" },
  { name: "Google Flow", href: "https://flow.google.com/" },
] as const;

export const COPY_THEN_OPEN_LABEL = "按下方 App：會先複製提示詞，再打開";

/** @deprecated Use TOOLBAR_APP_LINKS or OPEN_APP_LINKS */
export const APP_LINKS = [...TOOLBAR_APP_LINKS];

export function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key]?.trim() || "（未填）");
}
