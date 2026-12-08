import { test, expect } from 'bun:test';
import { pendingIds, queueAll } from '../frontend/downloads';
import { languageFor, locales } from '../frontend/locales';

test('deduplicates and ignores active and completed entries', () => {
  expect(pendingIds({ScheduledTransfers:[{appid:1},{appid:2,active:true},{appid:3,completed:true}],UnqueuedTransfers:[{appid:1},{appid:4}]})).toEqual([1,4]);
});
test('snapshots app ids, forwards remote id and continues after errors', async () => {
  const store = {ScheduledTransfers:[{appid:1},{appid:2},{appid:3}], CurrentViewingRemoteClientID:'42'};
  const calls: unknown[] = [];
  const result = await queueAll(store, (id, remote) => {calls.push([id,remote]);store.ScheduledTransfers.length=0;if(id===2) throw Error('test');});
  expect(calls).toEqual([[1,'42'],[2,'42'],[3,'42']]);
  expect(result).toEqual({requested:3,errors:[2]});
});
test('locales and fallback', () => {
  expect(Object.keys(locales)).toHaveLength(31);
  expect(languageFor('german')[1]).toBe('Alle aktualisieren');
  expect(languageFor('pt-BR')).toEqual(locales.brazilian);
  expect(languageFor('zh-Hant')).toEqual(locales.tchinese);
  expect(languageFor('xx')).toEqual(locales.english);
});
