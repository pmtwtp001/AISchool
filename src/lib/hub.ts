import { rebrandText, SITE } from "./brand";

export type HubCard = {
  badge: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  cta: string;
  external?: boolean;
};

export const AI_HUB_CARDS: HubCard[] = [
  {
    badge: "選項 01",
    title: "CS · 漫画学 AI",
    description: "依年齡與需求瀏覽主題，用六格漫畫看懂 AI 觀念與生活實作。",
    meta: "138 個主題 · 六格漫畫",
    href: "/learn/",
    cta: "開始閱讀漫畫",
  },
  {
    badge: "選項 02",
    title: rebrandText("實用AI工具資源｜Alice AI 學院工具箱"),
    description: "內含「提示詞資料庫」與「CS AI 工具推荐」，學完立刻動手做。",
    meta: "提示詞資料庫 · AI 工具推薦",
    href: "/ai/toolbox/",
    cta: "打開工具箱",
  },
];

export const TOOLBOX_CARDS: HubCard[] = [
  {
    badge: "工具 01",
    title: "提示詞資料庫",
    description: "先看示範圖，再依用途與風格挑選，一鍵複製提示詞開始創作。",
    meta: "1088 組提示詞 · 附示範圖",
    href: "/prompts/",
    cta: "進入提示詞資料庫",
  },
  {
    badge: "工具 02",
    title: "CS AI 工具推荐",
    description:
      "依搜尋研究、翻譯、語音筆記、簡報、中小企業自動化、AI 寫程式代理、AI 資安防護、AI 網頁爬蟲與 AI Agent 任務挑選工具，附計價比較與安全提醒。",
    meta: "5 大任務 · 自動化、資安防護與網頁爬蟲",
    href: "/resources/tools/",
    cta: "查看工具推薦",
  },
];

export const AI_FAQ = [
  {
    q: rebrandText("Alice AI 學院適合誰？"),
    a: "從沒用過 AI 的新手、上班族、小商家到樂齡族都適用。學習主題依年齡分成 5–8 歲、9–12 歲、成年人、中老年人與跨年齡五類，挑符合自己的開始即可。",
  },
  {
    q: "需要付費或註冊嗎？",
    a: "不需要。漫画课程、提示词数据库与 AI 工具推荐全部免费、免注册，打开手机就能用。",
  },
  {
    q: "第一次來，應該從哪裡開始？",
    a: rebrandText(
      "先讀「CS · 漫画学 AI」看懂观念（目前收录 138 个主题），再到「CS AI 学院工具箱」用提示詞資料庫和 AI 工具推薦動手做出第一個作品。",
    ),
  },
  {
    q: "提示詞資料庫怎麼用？",
    a: "先看示範圖，再依用途與風格挑選，一鍵複製提示詞，貼到你使用的 AI 繪圖或影片工具就能開始創作。",
  },
];