import { TodoStatus } from '@features/totolist/types/todo-status.types';

export interface ITodoProps {
  title: string;
  info: string;
  status: TodoStatus;
}
