import Link from "next/link";
import { HubCard } from "@/lib/hub";
import { rebrandText, SITE } from "@/lib/brand";

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className="breadcrumb" aria-label="麵包屑">
      <Link href="/prompts/">提示词资料库</Link>
      <span aria-hidden>›</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function HubHero({
  title,
  lead,
}: {
  title: string;
  lead: string;
}) {
  return (
    <header className="hub-hero">
      <div className="hub-hero-copy">
        <p className="eyebrow gold">{SITE.tagline}</p>
        <h1>{title}</h1>
        <p className="hub-lead">{lead}</p>
      </div>
    </header>
  );
}

export function HubCardList({ cards }: { cards: HubCard[] }) {
  return (
    <ol className="hub-options">
      {cards.map((card) => (
        <li key={card.href + card.title}>
          {card.external ? (
            <a className="hub-card" href={card.href} rel="noreferrer" target="_blank">
              <HubCardIcon badge={card.badge} />
              <HubCardCopy card={card} />
            </a>
          ) : (
            <Link className="hub-card" href={card.href}>
              <HubCardIcon badge={card.badge} />
              <HubCardCopy card={card} />
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
}

function HubCardIcon({ badge }: { badge: string }) {
  const digits = badge.match(/\d+/);
  const label = digits ? digits[0] : badge.slice(0, 1);
  return (
    <span className="hub-icon" aria-hidden>
      {label}
    </span>
  );
}

function HubCardCopy({ card }: { card: HubCard }) {
  return (
    <span className="hub-card-body">
      <span className="hub-badge">{card.badge}</span>
      <h3 className="hub-title">{rebrandText(card.title)}</h3>
      <span className="hub-desc">{rebrandText(card.description)}</span>
      <span className="hub-meta">{card.meta}</span>
      <span className="hub-cta">{card.cta}</span>
    </span>
  );
}

export function FaqSection({
  title,
  items,
}: {
  title: string;
  items: Array<{ q: string; a: string }>;
}) {
  return (
    <section className="faq section" aria-labelledby="faq-title">
      <p className="eyebrow">開始之前，你可能想問</p>
      <h2 id="faq-title">{rebrandText(title)}</h2>
      <dl className="faq-list">
        {items.map((item) => (
          <div key={item.q} className="faq-item">
            <dt>{rebrandText(item.q)}</dt>
            <dd>{rebrandText(item.a)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}