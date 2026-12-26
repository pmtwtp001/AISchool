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
  /** 首页卡片缩图（public 路径） */
  hubThumb?: string;
  /** 或沿用产业雪碧图某一格 */
  hubSpriteIndustryId?: string;
  fields: PromptField[];
  template: string;
};

export const HOME_CARDS: PromptCard[] = [
  {
    id: "video-10",
    title: "10 秒影片",
    summary: "第一次做，选这个",
    hubSection: "video",
    hubFeatured: true,
    hubCta: "开始 >",
    hubThumb: "/assets/home-cards/hub-card-video-10.jpg",
    fields: [
      { key: "who", label: "画面里是谁", placeholder: "例如：我自己、店里的店员" },
      { key: "what", label: "这 10 秒要讲什么", placeholder: "例如：今天现烤出炉" },
    ],
    template:
      "请做一支 10 秒直式短片。主角是「{{who}}」。重点是「{{what}}」。镜头稳定、光线自然、字幕清楚。不要夸大疗效或保证获利。",
  },
  {
    id: "host-video",
    title: "主办单位影片",
    summary: "课程主办单位，图都准备好了",
    hubSection: "video",
    hubThumb: "/assets/home-cards/hub-card-host.jpg",
    fields: [
      { key: "who", label: "这次要介绍什么", placeholder: "例如：本期工作坊主题" },
      { key: "what", label: "想让学员记住的一句话", placeholder: "例如：跟着步骤做，今天就能完成" },
    ],
    template:
      "请用已准备好的主办单位产品图与场景图，做一支课程宣传短片。主题是「{{who}}」。结尾字幕或口播记住：「{{what}}」。画面稳定、字清楚，不要夸大疗效或保证获利。",
  },
  {
    id: "video-30",
    title: "30 秒影片",
    summary: "介绍得更清楚",
    hubSection: "video",
    hubThumb: "/assets/home-cards/hub-card-video-30.jpg",
    fields: [
      { key: "who", label: "要介绍谁或什么", placeholder: "例如：小安工作室" },
      { key: "what", label: "观众听完要记住什么", placeholder: "例如：周末可预约体验课" },
    ],
    template:
      "请做一支 30 秒直式介绍影片。主题是「{{who}}」。结尾让人记住「{{what}}」。分成开场、说明、行动呼吁三段。语气亲切，不要使用绝对化保证。",
  },
  {
    id: "card",
    title: "节日贺卡",
    summary: "8 种卡片",
    hubSection: "video",
    hubThumb: "/assets/home-cards/hub-card-festival.jpg",
    fields: [
      { key: "who", label: "要送给谁", placeholder: "例如：妈妈、老客户" },
      { key: "what", label: "想说的一句话", placeholder: "例如：谢谢你一直照顾我们" },
    ],
    template:
      "请做一张温暖的节日贺卡图。送给「{{who}}」。卡片上的话是「{{what}}」。字要大、好读，背景简洁。",
  },
  {
    id: "portrait",
    title: "人物三视图",
    summary: "做一次，每支影片都能用",
    hubSection: "image",
    hubThumb: "/assets/home-cards/hub-card-portrait.jpg",
    fields: [
      { key: "who", label: "这个人的特征", placeholder: "例如：短发、戴眼镜、穿白衬衫" },
      { key: "what", label: "要保持的感觉", placeholder: "例如：亲切、干净、专业" },
    ],
    template:
      "请根据我提供的照片，做同一人的正面、侧面、背面三视图。特征：{{who}}。整体感觉：{{what}}。五官与服装保持一致。",
  },
  {
    id: "product",
    title: "产品三视图、场景图、首帧图",
    summary: "选产业，照顺序做",
    hubSection: "image",
    hubThumb: "/assets/home-cards/hub-card-product.jpg",
    fields: [
      { key: "who", label: "产品名称与外观", placeholder: "例如：白色马克杯，杯身有蓝色线条" },
      { key: "what", label: "要放在什么场景", placeholder: "例如：早晨窗边的木桌" },
    ],
    template:
      "请先做「{{who}}」的正面、侧面、背面产品图，再做一张放在「{{what}}」的场景图，最后给一张可当影片开头的首帧。产品外观前后一致。",
  },
];

export function getHomeCard(id: string) {
  return HOME_CARDS.find((card) => card.id === id);
}

export const INDUSTRIES = [
  { id: "food", group: "我卖东西", title: "美食饮品" },
  { id: "farm", group: "我卖东西", title: "农产品" },
  { id: "home", group: "我卖东西", title: "居家用品" },
  { id: "beauty", group: "我卖东西", title: "美妆保养" },
  { id: "health", group: "我卖东西", title: "健康日常" },
  { id: "fashion", group: "我卖东西", title: "服饰配件" },
  { id: "handmade", group: "我卖东西", title: "手作礼品" },
  { id: "tech", group: "我卖东西", title: "科技家电" },
  { id: "pet", group: "我卖东西", title: "宠物用品" },
  { id: "course", group: "我提供服务", title: "课程教学" },
  { id: "local", group: "我提供服务", title: "在地服务" },
  { id: "space", group: "我提供服务", title: "房屋空间" },
  { id: "travel", group: "我提供服务", title: "旅游体验" },
  { id: "consult", group: "我提供服务", title: "专业咨询" },
  { id: "salon", group: "我提供服务", title: "美发美容" },
  { id: "car", group: "我提供服务", title: "汽车保养" },
  { id: "sport", group: "我提供服务", title: "运动健身" },
  { id: "event", group: "我提供服务", title: "活动策划" },
] as const;

export type InspirationTaskId = "image" | "script" | "opener";

