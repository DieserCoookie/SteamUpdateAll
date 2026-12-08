(() => {
const modules = {}; const cache = {};
function require(name) { if(cache[name]) return cache[name].exports; const module = {exports:{}}; cache[name] = module; modules[name](module,module.exports,require); return module.exports; }
modules["./locales"] = function(module,exports,require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.locales = void 0;
exports.languageFor = languageFor;
// Steam client API language code -> [BCP-47, button label].
exports.locales = {
    english: ['en', 'Update all'],
    german: ['de', 'Alle aktualisieren'],
    french: ['fr', 'Tout mettre à jour'],
    spanish: ['es', 'Actualizar todo'],
    latam: ['es-419', 'Actualizar todo'],
    italian: ['it', 'Aggiorna tutto'],
    portuguese: ['pt', 'Atualizar tudo'],
    brazilian: ['pt-BR', 'Atualizar tudo'],
    russian: ['ru', 'Обновить всё'],
    ukrainian: ['uk', 'Оновити все'],
    polish: ['pl', 'Aktualizuj wszystko'],
    turkish: ['tr', 'Tümünü güncelle'],
    schinese: ['zh-CN', '全部更新'],
    tchinese: ['zh-TW', '全部更新'],
    japanese: ['ja', 'すべて更新'],
    koreana: ['ko', '모두 업데이트'],
    dutch: ['nl', 'Alles bijwerken'],
    swedish: ['sv', 'Uppdatera alla'],
    norwegian: ['no', 'Oppdater alle'],
    danish: ['da', 'Opdater alle'],
    finnish: ['fi', 'Päivitä kaikki'],
    czech: ['cs', 'Aktualizovat vše'],
    hungarian: ['hu', 'Összes frissítése'],
    romanian: ['ro', 'Actualizează tot'],
    bulgarian: ['bg', 'Обновяване на всички'],
    greek: ['el', 'Ενημέρωση όλων'],
    thai: ['th', 'อัปเดตทั้งหมด'],
    vietnamese: ['vi', 'Cập nhật tất cả'],
    indonesian: ['id', 'Perbarui semua'],
    malay: ['ms', 'Kemas kini semua'],
    arabic: ['ar', 'تحديث الكل'],
};
function languageFor(raw) {
    const key = String(raw ?? '').toLowerCase().replace(/_/g, '-');
    if (Object.prototype.hasOwnProperty.call(exports.locales, key))
        return exports.locales[key];
    if (key === 'korean')
        return exports.locales.koreana;
    if (key === 'zh-hant' || key === 'zh-hk' || key === 'zh-mo')
        return exports.locales.tchinese;
    if (key.startsWith('zh-'))
        return key.includes('hant') ? exports.locales.tchinese : exports.locales.schinese;
    if (key === 'zh')
        return exports.locales.schinese;
    if (key === 'nb' || key === 'nn' || key.startsWith('nb-') || key.startsWith('nn-'))
        return exports.locales.norwegian;
    const all = Object.values(exports.locales);
    return all.find(([tag]) => tag.toLowerCase() === key)
        ?? all.find(([tag]) => tag.toLowerCase() === key.split('-')[0])
        ?? exports.locales.english;
}

};
modules["./downloads"] = function(module,exports,require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pendingIds = pendingIds;
exports.queueAll = queueAll;
// Snapshot the IDs: the Steam store can change synchronously during enqueue.
function pendingIds(store) {
    const items = [...(store?.ScheduledTransfers ?? []), ...(store?.UnqueuedTransfers ?? [])];
    return [...new Set(items.filter(item => !item.active && !item.completed && Number.isSafeInteger(item.appid) && item.appid > 0).map(item => item.appid))];
}
async function queueAll(store, queue) {
    const ids = pendingIds(store);
    const remoteId = String(store.CurrentViewingRemoteClientID ?? '0');
    const errors = [];
    for (const id of ids) {
        try {
            await queue(id, remoteId);
        }
        catch (error) {
            errors.push(id);
            console.error('[Steam Update All] QueueAppUpdate failed:', id, error);
        }
    }
    return { requested: ids.length, errors };
}

};
modules["./ui"] = function(module,exports,require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.install = install;
const locales_1 = require("./locales");
const downloads_1 = require("./downloads");
const ID = 'steam-update-all-button';
const KEY = '__steamUpdateAllCleanup';
const LOG = '[Steam Update All]';
function install(host = window) {
    host[KEY]?.();
    let button;
    let busy = false;
    let stopped = false;
    let language;
    let timer;
    function mainDocument() {
        try {
            return host.g_PopupManager?.GetExistingPopup?.('SP Desktop_uid0')?.m_popup?.document
                ?? (host.document.body ? host.document : undefined);
        }
        catch {
            return undefined;
        }
    }
    function routeIsDownloads(doc) {
        const path = host.MainWindowBrowserManager?.m_lastLocation?.pathname ?? '';
        const route = [path, doc.location.pathname, doc.location.hash];
        if (route.some(p => /(?:^|\/)downloads(?:\/|[?#]|$)/i.test(p)))
            return true;
        // Some client builds expose the route only as a CSS module on the page.
        return !!doc.querySelector('[class*="downloads_DownloadsPage"], [class*="downloads_DownloadsContainer"], [class*="downloads_DownloadsRoot"]');
    }
    function removeButton() { button?.remove(); button = undefined; }
    function mount(doc) {
        doc.getElementById(ID)?.remove();
        const el = doc.createElement('button');
        el.id = ID;
        el.type = 'button';
        el.style.cssText = 'background:linear-gradient(90deg,#316282,#284d6b);color:#e5f3ff;border:0;border-radius:2px;padding:6px 12px;font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer;flex:none;';
        el.addEventListener('mouseenter', () => { if (!el.disabled)
            el.style.filter = 'brightness(1.25)'; });
        el.addEventListener('mouseleave', () => { el.style.filter = ''; });
        el.addEventListener('click', async () => {
            const store = host.downloadsStore;
            const api = host.SteamClient?.Downloads;
            if (busy || stopped || !store || !api || !routeIsDownloads(doc))
                return;
            busy = true;
            refresh();
            try {
                const result = await (0, downloads_1.queueAll)(store, (id, remote) => api.QueueAppUpdate(id, remote));
                console.info(LOG, 'Queue requests:', result.requested, 'Errors:', result.errors);
            }
            catch (err) {
                console.error(LOG, err);
            }
            finally {
                busy = false;
                if (!stopped)
                    refresh();
            }
        });
        // Prefer a header anchor. Only inspect the live downloads page, not the library.
        const candidates = doc.querySelectorAll('a, button, span, div');
        const anchor = Array.from(candidates).find(node => node.childElementCount === 0 && /^(Automatische Updates (aktiviert|deaktiviert)|Automatic updates (enabled|disabled))$/i.test(node.textContent?.trim() ?? ''));
        if (anchor?.parentElement) {
            el.style.marginInlineEnd = '10px';
            anchor.parentElement.insertBefore(el, anchor);
        }
        else {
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
        if (stopped)
            return;
        try {
            const doc = mainDocument();
            const store = host.downloadsStore;
            if (!doc?.body || !store || !routeIsDownloads(doc)) {
                removeButton();
                return;
            }
            if (!button?.isConnected || button.ownerDocument !== doc) {
                removeButton();
                button = mount(doc);
            }
            const [tag, label] = (0, locales_1.languageFor)(language ?? new URLSearchParams(host.location.search).get('LANGUAGE') ?? doc.documentElement.lang ?? 'english');
            const count = (0, downloads_1.pendingIds)(store).length;
            const text = `${label} (${new Intl.NumberFormat(tag).format(count)})${busy ? ' …' : ''}`;
            if (button.textContent !== text)
                button.textContent = text;
            button.lang = tag;
            button.dir = tag === 'ar' ? 'rtl' : 'auto';
            button.disabled = busy || count === 0 || !host.SteamClient?.Downloads?.QueueAppUpdate;
            button.style.opacity = button.disabled ? '0.5' : '1';
            button.style.cursor = button.disabled ? 'default' : 'pointer';
        }
        catch (err) {
            removeButton();
            console.warn(LOG, 'UI unavailable:', err);
        }
    }
    try {
        host.SteamClient?.Settings?.GetCurrentLanguage?.().then(value => { language = value; refresh(); }).catch(() => { });
    }
    catch { /* use the locale from the Steam context */ }
    timer = setInterval(refresh, 750);
    refresh();
    function cleanup() { stopped = true; clearInterval(timer); removeButton(); if (host[KEY] === cleanup)
        delete host[KEY]; }
    host[KEY] = cleanup;
    return cleanup;
}

};
require("./ui").install();
})();
