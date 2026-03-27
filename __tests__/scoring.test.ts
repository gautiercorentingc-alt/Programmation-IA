import { computeScore, computeScoreDetail } from '../utils/scoring';
import { CheckCategory } from '../data/types';

function makeCategory(items: { severity: string; status: string }[]): CheckCategory {
  return {
    id: 'test',
    title: 'Test',
    emoji: '🧪',
    items: items.map((i, idx) => ({
      id: `item-${idx}`,
      label: `Item ${idx}`,
      severity: i.severity as any,
      status: i.status as any,
      iconName: 'Check',
    })),
  };
}

describe('computeScore', () => {
  it('returns GO when all blocking items are ok', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'ok' },
        { severity: 'warning', status: 'ok' },
        { severity: 'info', status: 'ok' },
      ]),
    ];
    expect(computeScore(cats)).toBe('GO');
  });

  it('returns NO-GO when a blocking item has problem status', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'ok' },
        { severity: 'blocking', status: 'problem' },
      ]),
    ];
    expect(computeScore(cats)).toBe('NO-GO');
  });

  it('returns ATTENTION when a blocking item is unchecked', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'ok' },
        { severity: 'blocking', status: 'unchecked' },
      ]),
    ];
    expect(computeScore(cats)).toBe('ATTENTION');
  });

  it('returns ATTENTION when a warning item has problem status', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'ok' },
        { severity: 'warning', status: 'problem' },
      ]),
    ];
    expect(computeScore(cats)).toBe('ATTENTION');
  });

  it('returns NO-GO even if there are also unchecked blocking items', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'problem' },
        { severity: 'blocking', status: 'unchecked' },
      ]),
    ];
    expect(computeScore(cats)).toBe('NO-GO');
  });

  it('returns GO with empty categories', () => {
    expect(computeScore([])).toBe('GO');
  });

  it('ignores unchecked warning items for score', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'ok' },
        { severity: 'warning', status: 'unchecked' },
      ]),
    ];
    expect(computeScore(cats)).toBe('GO');
  });
});

describe('computeScoreDetail', () => {
  it('calculates correct checked count', () => {
    const cats = [
      makeCategory([
        { severity: 'blocking', status: 'ok' },
        { severity: 'blocking', status: 'unchecked' },
        { severity: 'warning', status: 'problem' },
      ]),
    ];
    const detail = computeScoreDetail(cats);
    expect(detail.checkedCount).toBe(2); // ok + problem are both "checked"
    expect(detail.totalCount).toBe(3);
    expect(detail.completionPercent).toBe(67);
  });

  it('calculates completion percent as 0 for empty categories', () => {
    const detail = computeScoreDetail([]);
    expect(detail.completionPercent).toBe(0);
    expect(detail.totalCount).toBe(0);
  });
});
