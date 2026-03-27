import { useChecklistStore } from '../stores/checklistStore';
import { computeScoreDetail } from '../utils/scoring';
import { CheckStatus } from '../data/types';

export function useChecklist() {
  const {
    categories,
    currentRoute,
    currentDirection,
    setItemStatus,
    resetChecklist,
    saveToHistory,
    initChecklist,
  } = useChecklistStore();

  const scoreDetail = computeScoreDetail(categories);

  const toggleItem = (categoryId: string, itemId: string, currentStatus: CheckStatus) => {
    if (currentStatus === 'unchecked') {
      setItemStatus(categoryId, itemId, 'ok');
    } else if (currentStatus === 'ok') {
      setItemStatus(categoryId, itemId, 'unchecked');
    }
  };

  const markProblem = (categoryId: string, itemId: string) => {
    setItemStatus(categoryId, itemId, 'problem');
  };

  const clearProblem = (categoryId: string, itemId: string) => {
    setItemStatus(categoryId, itemId, 'unchecked');
  };

  const blockingItems = categories
    .flatMap((c) => c.items)
    .filter((i) => i.severity === 'blocking' && i.status === 'problem');

  const uncheckedBlockingItems = categories
    .flatMap((c) => c.items)
    .filter((i) => i.severity === 'blocking' && i.status === 'unchecked');

  return {
    categories,
    currentRoute,
    currentDirection,
    scoreDetail,
    blockingItems,
    uncheckedBlockingItems,
    toggleItem,
    markProblem,
    clearProblem,
    resetChecklist,
    saveToHistory,
    initChecklist,
  };
}
