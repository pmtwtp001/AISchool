import Link from "next/link";
import { AkLearnStyles } from "@/components/AkStyles";
import { Breadcrumb, HubHero } from "@/components/HubPage";
import {
  featuredLearnTopics,
  groupLearnTopics,
  loadLearnTopics,
} from "@/lib/learn";
import { rebrandText } from "@/lib/brand";

export default async function LearnIndexPage() {
  const topics = await loadLearnTopics();
  const featured = await featuredLearnTopics();
  const groups = groupLearnTopics(topics);
  const count = topics.length || 138;

  return (
    <div className="page-view">
      <AkLearnStyles />
      <div className="wrap hub">
        <Breadcrumb current="漫畫學 AI" />
        <HubHero
          title="CS · 漫画学 AI"
          lead={rebrandText(
            `從 AI 入門、創作到生活應用，依年齡與需求找到適合自己的學習主題。目前收錄 ${count} 個主題，持續整理漫畫與實作內容。先選年齡層，再依生活、創作或工作情境選讀。`,
          )}
        />
        <section className="section" id="search">
          <h2>精選 12 個主題・從這裡開始學</h2>
          <div className="learn-grid">
            {featured.map((topic) => (
              <Link key={topic.slug} className="learn-card" href={`/learn/${topic.slug}/`}>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <span>閱讀漫畫</span>
              </Link>
            ))}
          </div>
        </section>
        {groups.map(([label, list]) => (
          <section key={label} className="section">
            <h2>{label}</h2>
            <div className="learn-grid">
              {list.map((topic) => (
                <Link key={topic.slug} className="learn-card" href={`/learn/${topic.slug}/`}>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span>閱讀漫畫</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        {topics.length === 0 ? (
          <p className="section">
            主題清單尚未匯入。請在專案目錄執行：<code>node scripts/import-from-ak.mjs learn</code>
          </p>
        ) : null}
      </div>
    </div>
  );
}