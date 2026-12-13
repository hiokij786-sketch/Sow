import Link from "next/link";
import { Activity, ArrowRight, Check, CircleDollarSign, ClipboardList, FileBarChart2, LayoutDashboard, Package, ShieldCheck, ShoppingBag, Users, Wallet } from "lucide-react";

const features = [
  { icon: ShoppingBag, title: "Sales & invoices", text: "Create invoices and keep payment status easy to follow." },
  { icon: CircleDollarSign, title: "Cash flow", text: "See recorded income, expenses, and balances in one place." },
  { icon: Package, title: "Inventory", text: "Track products and stock levels as your business changes." },
  { icon: Users, title: "Customers & team", text: "Keep customer details and team work organized." },
  { icon: ClipboardList, title: "Tasks & operations", text: "Keep everyday work and task status in view." },
  { icon: FileBarChart2, title: "Reports & exports", text: "Review business activity and export your records." },
];

const faqs = [
  {
    question: "Are Sow and SowTools the same product?",
    answer: "Yes. The product was previously presented as SowTools; its current official name is Sow Business Manager, also known as Sow.",
  },
  {
    question: "Is Sow free to use?",
    answer: "Yes. Sow is free for people to use. Create a workspace to organize sales, invoices, expenses, customers, inventory, team members, tasks, and reports.",
  },
  {
    question: "Who can use Sow?",
    answer: "Sow is a web-based business manager for small businesses and teams worldwide that want one workspace for day-to-day business records. The current dashboard displays business amounts in Pakistani rupees (PKR). You can create a workspace and manage access after signing in.",
  },
  {
    question: "Can Sow track invoices, expenses, and stock?",
    answer: "Yes. The workspace includes sales and invoice records, expense tracking, and inventory items with stock quantities. It also includes customer and team records, tasks, and reports.",
  },
  {
    question: "What currency does Sow use?",
    answer: "The current dashboard displays business amounts in Pakistani rupees (PKR).",
  },
];

