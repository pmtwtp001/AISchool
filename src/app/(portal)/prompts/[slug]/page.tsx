import Link from "next/link";
import { notFound } from "next/navigation";
import { AkPromptsStyles } from "@/components/AkStyles";
import { CopyPromptButton } from "@/components/CopyPromptButton";
import { getPrompt, loadPrompts, promptImageSrc } from "@/lib/prompts";

export const dynamicParams = true;

export async function generateStaticParams() {
  const items = await loadPrompts();
  return items.map((item) => ({ slug: item.slug }));
}

export default async function PromptSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getPrompt(slug);
  if (!item) notFound();

  const all = await loadPrompts();
  const bySlug = new Map(all.map((row) => [row.slug, row]));
  const related = (item.related ?? [])
    .filter((relatedSlug) => relatedSlug !== slug)
    .slice(0, 8)
    .map((relatedSlug) => bySlug.get(relatedSlug))
    .filter(Boolean);

  return (
    <div className="page-view">
      <AkPromptsStyles />
      <article className="wrap section example-detail">
        <p className="breadcrumb">
          <Link href="/prompts/">← 提示詞資料庫</Link>
        </p>
        {item.style ? <p className="example-style">{item.style}</p> : null}
        <h1>{item.title}</h1>
        {item.lead ? <p className="lead">{item.lead}</p> : <p className="lead">{item.description}</p>}
        {item.image ? (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={`${item.title}的示範圖片`} src={promptImageSrc(item.image)} loading="lazy" />
          </figure>
        ) : null}
        <section className="example-prompt">
          <h2>提示詞</h2>
          <CopyPromptButton text={item.text ?? ""} />
          <pre tabIndex={0} className="prompt-pre">
            {item.text || "（尚未匯入內文）"}
          </pre>
          {item.note ? <p className="example-note">{item.note}</p> : null}
        </section>
        {related.length ? (
          <section className="example-related">
            <h2>同類提示詞</h2>
            <ul className="learn-grid">
              {related.map((row) => (
                <li key={row!.slug}>
                  <Link className="learn-card" href={`/prompts/${row!.slug}/`}>
                    {row!.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </div>
  );
}