import Link from "next/link";
import { siteUrl } from "@/lib/site";

const relatedPages = [
  { href: "/", label: "Business management software", text: "See the SowTools workspace overview." },
  { href: "/sales-management", label: "Sales management", text: "Record sales, invoice status, and linked stock." },
  { href: "/invoice-management", label: "Invoice management", text: "Track invoice records and payment status." },
  { href: "/expense-tracker", label: "Expense tracking", text: "Record business expenses and payment status." },
  { href: "/inventory-management", label: "Inventory management", text: "Organize products and recorded stock." },
  { href: "/business-dashboard", label: "Business dashboard", text: "Review recorded activity and business summaries." },
  { href: "/small-business-management-guide", label: "Small business guide", text: "Use a practical weekly business routine." },
  { href: "/what-is-business-management-software", label: "What is business management software?", text: "Understand the category and evaluate tools." },
  { href: "/about", label: "About SowTools", text: "Learn what the product does and where it is limited." },
];

type Question = { question: string; answer: string };
type Step = { title: string; description: string };
type FeaturePageProps = {
  path: string;
  eyebrow: string;
  title: string;
  summary: string;
  sectionTitle: string;
  paragraphs: string[];
  points: { title: string; text: string }[];
  faqs: Question[];
  howToTitle?: string;
  howToSteps?: Step[];
  article?: boolean;
};

export default function FeaturePage({
  path,
  eyebrow,
  title,
  summary,
  sectionTitle,
  paragraphs,
  points,
  faqs,
  howToTitle,
  howToSteps,
  article = false,
}: FeaturePageProps) {
  const pageUrl = new URL(path, siteUrl).toString();
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "SowTools", item: siteUrl },
        { "@type": "ListItem", position: 2, name: title, item: pageUrl },
      ],
    },
  ];

  if (article) {
    graph.push({
      "@type": "Article",
      headline: title,
      description: summary,
      inLanguage: "en",
      mainEntityOfPage: pageUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
    });
  }

  const structuredData = { "@context": "https://schema.org", "@graph": graph };

  return (
    <main className="sow-landing">
      <header className="landing-nav">
        <Link href="/" className="landing-brand" aria-label="SowTools home">
          <span className="landing-mark">S</span>
          <span>Sow<span>Tools</span></span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#features">Features</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/about">About</Link>
          <Link href="/login">Sign in</Link>
        </nav>
        <Link href="/login" className="landing-nav-cta">Get started <span aria-hidden="true">→</span></Link>
      </header>

      <nav className="seo-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">SowTools</Link></li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>

      <section className="feature-seo-hero">
        <div className="landing-eyebrow"><span /> {eyebrow}</div>
        <h1>{title}</h1>
        <p>{summary}</p>
        <div className="landing-actions">
          <Link href="/login" className="landing-primary">Create your workspace <span aria-hidden="true">→</span></Link>
          <Link href="/" className="landing-secondary">Explore SowTools</Link>
        </div>
      </section>

      <section className="landing-about feature-seo-content">
        <div className="landing-about-inner">
          <div className="landing-about-copy">
            <span className="landing-eyebrow">SOWTOOLS BUSINESS MANAGER</span>
            <h2>{sectionTitle}</h2>
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
            <Link href="/login" className="landing-secondary">Sign in to manage your workspace <span aria-hidden="true">→</span></Link>
          </div>
          <div className="landing-about-list">
            {points.map((point) => (
              <div key={point.title}>
                <strong>{point.title}</strong>
                <span>{point.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {howToSteps?.length ? (
        <section className="landing-how feature-how-to">
          <div>
            <span className="landing-eyebrow">A SIMPLE WORKFLOW</span>
            <h2>{howToTitle ?? "How to use this SowTools workflow"}</h2>
          </div>
          <ol className="landing-steps">
            {howToSteps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p><strong>{step.title}</strong><small>{step.description}</small></p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="landing-faq">
        <div className="landing-section-heading">
          <span className="landing-eyebrow">COMMON QUESTIONS</span>
          <h2>{eyebrow} questions</h2>
        </div>
        <div className="landing-faq-list">
          {faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="landing-related-section">
        <div className="landing-section-heading">
          <span className="landing-eyebrow">EXPLORE SOWTOOLS</span>
          <h2>More business management resources</h2>
        </div>
        <div className="landing-related-grid">
          {relatedPages.filter((page) => page.href !== path).map((page) => (
            <Link href={page.href} key={page.href}>
              <strong>{page.label}</strong>
              <span>{page.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <div>
          <span className="landing-eyebrow">SOWTOOLS BUSINESS MANAGER</span>
          <h2>Keep everyday business work together.</h2>
          <p>Start with one private workspace for your business records.</p>
        </div>
        <Link href="/login" className="landing-primary">Get started <span aria-hidden="true">→</span></Link>
      </section>

      <footer className="landing-footer">
        <Link href="/" className="landing-brand">
          <span className="landing-mark">S</span>
          <span>Sow<span>Tools</span></span>
        </Link>
        <span>Business management, made clear.</span>
        <Link href="/about">About <span aria-hidden="true">→</span></Link>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
