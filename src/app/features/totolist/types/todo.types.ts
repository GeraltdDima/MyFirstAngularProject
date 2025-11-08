import { TodoStatus } from '@features/totolist/types/todo-status.types';

export interface ITodo {
  id: number;
  title: string;
  info: string;
  status: TodoStatus;
}
