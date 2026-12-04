"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowUp, Menu } from "lucide-react";
import { useUser } from "@/components/auth/AuthGate";
import AppHeader from "@/components/layout/AppHeader";
import TabBar from "@/components/layout/TabBar";
import MobileMenu from "@/components/layout/MobileMenu";
import SettingsDialog from "@/components/layout/SettingsDialog";
import Footer from "@/components/layout/Footer";
import { PRACTICE_TABS, type PracticeTabId } from "@/components/layout/nav";
import SearchBox, { type Suggestion } from "@/components/ui/SearchBox";
import { clearMyProfile, useMyProfile } from "@/lib/my-profile";
import { requestSessionCheck } from "@/lib/account-status";
import { consumeCacheClearedFlag } from "@/lib/data";
import { restoreLastPage, saveLastPage } from "@/lib/last-page";
import { db } from "@/lib/db";
import { flushUsage } from "@/lib/usage-stats";
import { buildRadicalIndex } from "@/lib/radicals";
import { useScrollY } from "@/hooks/use-scroll-y";
import { getUnsavedAnswers } from "@/lib/practice/unsaved-work";
import { pauseAllAudio } from "@/lib/practice/exams";
import { stopSpeaking } from "@/lib/practice/speech";
import { loadVocab, normalizeVi, removeTones, type VocabWord } from "@/lib/practice/vocab";
import type { LessonData } from "@/lib/practice/lessonParser";
import { RADICALS_214 } from "@/data/practice/radicals214";
import { READING_PASSAGES } from "@/data/practice/readingPassages";
import ConfirmDialog from "./exam/ExamConfirmDialog";
import ExamTab from "./exam/ExamTab";
import { TypingPractice } from "./TypingPractice";
import { ReadingLibrary } from "./ReadingLibrary";
import type { TocflLevel } from "./LevelFilter";

/** Lúc đăng xuất, chờ gửi số đếm lượt sử dụng (của khu Từ điển) tối đa chừng này. */
const LOGOUT_FLUSH_MAX_MS = 1500;

/** Đọc tab / bài đọc trên URL (?tab=reading&p=bai-1). Chỉ gọi trong effect (sau khi URL đã đổi xong). */
function pageFromUrl(): { tab: PracticeTabId; reading: string | null } {
  const q = new URLSearchParams(window.location.search);
  const t = q.get("tab");
  const tab: PracticeTabId = t === "reading" || t === "exam" ? t : "typing";
  const p = q.get("p");
  const reading = tab === "reading" && p && READING_PASSAGES.some((x) => x.id === p) ? p : null;
  return { tab, reading };
}

