"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, Eye, EyeOff, GraduationCap, Loader2, Lock, LogIn, Mail } from "lucide-react";
import { toast } from "sonner";
import { login, type SessionUser } from "@/lib/session";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import TurnstileWidget, { type TurnstileHandle } from "./TurnstileWidget";

export default function LoginScreen({ notice, onLoggedIn }: { notice: string | null; onLoggedIn: (user: SessionUser) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const needCaptcha = !!TURNSTILE_SITE_KEY;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Vui lòng nhập đủ email và mật khẩu.");
      return;
    }
    if (needCaptcha && !captchaToken) {
      setError("Vui lòng hoàn tất bước xác minh bên dưới trước khi đăng nhập.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const user = await login(email.trim(), password, captchaToken);
      toast.success("Đăng nhập thành công", { description: "Chúc bạn ôn tập hiệu quả!" });
      onLoggedIn(user);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Chưa đăng nhập được. Vui lòng thử lại.";
      setError(message);
      toast.error("Đăng nhập không thành công", { description: message });
    } finally {
      // Token Turnstile chỉ dùng một lần, lần đăng nhập sau phải xác minh lại
      if (needCaptcha) turnstileRef.current?.reset();
      setSubmitting(false);
    }
  }

  const inputWrap =
    "flex items-center gap-3 rounded-md border border-line-strong bg-surface px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20";

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center">
      <div className="slide-down rounded-lg bg-surface px-6 py-9 text-center shadow-[0_5px_15px_rgba(0,0,0,0.1)] sm:px-8 sm:py-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <GraduationCap size={30} />
        </div>
        <h1 className="text-2xl font-bold text-accent">Maomi Cidian</h1>
        <p className="mb-1 text-base font-medium text-ink">Maomi Chinese Dictionary</p>
        <p className="mb-7 text-base text-muted">Đăng nhập để lưu lại quá trình ôn luyện TOCFL của bạn.</p>

        {notice && (
          <p className="mb-4 flex items-start gap-2 rounded-md border border-gold/40 bg-gold/10 px-3 py-2 text-left text-[15px] text-ink">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-gold" />
            {notice}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-left text-base" noValidate>
          <label className={inputWrap}>
            <Mail size={18} className="text-muted" />
            <input
              type="email"
              autoComplete="username"
              placeholder="Email học viên"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent py-2.5 outline-none"
            />
          </label>
          <label className={inputWrap}>
            <Lock size={18} className="text-muted" />
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent py-2.5 outline-none [&::-ms-reveal]:hidden"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              aria-pressed={showPassword}
              title={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              className="-mr-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition hover:bg-page hover:text-ink"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </label>

          {needCaptcha && <TurnstileWidget ref={turnstileRef} onToken={setCaptchaToken} />}

          {error && <p className="text-sm text-danger">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-accent py-2.5 font-bold text-white transition hover:brightness-95 disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
            {submitting ? "Đang đăng nhập…" : "Đăng nhập"}
          </button>
        </form>
      </div>
      <p className="mt-5 text-center text-sm text-muted">國立臺南大學 · National University of Tainan</p>
    </div>
  );
}
