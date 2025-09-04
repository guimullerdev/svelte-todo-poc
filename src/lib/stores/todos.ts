import { writable } from "svelte/store";
import type { Todo, Filter } from "$lib/types";

function createTodoStore() {
  const { subscribe, set, update } = writable<Todo[]>([]);

  return {
    subscribe,
    add: (text: string) =>
      update((todos) => [
        ...todos,
        {
          id: crypto.randomUUID(),
          text,
          completed: false,
          createdAt: new Date(),
        },
      ]),
    toggle: (id: string) =>
      update((todos) =>
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      ),
    remove: (id: string) =>
      update((todos) => todos.filter((todo) => todo.id !== id)),
    clearCompleted: () =>
      update((todos) => todos.filter((todo) => !todo.completed)),
    set,
  };
}

export const todos = createTodoStore();
export const filter = writable<Filter>("all");
