export interface CompetitorStore {
  id: string;
  domain: string;
  icon?: string;
  numberOfProducts: number;
  syncIntervalDays: number;
  isSync: boolean;
  lastChanges?: Date;
  lastCheck?: Date;
  alerts: boolean;
}
