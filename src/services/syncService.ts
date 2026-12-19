import NetInfo from '@react-native-community/netinfo';

import { uploadVisit } from './api';

import {
  getPendingVisits,
  updateVisitSyncStatus,
} from '../database/visitRepository';

let isSyncing = false;

export const syncPendingVisits = async (): Promise<void> => {
  if (isSyncing) {
    return;
  }

  const network = await NetInfo.fetch();

  if (
    !network.isConnected ||
    network.isInternetReachable === false
  ) {
    return;
  }

  isSyncing = true;

  try {
    const pendingVisits = await getPendingVisits();

    for (const visit of pendingVisits) {
      try {
        await updateVisitSyncStatus(visit.id, 'syncing');

        await uploadVisit(visit);

        await updateVisitSyncStatus(visit.id, 'synced');
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Sync failed';

        await updateVisitSyncStatus(
          visit.id,
          'failed',
          message,
        );
      }
    }
  } finally {
    isSyncing = false;
  }
};