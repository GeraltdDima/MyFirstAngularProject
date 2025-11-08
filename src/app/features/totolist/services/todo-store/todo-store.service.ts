import { Injectable } from '@angular/core';
import { ITodo } from '@features/totolist/types/todo.types';
import {ITodoProps} from '@features/totolist/types/todo-props.types';

@Injectable({
  providedIn: 'root'
})
export class TodoStoreService {
  private todos: ITodo[] = [];

  addTodo(todo: ITodoProps) {
    const todoId = this.todos.length + 1;
    this.todos.push({ id: todoId, ...todo });
  }

  removeTodo(id: number) {
    if (id < 0 && id > this.todos.length) {
      return;
    }

    this.todos.splice(id - 1, 1);
  }

  getTodos() {
    return this.todos;
  }
}
