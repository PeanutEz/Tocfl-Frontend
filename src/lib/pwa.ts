// Cài app (PWA): đăng ký service worker và giữ lại sự kiện `beforeinstallprompt` để nút "Cài app" gọi lúc người dùng bấm.

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

declare global {
  interface Window {
    __maomiInstallPrompt?: InstallPromptEvent | null;
  }
}

/** Sự kiện báo cho nút cài biết trạng thái cài đã đổi. */
export const INSTALL_EVENT = "maomi-install";

/**
 * Chạy sớm trong <head> (trước khi React hydrate) để không lỡ sự kiện `beforeinstallprompt`:
 * chặn thanh gợi ý mặc định, cất sự kiện vào window rồi báo cho nút cài.
 * Service worker chỉ đăng ký ở bản build (dev server không cần, tránh lưu nhầm file dev).
 */
export const PWA_INIT_SCRIPT = `(function(){
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__maomiInstallPrompt=e;window.dispatchEvent(new Event("${INSTALL_EVENT}"));});
window.addEventListener("appinstalled",function(){window.__maomiInstallPrompt=null;window.dispatchEvent(new Event("${INSTALL_EVENT}"));});
if(${process.env.NODE_ENV === "production"}&&"serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("${BASE_PATH}/sw.js",{scope:"${BASE_PATH}/"}).catch(function(){});});}
})();`;

export type InstallState = {
  /** Đang mở trong app đã cài (cửa sổ riêng, không có thanh địa chỉ). */
  standalone: boolean;
  /** Trình duyệt cho gọi hộp thoại cài ngay (Chrome, Edge, Samsung Internet…). */
  canPrompt: boolean;
  /** iPhone/iPad: không có hộp thoại cài, phải dùng Chia sẻ → Thêm vào MH chính. */
  ios: boolean;
};

export function readInstallState(): InstallState {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return { standalone, canPrompt: !!window.__maomiInstallPrompt, ios };
}

/** Mở hộp thoại cài của trình duyệt. Trả về true nếu người dùng đồng ý cài. */
export async function promptInstall(): Promise<boolean> {
  const e = window.__maomiInstallPrompt;
  if (!e) return false;
  window.__maomiInstallPrompt = null; // mỗi sự kiện chỉ gọi prompt() được một lần
  await e.prompt();
  const { outcome } = await e.userChoice;
  window.dispatchEvent(new Event(INSTALL_EVENT));
  return outcome === "accepted";
}