export default function Landing() {
  return <main className="sow-landing">
    <header className="landing-nav">
      <Link href="/" className="landing-brand" aria-label="Sow home"><span className="landing-mark">S</span><span>Sow</span></Link>
      <nav aria-label="Main navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a><Link href="/about">About</Link><Link href="/login">Sign in</Link></nav>
      <Link href="/login" className="landing-nav-cta">Get started <ArrowRight size={15}/></Link>
    </header>

    <section className="landing-hero">
      <div className="landing-copy">
        <div className="landing-eyebrow"><span/> BUSINESS MANAGEMENT FOR SMALL TEAMS WORLDWIDE</div>
        <h1>Business management software for a <em>clearer workday.</em></h1>
        <p className="landing-lead">Free to use, Sow is a web-based business manager for small teams around the world. Keep sales, invoices, expenses, customers, inventory, tasks, and reports together in one private workspace. Dashboard amounts currently display in PKR.</p>
        <div className="landing-actions"><Link href="/login" className="landing-primary">Create your workspace <ArrowRight size={17}/></Link><Link href="#features" className="landing-secondary">Explore features</Link></div>
        <div className="landing-assurance"><span><Check size={14}/> Organized business records</span><span><ShieldCheck size={14}/> Private workspace access</span></div>
      </div>

      <div className="landing-preview" aria-label="Illustrative Sow dashboard preview">
        <div className="preview-top"><div className="preview-app-icon"><LayoutDashboard size={16}/></div><div><strong>Sow workspace</strong><small>Illustrative preview · sample figures</small></div><span className="preview-live"><i/> SAMPLE</span></div>
        <div className="preview-welcome"><div><small>YOUR BUSINESS OVERVIEW</small><strong>Everything, in one view.</strong></div><span className="preview-period">This month</span></div>
        <div className="preview-stats"><div><span><CircleDollarSign size={14}/> Paid invoices</span><strong>PKR 842,500</strong><small>Example data</small></div><div><span><Package size={14}/> Products</span><strong>128 items</strong><small>Example data</small></div></div>
        <div className="preview-chart"><div className="preview-chart-head"><span>Cash flow</span><small>Sample only</small></div><div className="preview-chart-bars">{[34,49,41,63,52,73,61,86,70,96,78,100].map((height,index)=><i key={index} style={{height:`${height}%`}}/>)}</div><div className="preview-chart-foot"><span>Sales</span><span>Expenses</span></div></div>
        <div className="preview-bottom"><span><Activity size={14}/> Business activity</span><span><Wallet size={14}/> Finance</span><span><Users size={14}/> Customers</span></div>
      </div>
    </section>

    <section className="landing-features" id="features">
      <div className="landing-section-heading"><span className="landing-eyebrow">ONE CALM WORKSPACE</span><h2>Less scattered work. More clarity.</h2><p>Useful tools for the everyday work of running a growing business.</p></div>
      <div className="landing-feature-grid">{features.map(({icon:Icon,title,text})=><article className="landing-feature" key={title}><span className="landing-feature-icon"><Icon size={19}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="landing-about" id="business-management">
      <div className="landing-about-inner">
        <div className="landing-about-copy"><span className="landing-eyebrow">A PRACTICAL BUSINESS MANAGER FOR TEAMS WORLDWIDE</span><h2>One business management app for the records you use every day.</h2><p>For small businesses and teams around the world, Sow keeps sales and invoices, paid and pending expenses, customers, products, team members, and tasks in one signed-in workspace. Review activity in reports and export your records when you need them.</p><p>The app is web-based and designed for everyday small-business workflows. Dashboard amounts currently display in Pakistani rupees (PKR); Sow helps organize business records and does not claim to replace specialist accounting, tax, or payroll software.</p><div className="landing-related-links"><Link href="/sales-management">Explore sales management <ArrowRight size={14}/></Link><Link href="/invoice-management">Explore invoice management <ArrowRight size={14}/></Link><Link href="/expense-tracker">Explore expense tracking <ArrowRight size={14}/></Link><Link href="/inventory-management">Explore inventory management <ArrowRight size={14}/></Link><Link href="/business-dashboard">Explore the business dashboard <ArrowRight size={14}/></Link><Link href="/small-business-management-guide">Read the small business management guide <ArrowRight size={14}/></Link><Link href="/what-is-business-management-software">What is business management software? <ArrowRight size={14}/></Link><Link href="/about">About Sow <ArrowRight size={14}/></Link></div></div>
        <div className="landing-about-list"><div><strong>Sales & invoicing</strong><span>Create sales records and follow payment status.</span></div><div><strong>Expenses & cash flow</strong><span>See recorded income, expenses, and balances.</span></div><div><strong>Inventory & customers</strong><span>Keep products, stock levels, and customer details close.</span></div><div><strong>Team, tasks & reports</strong><span>Organize shared work and review business activity.</span></div></div>
      </div>
    </section>

    <section className="landing-faq" id="faq">
      <div className="landing-section-heading"><span className="landing-eyebrow">SOW FAQ</span><h2>Business management software questions</h2><p>Quick answers about the Sow business manager.</p></div>
      <div className="landing-faq-list">{faqs.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="landing-how" id="how-it-works"><div><span className="landing-eyebrow">MADE FOR YOUR WORKDAY</span><h2>Start simple. Stay in control.</h2><p>Create an account, set up your business workspace, and keep your key records together. Your real business figures stay private to your signed-in workspace.</p></div><div className="landing-steps"><div><span>01</span><p><strong>Create your account</strong><small>Use your email to get started.</small></p></div><div><span>02</span><p><strong>Set up your workspace</strong><small>Add your business details and team.</small></p></div><div><span>03</span><p><strong>Manage the day-to-day</strong><small>Keep sales, cash flow, and stock organized.</small></p></div></div></section>

    <section className="landing-cta"><div><span className="landing-eyebrow">SOW BUSINESS MANAGER</span><h2>Bring your business into focus.</h2><p>Start with one workspace for the work that matters every day.</p></div><Link href="/login" className="landing-primary">Get started <ArrowRight size={17}/></Link></section>
    <footer className="landing-footer"><Link href="/" className="landing-brand"><span className="landing-mark">S</span><span>Sow</span></Link><span>Business management, made clear.</span><Link href="/about">About</Link><Link href="/login">Sign in <ArrowRight size={13}/></Link></footer>
  </main>;
}
