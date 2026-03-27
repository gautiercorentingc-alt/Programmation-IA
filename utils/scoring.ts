import { CheckCategory } from '../data/types';

export type TripScore = 'GO' | 'ATTENTION' | 'NO-GO';

export interface ScoreDetail {
  score: TripScore;
  blockingProblems: number;
  warningProblems: number;
  uncheckedBlocking: number;
  checkedCount: number;
  totalCount: number;
  completionPercent: number;
}

export function computeScore(categories: CheckCategory[]): TripScore {
  const allItems = categories.flatMap((c) => c.items);

  const blockingProblems = allItems.filter(
    (item) => item.severity === 'blocking' && item.status === 'problem'
  );
  const warningProblems = allItems.filter(
    (item) => item.severity === 'warning' && item.status === 'problem'
  );
  const uncheckedBlocking = allItems.filter(
    (item) => item.severity === 'blocking' && item.status === 'unchecked'
  );

  if (blockingProblems.length > 0) return 'NO-GO';
  if (uncheckedBlocking.length > 0) return 'ATTENTION';
  if (warningProblems.length > 0) return 'ATTENTION';
  return 'GO';
}

export function computeScoreDetail(categories: CheckCategory[]): ScoreDetail {
  const allItems = categories.flatMap((c) => c.items);
  const totalCount = allItems.length;
  const checkedCount = allItems.filter((i) => i.status !== 'unchecked').length;

  const blockingProblems = allItems.filter(
    (i) => i.severity === 'blocking' && i.status === 'problem'
  ).length;
  const warningProblems = allItems.filter(
    (i) => i.severity === 'warning' && i.status === 'problem'
  ).length;
  const uncheckedBlocking = allItems.filter(
    (i) => i.severity === 'blocking' && i.status === 'unchecked'
  ).length;

  const score = computeScore(categories);
  const completionPercent = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  return {
    score,
    blockingProblems,
    warningProblems,
    uncheckedBlocking,
    checkedCount,
    totalCount,
    completionPercent,
  };
}

export function getScoreColor(score: TripScore): string {
  switch (score) {
    case 'GO':
      return '#00C896';
    case 'ATTENTION':
      return '#FFB300';
    case 'NO-GO':
      return '#FF4444';
  }
}

export function getScoreLabel(score: TripScore, language: 'fr' | 'en' = 'fr'): string {
  if (language === 'en') {
    switch (score) {
      case 'GO':
        return 'GO — Clear to board';
      case 'ATTENTION':
        return 'ATTENTION — Check required';
      case 'NO-GO':
        return 'NO-GO — Do not board';
    }
  }
  switch (score) {
    case 'GO':
      return 'GO — Embarquement autorisé';
    case 'ATTENTION':
      return 'ATTENTION — Vérification requise';
    case 'NO-GO':
      return 'NO-GO — Ne pas embarquer';
  }
}
