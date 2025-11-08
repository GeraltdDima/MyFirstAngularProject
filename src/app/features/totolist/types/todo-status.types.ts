export const TodoStatus = {
  Completed: 'completed',
  NotStarted: 'not_started',
  InProgress: 'in_progress'
} as const;

export type TodoStatus = (typeof TodoStatus)[keyof typeof TodoStatus];
