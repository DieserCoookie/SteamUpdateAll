// Steam client API language code -> [BCP-47, button label].
export const locales: Record<string, [string, string]> = {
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

export function languageFor(raw: unknown): [string, string] {
  const key = String(raw ?? '').toLowerCase().replace(/_/g, '-');
  if (Object.prototype.hasOwnProperty.call(locales, key)) return locales[key];
  if (key === 'korean') return locales.koreana;
  if (key === 'zh-hant' || key === 'zh-hk' || key === 'zh-mo') return locales.tchinese;
  if (key.startsWith('zh-')) return key.includes('hant') ? locales.tchinese : locales.schinese;
  if (key === 'zh') return locales.schinese;
  if (key === 'nb' || key === 'nn' || key.startsWith('nb-') || key.startsWith('nn-')) return locales.norwegian;
  const all = Object.values(locales);
  return all.find(([tag]) => tag.toLowerCase() === key)
    ?? all.find(([tag]) => tag.toLowerCase() === key.split('-')[0])
    ?? locales.english;
}
