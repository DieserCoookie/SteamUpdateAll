import { languageFor } from './locales';
import { pendingIds, queueAll, type DownloadStore } from './downloads';

const ID = 'steam-update-all-button';
const KEY = '__steamUpdateAllCleanup';
const LOG = '[Steam Update All]';
type SteamWindow = Window & {
  downloadsStore?: DownloadStore;
  SteamClient?: {
    Downloads?: { QueueAppUpdate: (appid: number, remoteId: string) => unknown };
    Settings?: { GetCurrentLanguage?: () => Promise<string> };
  };
  MainWindowBrowserManager?: { m_lastLocation?: { pathname?: string } };
  g_PopupManager?: { GetExistingPopup?: (name: string) => { m_popup?: Window } | undefined };
  [KEY]?: () => void;
};

export function install(host: SteamWindow = window as SteamWindow): () => void {
  host[KEY]?.();
  let button: HTMLButtonElement | undefined;
  let busy = false;
  let stopped = false;
  let language: string | undefined;
  let timer: ReturnType<typeof setInterval>;

  function mainDocument(): Document | undefined {
    try {
      return host.g_PopupManager?.GetExistingPopup?.('SP Desktop_uid0')?.m_popup?.document
        ?? (host.document.body ? host.document : undefined);
    } catch { return undefined; }
  }

  function routeIsDownloads(doc: Document): boolean {
    const path = host.MainWindowBrowserManager?.m_lastLocation?.pathname ?? '';
    const route = [path, doc.location.pathname, doc.location.hash];
    if (route.some(p => /(?:^|\/)downloads(?:\/|[?#]|$)/i.test(p))) return true;
    // Some client builds expose the route only as a CSS module on the page.
    return !!doc.querySelector('[class*="downloads_DownloadsPage"], [class*="downloads_DownloadsContainer"], [class*="downloads_DownloadsRoot"]');
  }

  function removeButton() { button?.remove(); button = undefined; }

  function mount(doc: Document): HTMLButtonElement {
    doc.getElementById(ID)?.remove();
    const el = doc.createElement('button');
    el.id = ID;
    el.type = 'button';
    el.style.cssText = 'background:linear-gradient(90deg,#316282,#284d6b);color:#e5f3ff;border:0;border-radius:2px;padding:6px 12px;font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer;flex:none;';
    el.addEventListener('mouseenter', () => { if (!el.disabled) el.style.filter = 'brightness(1.25)'; });
    el.addEventListener('mouseleave', () => { el.style.filter = ''; });
    el.addEventListener('click', async () => {
      const store = host.downloadsStore;
      const api = host.SteamClient?.Downloads;
      if (busy || stopped || !store || !api || !routeIsDownloads(doc)) return;
      busy = true;
      refresh();
      try {
        const result = await queueAll(store, (id, remote) => api.QueueAppUpdate(id, remote));
        console.info(LOG, 'Queue requests:', result.requested, 'Errors:', result.errors);
      } catch (err) { console.error(LOG, err); }
      finally { busy = false; if (!stopped) refresh(); }
    });
    // Prefer a header anchor. Only inspect the live downloads page, not the library.
    const candidates = doc.querySelectorAll('a, button, span, div');
    const anchor = Array.from(candidates).find(node => node.childElementCount === 0 && /^(Automatische Updates (aktiviert|deaktiviert)|Automatic updates (enabled|disabled))$/i.test(node.textContent?.trim() ?? ''));
    if (anchor?.parentElement) {
      el.style.marginInlineEnd = '10px';
      anchor.parentElement.insertBefore(el, anchor);
    } else {
      // Theme/locale-independent fallback, only visible on the downloads page.
      el.style.position = 'fixed';
      el.style.top = '88px';
      el.style.insetInlineEnd = '52px';
      el.style.zIndex = '100';
      doc.body.appendChild(el);
    }
    return el;
  }

  function refresh() {
    if (stopped) return;
    try {
      const doc = mainDocument();
      const store = host.downloadsStore;
      if (!doc?.body || !store || !routeIsDownloads(doc)) { removeButton(); return; }
      if (!button?.isConnected || button.ownerDocument !== doc) { removeButton(); button = mount(doc); }
      const [tag, label] = languageFor(language ?? new URLSearchParams(host.location.search).get('LANGUAGE') ?? doc.documentElement.lang ?? 'english');
      const count = pendingIds(store).length;
      const text = `${label} (${new Intl.NumberFormat(tag).format(count)})${busy ? ' …' : ''}`;
      if (button.textContent !== text) button.textContent = text;
      button.lang = tag;
      button.dir = tag === 'ar' ? 'rtl' : 'auto';
      button.disabled = busy || count === 0 || !host.SteamClient?.Downloads?.QueueAppUpdate;
      button.style.opacity = button.disabled ? '0.5' : '1';
      button.style.cursor = button.disabled ? 'default' : 'pointer';
    } catch (err) { removeButton(); console.warn(LOG, 'UI unavailable:', err); }
  }

  try {
    host.SteamClient?.Settings?.GetCurrentLanguage?.().then(value => { language = value; refresh(); }).catch(() => {});
  } catch { /* use the locale from the Steam context */ }
  timer = setInterval(refresh, 750);
  refresh();
  function cleanup() { stopped = true; clearInterval(timer); removeButton(); if (host[KEY] === cleanup) delete host[KEY]; }
  host[KEY] = cleanup;
  return cleanup;
}
