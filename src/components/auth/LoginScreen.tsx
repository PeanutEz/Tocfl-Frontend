"use client";

import { useRef, useState, type FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { Eye, EyeOff, Loader2, Lock, LogIn, Mail } from "lucide-react";
import { toast } from "sonner";
import { firebaseAuth } from "@/lib/firebase";
import { TURNSTILE_SITE_KEY, verifyTurnstileToken } from "@/lib/turnstile";
import TurnstileWidget, { type TurnstileHandle } from "./TurnstileWidget";
import BrandLogo from "@/components/ui/BrandLogo";

/** Chữ riêng của từng app (Từ điển / Practice dùng chung bố cục màn đăng nhập). */
const BRAND = {
  name: "Maomi Cidian",
  fullName: "Maomi Chinese Dictionary",
  /** Chữ Hán cỡ lớn chìm trên khối đỏ */
  glyph: "字",
  motto: "學而時習之",
  mottoVi: "Học rồi thường xuyên ôn lại.",
  intro: "Đăng nhập để lưu lại quá trình ôn luyện TOCFL của bạn.",
  welcome: "Chúc bạn ôn tập hiệu quả!",
};

function describeError(error: unknown): string {
  const code = error instanceof FirebaseError ? error.code : "";
  switch (code) {
    case "auth/invalid-email":
      return "Email chưa đúng định dạng.";
    case "auth/too-many-requests":
      return "Bạn đã thử quá nhiều lần. Vui lòng đợi vài phút rồi đăng nhập lại.";
    case "auth/network-request-failed":
      return "Không kết nối được máy chủ. Kiểm tra lại mạng giúp mình nhé.";
    default:
      return "Email hoặc mật khẩu không đúng.";
  }
}

export default function LoginScreen() {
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
      if (needCaptcha) {
        const ok = await verifyTurnstileToken(captchaToken!);
        if (!ok) {
          const message = "Xác minh không thành công. Vui lòng xác minh lại rồi đăng nhập.";
          setError(message);
          toast.error("Đăng nhập không thành công", { description: message });
          return;
        }
      }
      await signInWithEmailAndPassword(firebaseAuth(), email.trim(), password);
      toast.success("Đăng nhập thành công", { description: BRAND.welcome });
    } catch (err) {
      const message = describeError(err);
      setError(message);
      toast.error("Đăng nhập không thành công", { description: message });
    } finally {
      // Token Turnstile chỉ dùng một lần, lần đăng nhập sau phải xác minh lại
      if (needCaptcha) turnstileRef.current?.reset();
      setSubmitting(false);
    }
  }

  const inputWrap =
    "flex items-center gap-3 rounded-md border border-line-strong bg-surface px-3 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20";

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-1rem)] w-full max-w-4xl items-center justify-center sm:min-h-[calc(100dvh-2.5rem)]">
      <div className="slide-down grid w-full overflow-hidden rounded-xl bg-surface shadow-[0_20px_50px_rgba(0,0,0,0.15)] md:grid-cols-[1.05fr_1fr]">
        {/* Khối thương hiệu: màn hình nhỏ là dải đỏ phía trên, từ md là nửa trái */}
        <aside className="relative overflow-hidden bg-brand px-6 py-6 text-white sm:px-8 md:flex md:min-h-[540px] md:flex-col md:justify-between md:p-10">
          <span
            aria-hidden
            lang="zh-Hant"
            className="pointer-events-none absolute -right-4 -bottom-8 select-none font-kai text-[150px] leading-none text-white/12 md:-right-12 md:-bottom-20 md:text-[400px]"
          >
            {BRAND.glyph}
          </span>
          <p className="relative text-xs font-semibold text-white/80 sm:text-sm">國立臺南大學 NUTN</p>
          <div className="relative mt-5 md:mt-0">
            <BrandLogo tone="plain" size={56} className="mb-2 md:mb-3 md:h-[72px] md:w-[72px]" />
            <h1 className="text-2xl font-bold text-balance sm:text-3xl md:text-4xl">{BRAND.name}</h1>
            <p className="mt-1 text-[15px] text-white/85">{BRAND.fullName}</p>
            <div className="mt-8 hidden md:block">
              <p lang="zh-Hant" className="font-kai text-3xl">
                {BRAND.motto}
              </p>
              <p className="mt-1.5 text-sm text-white/75">{BRAND.mottoVi}</p>
            </div>
          </div>
        </aside>

        <section className="flex flex-col justify-center px-6 py-8 sm:px-10 md:py-10" aria-labelledby="login-title">
          <h2 id="login-title" className="text-xl font-bold text-ink sm:text-2xl">
            Đăng nhập
          </h2>
          <p className="mt-1 mb-6 text-[15px] text-pretty text-muted">{BRAND.intro}</p>

          <form onSubmit={handleSubmit} className="space-y-3 text-left text-base" noValidate>
            <label className={inputWrap}>
              <Mail size={18} className="text-muted" />
              <input
                type="email"
                autoComplete="username"
                placeholder="Email học viên"
                aria-label="Email"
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
                aria-label="Mật khẩu"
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
                className="-mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition hover:bg-page hover:text-ink"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>

            {needCaptcha && <TurnstileWidget ref={turnstileRef} onToken={setCaptchaToken} />}

            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand py-2.5 font-bold text-white transition hover:bg-brand-dark active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
            >
              {submitting ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
              {submitting ? "Đang đăng nhập…" : "Đăng nhập"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted md:text-left">國立臺南大學 · National University of Tainan</p>
        </section>
      </div>
    </div>
  );
}
