export type VisitOutcome =
  | 'successful'
  | 'not_available'
  | 'follow_up';

export type SyncStatus =
  | 'pending'
  | 'syncing'
  | 'synced'
  | 'failed';

export interface Visit {
  id: string;
  shop_name: string;
  outcome: VisitOutcome;
  note: string;
  created_at: string;
  sync_status: SyncStatus;
  synced_at: string | null;
  retry_count: number;
  last_error: string | null;
}

export interface CreateVisitInput {
  shop_name: string;
  outcome: VisitOutcome;
  note: string;
}