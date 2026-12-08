export interface Transfer {
  appid: number;
  active?: boolean;
  completed?: boolean;
}
export interface DownloadStore {
  ScheduledTransfers?: Transfer[];
  UnqueuedTransfers?: Transfer[];
  CurrentViewingRemoteClientID?: string | number;
}

// Snapshot the IDs: the Steam store can change synchronously during enqueue.
export function pendingIds(store?: DownloadStore): number[] {
  const items = [...(store?.ScheduledTransfers ?? []), ...(store?.UnqueuedTransfers ?? [])];
  return [...new Set(items.filter(item => !item.active && !item.completed && Number.isSafeInteger(item.appid) && item.appid > 0).map(item => item.appid))];
}

export async function queueAll(store: DownloadStore, queue: (appid: number, remoteId: string) => unknown) {
  const ids = pendingIds(store);
  const remoteId = String(store.CurrentViewingRemoteClientID ?? '0');
  const errors: number[] = [];
  for (const id of ids) {
    try {
      await queue(id, remoteId);
    } catch (error) {
      errors.push(id);
      console.error('[Steam Update All] QueueAppUpdate failed:', id, error);
    }
  }
  return { requested: ids.length, errors };
}
