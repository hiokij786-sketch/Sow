import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sowtools.vercel.app";
const relatedPages = [
  { href: "/", label: "Business management software", text: "See the SowTools workspace overview." },
  { href: "/invoice-management", label: "Invoice management", text: "Track invoice records and payment status." },
  { href: "/inventory-management", label: "Inventory management", text: "Organize products and recorded stock." },
  { href: "/small-business-management-guide", label: "Small business guide", text: "Use a practical weekly business routine." },
  { href: "/business-management-software-pakistan", label: "Business software in Pakistan", text: "See PKR-based tools for small teams." },
];

type Question = { question: string; answer: string };
type FeaturePageProps = {
  path: string;
  eyebrow: string;
  title: string;
  summary: string;
  sectionTitle: string;
  paragraphs: string[];
  points: { title: string; text: string }[];
  faqs: Question[];
  article?: boolean;
};

export default function FeaturePage({ path, eyebrow, title, summary, sectionTitle, paragraphs, points, faqs, article = false }: FeaturePageProps) {
  const pageUrl = `${siteUrl}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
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
      mainEntityOfPage: pageUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
    });
  }
  const structuredData = { "@context": "https://schema.org", "@graph": graph };

  return <main className="sow-landing">
    <header className="landing-nav">
      <Link href="/" className="landing-brand" aria-label="SowTools home"><span className="landing-mark">S</span><span>Sow<span>Tools</span></span></Link>
      <nav aria-label="Main navigation"><Link href="/#features">Features</Link><Link href="/#faq">FAQ</Link><Link href="/login">Sign in</Link></nav>
      <Link href="/login" className="landing-nav-cta">Get started <span aria-hidden="true">→</span></Link>
    </header>
    <nav className="seo-breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">SowTools</Link></li><li aria-current="page">{title}</li></ol></nav>
    <section className="feature-seo-hero">
      <div className="landing-eyebrow"><span/> {eyebrow}</div>
      <h1>{title}</h1>
      <p>{summary}</p>
      <div className="landing-actions"><Link href="/login" className="landing-primary">Create your workspace <span aria-hidden="true">→</span></Link><Link href="/" className="landing-secondary">Explore SowTools</Link></div>
    </section>
    <section className="landing-about feature-seo-content">
      <div className="landing-about-inner">
        <div className="landing-about-copy"><span className="landing-eyebrow">SOWTOOLS BUSINESS MANAGER</span><h2>{sectionTitle}</h2>{paragraphs.map(text=><p key={text}>{text}</p>)}<Link href="/login" className="landing-secondary">Sign in to manage your workspace <span aria-hidden="true">→</span></Link></div>
        <div className="landing-about-list">{points.map(point=><div key={point.title}><strong>{point.title}</strong><span>{point.text}</span></div>)}</div>
      </div>
    </section>
    <section className="landing-faq">
      <div className="landing-section-heading"><span className="landing-eyebrow">COMMON QUESTIONS</span><h2>{eyebrow} questions</h2></div>
      <div className="landing-faq-list">{faqs.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="landing-related-section">
      <div className="landing-section-heading"><span className="landing-eyebrow">EXPLORE SOWTOOLS</span><h2>More business management resources</h2></div>
      <div className="landing-related-grid">{relatedPages.filter(page=>page.href!==path).map(page=><Link href={page.href} key={page.href}><strong>{page.label}</strong><span>{page.text}</span></Link>)}</div>
    </section>
    <section className="landing-cta"><div><span className="landing-eyebrow">SOWTOOLS BUSINESS MANAGER</span><h2>Keep everyday business work together.</h2><p>Start with one private workspace for your business records.</p></div><Link href="/login" className="landing-primary">Get started <span aria-hidden="true">→</span></Link></section>
    <footer className="landing-footer"><Link href="/" className="landing-brand"><span className="landing-mark">S</span><span>Sow<span>Tools</span></span></Link><span>Business management, made clear.</span><Link href="/login">Sign in <span aria-hidden="true">→</span></Link></footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
  </main>;
}
