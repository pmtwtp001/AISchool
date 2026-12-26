import Link from "next/link";
import { notFound } from "next/navigation";
import { AkLearnStyles } from "@/components/AkStyles";
import { mediaUrl } from "@/lib/brand";
import { getLearnTopic, loadLearnTopics } from "@/lib/learn";

export async function generateStaticParams() {
  const topics = await loadLearnTopics();
  return topics.map((topic) => ({ slug: topic.slug }));
}

export default async function LearnSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = await getLearnTopic(slug);
  if (!topic) notFound();

  return (
    <div className="page-view">
      <AkLearnStyles />
      <article className="wrap section learn-article">
        <p className="breadcrumb">
          <Link href="/learn/">← 漫畫主題</Link>
        </p>
        <h1>{topic.title}</h1>
        <p>{topic.description}</p>
        {topic.image ? (
          <figure className="comic-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={topic.title} src={mediaUrl(topic.image)} />
          </figure>
        ) : null}
      </article>
    </div>
  );
}