export const INSPIRATION_TASKS = [
  { id: "image" as const, label: "做图", summary: "开场图画面描述" },
  { id: "script" as const, label: "写脚本", summary: "15 秒口播稿" },
  { id: "opener" as const, label: "想开场", summary: "一句吸睛开场" },
] as const;

export function inspirationTaskPrompt(
  task: InspirationTaskId,
  industryTitle: string,
  product: string,
  contact: string,
) {
  const item = product || "（未填商品或服务）";
  const reach = contact || "请私讯我";
  const base = `我在做「${industryTitle}」，今天要介绍的是「${item}」。联络方式可写「${reach}」。`;
  if (task === "image") {
    return `${base}\n\n请写一张适合当直式短片开头的「开场图」画面描述：场景、光线、主角或产品怎么摆、镜头距离。字句具体，不要保证疗效或获利。`;
  }
  if (task === "script") {
    return `${base}\n\n请写一段约 15 秒的口播稿：开场 3 秒抓住注意力、中间说明卖点、结尾一句行动呼吁。语气亲切，不要绝对化保证。`;
  }
  return `${base}\n\n请写 3 句「开场白」候选（口语、适合对着镜头讲），并各附一句说明为什么有效。不要夸大效果。`;
}

export function industryPrompt(title: string, product: string, contact: string) {
  return `我在做「${title}」。今天想拍的是「${product}」。请帮我写：1) 一张开场图的画面描述 2) 一段 15 秒口播稿 3) 一句开场白。联络方式可写「${contact || "请私讯我"}」。内容要具体，不要保证效果。`;
}

/** 灵感库任务适合的 App（复制提示词后打开） */
export const INSPIRATION_TASK_APP_LINKS: Record<
  InspirationTaskId,
  readonly { name: string; href: string }[]
> = {
  image: [
    { name: "Gemini", href: "https://gemini.google.com/chat" },
    { name: "Meta AI", href: "https://www.meta.ai/" },
    { name: "Muse", href: "https://muse.ai/chat" },
  ],
  script: [
    { name: "ChatGPT", href: "https://chatgpt.com/" },
    { name: "Gemini", href: "https://gemini.google.com/chat" },
    { name: "Muse", href: "https://muse.ai/chat" },
  ],
  opener: [
    { name: "ChatGPT", href: "https://chatgpt.com/" },
    { name: "Gemini", href: "https://gemini.google.com/chat" },
    { name: "Google Flow", href: "https://flow.google.com/" },
  ],
};

export const TOOLBOX_CARDS: PromptCard[] = [
  {
    id: "hello",
    title: "刚开始用",
    summary: "打招呼、查资料",
    fields: [
      { key: "who", label: "你想问什么", placeholder: "例如：用白话解释什么是提示词" },
      { key: "what", label: "希望怎么回答", placeholder: "例如：三句话、举一个例子" },
    ],
    template: "请用新手听得懂的方式回答：{{who}}。回答方式：{{what}}。如果不确定，请直接说不确定。",
  },
  {
    id: "blessing",
    title: "早安祝福图",
    summary: "早安、节庆图",
    fields: [
      { key: "who", label: "要送给谁", placeholder: "例如：家人朋友群组" },
      { key: "what", label: "今天想说的话", placeholder: "例如：慢慢来，也很好" },
    ],
    template: "请做一张早安图，送给{{who}}。图上文字：{{what}}。字大、背景干净、适合传到手机群组。",
  },
  {
    id: "photo",
    title: "我的照片",
    summary: "修图、换背景、做头像",
    fields: [
      { key: "who", label: "照片里有什么", placeholder: "例如：我站在店门口" },
      { key: "what", label: "想改成什么", placeholder: "例如：背景换成干净的浅色墙" },
    ],
    template: "请根据我上传的照片处理。原图是：{{who}}。我想改成：{{what}}。保留本人样貌，不要过度美颜。",
  },
  {
    id: "health",
    title: "健康生活",
    summary: "药袋、食谱、帐单",
    fields: [
      { key: "who", label: "你手上的资料", placeholder: "例如：这张药袋上的用法" },
      { key: "what", label: "你想弄懂什么", placeholder: "例如：饭前还是饭后" },
    ],
    template:
      "请用白话整理：{{who}}。我想知道：{{what}}。这不是医疗诊断，若涉及用药请提醒我向药师或医师确认。",
  },
  {
    id: "trip",
    title: "旅行",
    summary: "行程、紧急小卡",
    fields: [
      { key: "who", label: "要去哪里、几天", placeholder: "例如：台南两天一夜" },
      { key: "what", label: "同行的人与需求", placeholder: "例如：带长辈，步调慢一点" },
    ],
    template: "请帮我排一份{{who}}的行程。同行与需求：{{what}}。每天不要排太满，并列出紧急联络小卡栏位。",
  },
  {
    id: "fun",
    title: "民俗趣味",
    summary: "解梦、节庆由来",
    fields: [
      { key: "who", label: "你想聊的主题", placeholder: "例如：冬至为什么要吃汤圆" },
      { key: "what", label: "想听故事还是由来", placeholder: "例如：用故事讲，最后补一句由来" },
    ],
    template: "请用轻松的方式说明：{{who}}。方式：{{what}}。民俗说法请标成趣味参考，不要当成必须照做的指令。",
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

export const COPY_THEN_OPEN_LABEL = "按下方 App：会先复制提示词，再打开";

/** @deprecated Use TOOLBAR_APP_LINKS or OPEN_APP_LINKS */
export const APP_LINKS = [...TOOLBAR_APP_LINKS];

export function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key]?.trim() || "（未填）");
}