/** Khu Luyện tập ("/practice/"): luyện gõ Pinyin, luyện đọc, luyện thi TOCFL. */
export function PracticeApp({ lesson }: { lesson: LessonData }) {
  const router = useRouter();
  const user = useUser();
  const email = user.email ?? "";
  const me = useMyProfile(user);
  // Tên hiện trên menu tài khoản: họ tên trong hồ sơ, chưa có thì email
  const displayName = me.profile?.name || email;
  const [signingOut, setSigningOut] = useState(false);
  // Số câu đã chọn mà chưa nộp lúc bấm đăng xuất; null = không hỏi
  const [logoutUnsaved, setLogoutUnsaved] = useState<number | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollY = useScrollY();
  const scrolled = scrollY > 120;
  const showToTop = scrollY > 500;

  // Vừa xoá bộ nhớ đệm (trang tự tải lại): báo cho học viên biết
  useEffect(() => {
    if (consumeCacheClearedFlag()) toast.success("Đã xoá bộ nhớ đệm", { description: "Dữ liệu đã được tải lại bản mới nhất." });
  }, []);

  const [activeTab, setActiveTab] = useState<PracticeTabId>("typing");
  // Luyện đọc: bài đang mở, null = đang xem danh sách
  const [readingOpenId, setReadingOpenId] = useState<string | null>(null);
  const [urlRestored, setUrlRestored] = useState(false);

  // Khôi phục tab / bài đọc từ URL; vào "/practice/" không kèm query thì mở lại trang lần trước
  useEffect(() => {
    restoreLastPage(email, "practice");
    const { tab, reading } = pageFromUrl();
    setActiveTab(tab);
    setReadingOpenId(reading);
    setUrlRestored(true);
  }, [email]);

  // Ghi tab / bài đọc đang mở lên URL và nhớ theo email để lần sau mở lại đúng chỗ
  useEffect(() => {
    if (!urlRestored) return;
    const q = new URLSearchParams();
    if (activeTab !== "typing") q.set("tab", activeTab);
    if (activeTab === "reading" && readingOpenId) q.set("p", readingOpenId);
    const qs = q.toString();
    saveLastPage(email, qs, "practice");
    const { pathname, search, hash } = window.location;
    const url = `${pathname}${qs ? `?${qs}` : ""}${hash}`;
    if (url !== `${pathname}${search}${hash}`) window.history.replaceState(window.history.state, "", url);
  }, [urlRestored, activeTab, readingOpenId, email]);

  // Luyện thi: chỉ tải đề khi mở tab lần đầu, sau đó giữ (ẩn) để không mất bài đang làm
  const [examOpened, setExamOpened] = useState(false);
  useEffect(() => {
    if (activeTab === "exam") setExamOpened(true);
  }, [activeTab]);

  // Chiều cao thanh dính, ghi vào biến CSS --sticky-h để các thanh dính bên dưới nằm ngay dưới nó
  const stickyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--sticky-h", `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--sticky-h");
    };
  }, []);

  // Rời khu Luyện tập (sang Từ điển) thì dừng mọi âm thanh đang phát
  useEffect(
    () => () => {
      stopSpeaking();
      pauseAllAudio();
    },
    [],
  );

  const switchTab = (next: PracticeTabId) => {
    // Bấm tab Luyện đọc (kể cả khi đang mở một bài) là về danh sách bài đọc
    if (next === "reading") setReadingOpenId(null);
    if (next === activeTab) return;
    requestSessionCheck(); // tài khoản vừa bị xoá thì bị đá ra ngay khi chuyển tab
    stopSpeaking();
    pauseAllAudio();
    setActiveTab(next);
  };

  const doLogout = async () => {
    setLogoutUnsaved(null);
    setSigningOut(true);
    stopSpeaking();
    pauseAllAudio();
    // Gửi số đếm còn lại khi vẫn còn quyền ghi, nhưng không để học viên chờ lâu
    await Promise.race([flushUsage(user), new Promise((resolve) => setTimeout(resolve, LOGOUT_FLUSH_MAX_MS))]);
    try {
      await db.auth.signOut();
      clearMyProfile();
      // Bỏ query trên URL để người đăng nhập sau mở trang của chính họ, không mở theo trang vừa rồi
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.hash);
      toast("Bạn đã đăng xuất", { description: "Hẹn gặp lại ở buổi luyện tập tới!" });
    } catch {
      setSigningOut(false);
      toast.error("Chưa đăng xuất được, vui lòng thử lại.");
    }
  };

  const handleLogout = () => {
    const unsaved = getUnsavedAnswers();
    if (unsaved > 0) setLogoutUnsaved(unsaved);
    else void doLogout();
  };

  // --- Ô tìm kiếm: chiều tra Trung -> Việt / Việt -> Trung ---
  const [searchQuery, setSearchQuery] = useState("");
  const [searchDir, setSearchDir] = useState<"zh" | "vi">("zh");
  // Từ vựng A1 + A2 cho ô tìm kiếm và bảng tra bộ thủ: chỉ tải khi người dùng bắt đầu dùng ô tìm kiếm
  const [searchUsed, setSearchUsed] = useState(false);
  const [searchVocab, setSearchVocab] = useState<(VocabWord & { level: TocflLevel })[]>([]);
  useEffect(() => {
    if (!searchUsed) return;
    let alive = true;
    Promise.all([loadVocab("A1"), loadVocab("A2")])
      .then(([a1, a2]) => {
        if (alive) setSearchVocab([...a1.map((w) => ({ ...w, level: "A1" as const })), ...a2.map((w) => ({ ...w, level: "A2" as const }))]);
      })
      .catch(() => {
        // Không tải được thì ô tìm kiếm vẫn tra Bài 1 và bộ thủ
      });
    return () => {
      alive = false;
    };
  }, [searchUsed]);

  const closeSearch = () => setSearchQuery("");

  // Gợi ý: từ vựng Bài 1, từ vựng TOCFL A1/A2 (mở khu Từ điển), 214 bộ thủ. Khớp chính xác xếp lên trước.
  const searchSuggestions = useMemo<Suggestion[]>(() => {
    const raw = searchQuery.trim();
    if (!raw) return [];
    const tone = removeTones(raw);
    const vi = normalizeVi(raw);
    const zh = searchDir === "zh";
    type Hit = Suggestion & { rank: number };
    const hits: Hit[] = [];
    const seen = new Set<string>();

    const line = (hanzi: string, pinyin: string, meaning: string) => (
      <>
        <strong lang="zh-Hant">{hanzi}</strong> {pinyin && <span className="text-subtle">({pinyin})</span>}{" "}
        <span className="text-sm text-subtle">{meaning}</span>
      </>
    );
    const matchZh = (hanzi: string, pinyin: string) => {
      const py = removeTones(pinyin);
      if (hanzi === raw || py === tone) return 0;
      if (hanzi.includes(raw) || (tone.length >= 2 && py.startsWith(tone))) return 1;
      return -1;
    };
    const matchVi = (...texts: string[]) => {
      if (vi.length < 1) return -1;
      const norm = texts.map(normalizeVi);
      if (norm.some((t) => t === vi || t.split(" , ").includes(vi))) return 0;
      if (norm.some((t) => ` ${t} `.includes(` ${vi} `))) return 1;
      if (vi.length >= 2 && norm.some((t) => t.includes(vi))) return 2;
      return -1;
    };

    for (const v of lesson.allVocab) {
      const hanzi = v.hanzi.split("/")[0].trim();
      const rank = zh ? matchZh(hanzi, v.pinyin) : matchVi(v.meaning);
      if (rank < 0) continue;
      seen.add(hanzi);
      hits.push({
        rank,
        key: `b1-${v.id}`,
        primary: line(hanzi, v.pinyin, v.meaning),
        secondary: "Bài 1",
        onSelect: () => {
          closeSearch();
          switchTab("reading");
          setReadingOpenId("bai-1");
        },
      });
    }

    for (const w of searchVocab) {
      if (seen.has(w.w)) continue;
      const rank = zh ? matchZh(w.w, w.py) : matchVi(w.vn, w.hv);
      if (rank < 0) continue;
      seen.add(w.w);
      hits.push({
        rank: rank + 0.5,
        key: w.id,
        primary: line(w.w, w.py, w.vn),
        secondary: `Từ điển ${w.level}`,
        onSelect: () => {
          closeSearch();
          router.push(`/?w=${encodeURIComponent(w.w)}`);
        },
      });
    }

    for (const r of RADICALS_214) {
      const rank = zh
        ? r.radical === raw || r.variants.includes(raw) || String(r.id) === raw || removeTones(r.pinyin) === tone
          ? 0.2
          : -1
        : matchVi(r.sinoVietnamese, r.meaning);
      if (rank < 0) continue;
      hits.push({
        rank: rank + 0.2,
        key: `r-${r.id}`,
        primary: line(r.radical, r.pinyin, `${r.sinoVietnamese}: ${r.meaning}`),
        secondary: `Bộ thủ #${r.id}`,
        onSelect: () => {
          closeSearch();
          // Tab 214 Bộ thủ nằm ở khu Từ điển: mở sẵn chi tiết bộ thủ đó
          router.push(`/?tab=radicals&r=${r.id}`);
        },
      });
    }

    return hits.sort((a, b) => a.rank - b.rank).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, searchDir, lesson.allVocab, searchVocab]);

  const submitSearch = (raw: string) => {
    if (!raw.trim()) return;
    if (searchSuggestions.length > 0) {
      searchSuggestions[0].onSelect();
      return;
    }
    toast.info(`Không tìm thấy kết quả cho “${raw.trim()}”.`, {
      description:
        searchDir === "zh"
          ? "Đang tra Trung sang Việt. Gõ tiếng Việt thì đổi sang Việt sang Trung."
          : "Đang tra Việt sang Trung. Gõ chữ Hán hoặc pinyin thì đổi sang Trung sang Việt.",
    });
  };

  // Bảng tra bộ thủ trong ô tìm kiếm: chỉ gồm chữ có trong dữ liệu để chọn chữ nào cũng ra kết quả
  const searchRadicalIndex = useMemo(
    () => buildRadicalIndex([...lesson.allVocab.map((v) => v.hanzi), ...searchVocab.map((w) => w.w)]),
    [lesson.allVocab, searchVocab],
  );

  // Chữ chọn từ bảng vẽ tay / bộ thủ: nối vào từ khoá, chuyển sang chiều Trung -> Việt
  const insertSearchChar = (ch: string) => {
    setSearchUsed(true);
    setSearchQuery((q) => (searchDir === "zh" ? q : "") + ch);
    setSearchDir("zh");
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] rounded-lg bg-surface p-2 shadow-[0_5px_15px_rgba(0,0,0,0.1)] sm:w-[96%] sm:p-5">
      <AppHeader
        section="practice"
        name={displayName}
        email={email}
        signingOut={signingOut}
        onLogout={handleLogout}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* Thanh tìm kiếm + tab: dính lên đầu màn hình khi cuộn xuống.
          Màn hình nhỏ: một hàng gồm nút menu + ô tìm kiếm, các tab nằm trong menu trượt. */}
      <div
        ref={stickyRef}
        className={`on-brand sticky top-0 z-40 rounded-b-lg bg-brand/95 px-2.5 py-2.5 text-center text-white backdrop-blur-md backdrop-saturate-150 transition-shadow sm:px-4 ${
          scrolled ? "shadow-[0_8px_24px_rgba(0,0,0,0.25)]" : ""
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25 active:scale-95 sm:hidden"
          >
            <Menu size={22} />
          </button>
          <div
            className="min-w-0 flex-1"
            onFocusCapture={() => setSearchUsed(true)}
            onPointerDownCapture={() => setSearchUsed(true)}
          >
            <SearchBox
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={submitSearch}
              suggestions={searchSuggestions}
              direction={{
                active: searchDir,
                label: searchDir === "zh" ? "Đang tra Trung sang Việt" : "Đang tra Việt sang Trung",
                onToggle: () => setSearchDir((d) => (d === "zh" ? "vi" : "zh")),
              }}
              charTools={{ radicals: searchRadicalIndex, onInsert: insertSearchChar }}
              placeholder={searchDir === "zh" ? "Gõ chữ Hán hoặc pinyin: 你好, nihao…" : "Gõ tiếng Việt: xin chào, bạn bè…"}
            />
          </div>
        </div>

        <TabBar tabs={PRACTICE_TABS} current={activeTab} onSelect={switchTab} />
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        section="practice"
        tabs={PRACTICE_TABS}
        current={activeTab}
        onSelect={(id) => {
          setMenuOpen(false);
          switchTab(id as PracticeTabId);
          window.scrollTo({ top: 0 });
        }}
        name={displayName}
        email={email}
        signingOut={signingOut}
        onLogout={() => {
          setMenuOpen(false);
          handleLogout();
        }}
        onOpenSettings={() => {
          setMenuOpen(false);
          setSettingsOpen(true);
        }}
      />

      <main className="mt-4 sm:mt-5">
        {urlRestored && (
          <div key={activeTab} className="tab-enter">
            {activeTab === "typing" && <TypingPractice lesson={lesson} />}
            {activeTab === "reading" && <ReadingLibrary passages={READING_PASSAGES} openId={readingOpenId} onOpen={setReadingOpenId} />}
          </div>
        )}
        {examOpened && (
          <div hidden={activeTab !== "exam"} className="tab-enter">
            <ExamTab />
          </div>
        )}
      </main>

      <ConfirmDialog
        open={logoutUnsaved !== null}
        title="Đăng xuất khi chưa nộp bài?"
        description={`Bạn có ${logoutUnsaved ?? 0} câu đã chọn nhưng chưa nộp. Đăng xuất sẽ mất các câu này.`}
        confirmLabel="Đăng xuất"
        cancelLabel="Ở lại làm tiếp"
        onConfirm={() => void doLogout()}
        onCancel={() => setLogoutUnsaved(null)}
      />

      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} email={email} me={me} />

      <Footer section="practice" onSelectTab={(id) => switchTab(id as PracticeTabId)} />

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Lên đầu trang"
        title="Lên đầu trang"
        className={`fixed bottom-4 right-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_16px_rgba(178,34,34,0.4)] transition-all duration-300 hover:bg-brand-dark active:scale-95 sm:bottom-6 sm:right-6 sm:h-12 sm:w-12 ${
          showToTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={22} strokeWidth={2.5} />
      </button>
    </div>
  );
}
