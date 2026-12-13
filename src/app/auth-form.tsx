"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Activity, AlertTriangle, ArrowRight, Check, CheckCircle2, Eye, EyeOff, MailCheck, ShieldCheck, TrendingUp } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Auth({recovery=false,onRecovered}:{recovery?:boolean;onRecovered?:()=>void}) {
  const router=useRouter();
  const [mode,setMode]=useState<"login"|"signup"|"forgot"|"recovery"|"verify"|"updated">(recovery?"recovery":"login");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [showPassword,setShowPassword]=useState(false);
  const [fullName,setFullName]=useState("");
  const [business,setBusiness]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  useEffect(()=>{
    if(recovery||!supabase)return;
    let cancelled=false;
    void supabase.auth.getSession().then(({data})=>{if(!cancelled&&data.session)router.replace("/workspace")}).catch(()=>{});
    return()=>{cancelled=true};
  },[recovery,router]);
  const finishRecovery=()=>{const url=new URL(window.location.href);url.searchParams.delete("password-reset");window.history.replaceState({},"",`${url.pathname}${url.search}${url.hash}`);onRecovered?.()};
  const submit=async(e:FormEvent)=>{
    e.preventDefault();
    if(!supabase||mode==="verify")return;
    setBusy(true);setError("");setMessage("");
    try{
      if(mode==="recovery"){
        const{error}=await supabase.auth.updateUser({password});
        if(error)throw error;
        setPassword("");setMessage("Your password has been updated.");setMode("updated");
      }else if(mode==="signup"){
        const{data,error}=await supabase.auth.signUp({email,password,options:{data:{full_name:fullName,business_name:business},emailRedirectTo:`${window.location.origin}/login`}});
        if(error)throw error;
        if(data.session){setMessage("Your workspace is ready. Loading your account…");router.replace("/workspace")}
        else{setMode("verify");setMessage(email)}
      }else if(mode==="forgot"){
        const{error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}/login?password-reset=1`});
        if(error)throw error;
        setMessage("If that email is registered, a reset link will arrive shortly. Check spam or junk; if it still does not arrive, the project owner may need to configure SMTP email delivery.");
      }else{
        const{error}=await supabase.auth.signInWithPassword({email,password});
        if(error)throw error;
        router.replace("/workspace");
      }
    }catch(e){setError(e instanceof Error?e.message:"Could not complete this request.")}
    finally{setBusy(false)}
  };
  const heading=mode==="signup"?"Create your workspace":mode==="forgot"?"Reset your password":mode==="recovery"?"Choose a new password":mode==="verify"?"Check your inbox":mode==="updated"?"Password updated":"Sign in to Sow";
  const description=mode==="signup"?"A calmer way to run your business starts here.":mode==="forgot"?"We’ll send you a secure reset link.":mode==="recovery"?"Choose a new password for your account.":mode==="verify"?"One quick step to verify your email and protect your workspace.":mode==="updated"?"Your new password is saved. Continue to your workspace.":"Welcome back. Let’s pick up where you left off.";
  return <main className="auth-shell">
    <section className="auth-brand-side">
      <div className="auth-brand"><div className="brand-mark"><span>S</span></div><div><div className="brand-name">sow<span>.</span></div><div className="brand-caption">BUSINESS MANAGER</div></div></div>
      <div className="auth-brand-copy">
        <span className="auth-kicker"><span/> YOUR BUSINESS, IN SYNC</span>
        <h1>Good work starts<br/>with a clearer view.</h1>
        <p>Bring sales, customers, cash flow, and your team together in one calm, capable workspace.</p>
        <div className="auth-benefits"><div><span><Check size={15}/></span> See the full picture of your business</div><div><span><Check size={15}/></span> Keep company data private</div><div><span><Check size={15}/></span> Make everyday decisions with confidence</div></div>
        <div className="auth-visual" aria-hidden="true">
          <div className="auth-visual-top"><span className="auth-visual-mark"><Activity size={14}/></span><span>WORKSPACE PREVIEW<small>Illustrative dashboard</small></span><i>PREVIEW</i></div>
          <div className="auth-visual-content"><div><span>Example monthly revenue</span><strong>PKR 842,500</strong><small><TrendingUp size={12}/> Sample figures <em>for illustration</em></small></div><div className="auth-visual-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
          <div className="auth-visual-bottom"><span className="auth-visual-dot"/><span>Everything in one place</span><span className="auth-visual-lock"><ShieldCheck size={12}/> Private by design</span></div>
        </div>
      </div>
      <div className="auth-side-footer"><ShieldCheck size={14}/> Protected by Supabase workspace policies</div>
    </section>
    <section className="auth-form-side">
      <div className="auth-mobile-brand"><div className="brand-mark"><span>S</span></div><div><div className="brand-name">sow<span>.</span></div><div className="brand-caption">BUSINESS MANAGER</div></div></div>
      <div className="auth-form-card">
        <div className="auth-form-heading"><span className="eyebrow">{mode==="signup"?"A BETTER WAY TO WORK":mode==="forgot"?"ACCOUNT RECOVERY":mode==="recovery"?"SECURE YOUR ACCOUNT":mode==="verify"?"EMAIL VERIFICATION":mode==="updated"?"PASSWORD RESET COMPLETE":"WELCOME BACK"}</span><h2>{heading}</h2><p>{description}</p></div>
        {mode==="verify"?<div className="auth-verify-panel"><div className="auth-verify-icon"><MailCheck size={24}/></div><p className="auth-verify-lead">We sent a confirmation link to</p><strong className="auth-verify-email">{message}</strong><p className="auth-verify-help">Open that email and choose <b>Confirm your email</b>. Then come back here and sign in. If it is not in your inbox, check spam or junk.</p><button className="button button-primary auth-submit" onClick={()=>{setMode("login");setMessage("");setError("")}}>Back to sign in <ArrowRight size={15}/></button><button className="auth-change-email" onClick={()=>{setMode("signup");setMessage("")}}>Use a different email</button></div>:mode==="updated"?<div className="auth-verify-panel"><div className="auth-verify-icon"><CheckCircle2 size={24}/></div><p className="auth-verify-lead">Your password was changed successfully.</p><p className="auth-verify-help">Use your new password the next time you sign in. Your current secure session can continue to your workspace.</p><button className="button button-primary auth-submit" onClick={()=>{finishRecovery();router.replace("/workspace")}}>Continue to workspace <ArrowRight size={15}/></button></div>:<form className="auth-form" onSubmit={submit}>
          {mode==="signup"&&<><label className="form-field"><span>Your name</span><input required autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="e.g. Ahmed Khan"/></label><label className="form-field"><span>Business name</span><input required value={business} onChange={e=>setBusiness(e.target.value)} placeholder="e.g. Sow Studio"/></label></>}
          {mode!=="recovery"&&<label className="form-field"><span>Email address</span><input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label>}
          {mode!=="forgot"&&<label className="form-field"><span>Password {(mode==="signup"||mode==="recovery")&&<small>· at least 8 characters</small>}</span><div className="auth-password-wrap"><input type={showPassword?"text":"password"} autoComplete={mode==="login"?"current-password":"new-password"} required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/><button type="button" className="auth-password-toggle" aria-label={showPassword?"Hide password":"Show password"} aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>}
          {error&&<div className="auth-error"><AlertTriangle size={15}/>{error}</div>}{message&&<div className="auth-success"><CheckCircle2 size={15}/>{message}</div>}
          <button className="button button-primary auth-submit" disabled={busy}>{busy?<><span className="button-spinner"/> Please wait…</>:mode==="signup"?"Create workspace":mode==="forgot"?"Send reset link":mode==="recovery"?"Update password":"Sign in"}<ArrowRight size={15}/></button>
        </form>}
        {mode!=="verify"&&mode!=="updated"&&<div className="auth-mode-switch">{mode==="login"?<>New to Sow? <button onClick={()=>{setMode("signup");setMessage("");setError("")}}>Create an account</button></>:mode==="signup"?<>Already have an account? <button onClick={()=>{setMode("login");setMessage("");setError("")}}>Sign in</button></>:<button onClick={()=>{setMode("login");setMessage("");setError("");if(recovery)finishRecovery()}}>Back to sign in</button>}</div>}
        <div className="auth-terms"><ShieldCheck size={13}/> Passwords cannot be viewed or recovered. Choose one you can remember and store it securely; contact the workspace administrator if you lose access.</div>
      </div>
      <div className="auth-mobile-note"><ShieldCheck size={14}/> Secure business workspace</div>
    </section>
  </main>;
}
