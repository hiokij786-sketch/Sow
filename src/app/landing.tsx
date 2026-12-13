"use client";

import Link from "next/link";
import { Activity, ArrowRight, Check, CircleDollarSign, LayoutDashboard, Package, ShieldCheck, ShoppingBag, Users, Wallet } from "lucide-react";

const features = [
  { icon: ShoppingBag, title: "Sales & invoices", text: "Create invoices and keep payment status easy to follow." },
  { icon: CircleDollarSign, title: "Cash flow", text: "See recorded income, expenses, and balances in one place." },
  { icon: Package, title: "Inventory", text: "Track products and stock levels as your business changes." },
  { icon: Users, title: "Customers & team", text: "Keep customer details and team work organized." },
];

export default function Landing() {
  return <main className="sow-landing">
    <header className="landing-nav">
      <Link href="/" className="landing-brand" aria-label="SowTools home"><span className="landing-mark">S</span><span>Sow<span>Tools</span></span></Link>
      <nav aria-label="Main navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><Link href="/login">Sign in</Link></nav>
      <Link href="/login" className="landing-nav-cta">Get started <ArrowRight size={15}/></Link>
    </header>

    <section className="landing-hero">
      <div className="landing-copy">
        <div className="landing-eyebrow"><span/> BUSINESS MANAGEMENT SOFTWARE</div>
        <h1>Run your business with a <em>clearer view.</em></h1>
        <p className="landing-lead">SowTools brings sales, customers, cash flow, inventory, and your team together in one practical workspace.</p>
        <div className="landing-actions"><Link href="/login" className="landing-primary">Create your workspace <ArrowRight size={17}/></Link><Link href="#features" className="landing-secondary">Explore features</Link></div>
        <div className="landing-assurance"><span><Check size={14}/> Organized business records</span><span><ShieldCheck size={14}/> Private workspace access</span></div>
      </div>

      <div className="landing-preview" aria-label="Illustrative SowTools dashboard preview">
        <div className="preview-top"><div className="preview-app-icon"><LayoutDashboard size={16}/></div><div><strong>SowTools workspace</strong><small>Illustrative preview · sample figures</small></div><span className="preview-live"><i/> SAMPLE</span></div>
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

    <section className="landing-how" id="how-it-works"><div><span className="landing-eyebrow">MADE FOR YOUR WORKDAY</span><h2>Start simple. Stay in control.</h2><p>Create an account, set up your business workspace, and keep your key records together. Your real business figures stay private to your signed-in workspace.</p></div><div className="landing-steps"><div><span>01</span><p><strong>Create your account</strong><small>Use your email to get started.</small></p></div><div><span>02</span><p><strong>Set up your workspace</strong><small>Add your business details and team.</small></p></div><div><span>03</span><p><strong>Manage the day-to-day</strong><small>Keep sales, cash flow, and stock organized.</small></p></div></div></section>

    <section className="landing-cta"><div><span className="landing-eyebrow">SOWTOOLS BUSINESS MANAGER</span><h2>Bring your business into focus.</h2><p>Start with one workspace for the work that matters every day.</p></div><Link href="/login" className="landing-primary">Get started <ArrowRight size={17}/></Link></section>
    <footer className="landing-footer"><Link href="/" className="landing-brand"><span className="landing-mark">S</span><span>Sow<span>Tools</span></span></Link><span>Business management, made clear.</span><Link href="/login">Sign in <ArrowRight size={13}/></Link></footer>
  </main>;
}
