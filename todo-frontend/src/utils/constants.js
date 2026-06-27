export const API_BASE_URL = 'http://localhost:5000/api';

export const PRIORITIES = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
};

export const PRIORITY_COLORS = {
  [PRIORITIES.LOW]: {
    bg: 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-900/50',
    dot: 'bg-blue-500',
  },
  [PRIORITIES.MEDIUM]: {
    bg: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-900/50',
    dot: 'bg-amber-500',
  },
  [PRIORITIES.HIGH]: {
    bg: 'bg-red-50 text-red-700 border-red-100 dark:bg-red-950/30 dark:text-red-300 dark:border-red-900/50',
    dot: 'bg-red-500',
  },
};

export const FILTERS = {
  ALL: 'All',
  COMPLETED: 'Completed',
  PENDING: 'Pending',
};

export const SORT_OPTIONS = {
  NEWEST: 'Newest',
  OLDEST: 'Oldest',
  ALPHABETICAL: 'Alphabetical',
};
