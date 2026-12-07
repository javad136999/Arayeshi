import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, LogIn, LogOut, ShieldCheck, UserPlus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { clearLocalCustomer, getCurrentCustomer, getLocalCustomer, loginCustomer, logoutCustomer, registerCustomer, saveLocalCustomer, type Customer } from "@/lib/appwriteClient";

export default function Account() {
  const [customer, setCustomer] = useState<Customer | null>(() => getLocalCustomer());
  const [mode, setMode] = useState<"login" | "register">("register");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => { if (!customer) getCurrentCustomer().then(value => { saveLocalCustomer(value); setCustomer(value); }).catch(() => undefined); }, [customer]);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.email || form.password.length < 8 || (mode === "register" && !form.name.trim())) { toast.error(mode === "register" ? "نام، ایمیل و رمز حداقل ۸ کاراکتری را وارد کنید" : "ایمیل و رمز حداقل ۸ کاراکتری را وارد کنید"); return; }
    setBusy(true);
    try {
      const result = mode === "register" ? await registerCustomer(form.name.trim(), form.email.trim(), form.password) : await loginCustomer(form.email.trim(), form.password);
      saveLocalCustomer(result); setCustomer(result); toast.success(mode === "register" ? "حساب کاربری ساخته شد" : "خوش آمدید");
    } catch (error) { toast.error(error instanceof Error ? error.message : "ورود انجام نشد"); }
    finally { setBusy(false); }
  };
  const logout = async () => { try { await logoutCustomer(); } catch { /* local session can still be cleared */ } clearLocalCustomer(); setCustomer(null); toast.success("از حساب خارج شدید"); };

  return <main className="account-page container"><div className="breadcrumbs"><Link href="/">خانه</Link><ArrowRight size={14} /><strong>حساب کاربری</strong></div><section className="account-layout"><div className="account-intro"><span className="eyebrow">باشگاه آرایشی</span><h1>خریدهایت را<br /><em>ساده‌تر دنبال کن.</em></h1><p>با ساخت حساب، سفارش‌ها، اطلاعات ارسال و علاقه‌مندی‌هایت در یک جای امن در دسترس می‌ماند.</p><div className="account-points"><span><ShieldCheck size={18} /> ورود امن با Appwrite</span><span><Check size={18} /> ثبت سریع سفارش</span></div></div>{customer ? <div className="account-card signed-account"><span className="account-avatar">{customer.name.slice(0, 1) || "م"}</span><span className="eyebrow">حساب فعال</span><h2>{customer.name || "مشتری آرایشی"}</h2><p>{customer.email}</p><div className="account-status"><Check size={15} /> آماده‌ی ثبت سفارش و پیگیری خرید</div><div className="account-card-actions"><Button asChild><Link href="/shop">شروع خرید <ArrowRight size={16} /></Link></Button><Button variant="outline" onClick={logout}><LogOut size={16} /> خروج</Button></div></div> : <form className="account-card" onSubmit={submit}><div className="account-tabs"><button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}><UserPlus size={16} /> ثبت‌نام</button><button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}><LogIn size={16} /> ورود</button></div>{mode === "register" && <label>نام و نام خانوادگی<input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="مثلاً سارا محمدی" autoComplete="name" /></label>}<label>ایمیل<input type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" autoComplete="email" /></label><label>رمز عبور<input type="password" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} placeholder="حداقل ۸ کاراکتر" autoComplete={mode === "register" ? "new-password" : "current-password"} /></label><Button type="submit" disabled={busy}>{busy ? "در حال اتصال..." : mode === "register" ? <><UserPlus size={16} /> ساخت حساب</> : <><LogIn size={16} /> ورود به حساب</>}</Button><small>اطلاعات حساب در Appwrite ذخیره می‌شود و API Key مدیریتی در مرورگر استفاده نمی‌شود.</small></form>}</section></main>;
}
