export type CheckStatus = 'unchecked' | 'ok' | 'problem';
export type Severity = 'blocking' | 'warning' | 'info';
export type Route = 'calais-dover' | 'dunkerque-dover' | 'eurotunnel';
export type Direction = 'fr-uk' | 'uk-fr';

export interface CheckItem {
  id: string;
  label: string;
  detail?: string;
  severity: Severity;
  status: CheckStatus;
  iconName: string;
}

export interface CheckCategory {
  id: string;
  title: string;
  emoji: string;
  items: CheckItem[];
}

export interface TripRecord {
  id: string;
  date: string;
  route: Route;
  direction: Direction;
  score: 'GO' | 'ATTENTION' | 'NO-GO';
  checkedCount: number;
  totalCount: number;
  categories: CheckCategory[];
}
