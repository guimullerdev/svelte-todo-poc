<script lang="ts">
  import { todos } from "$lib/stores/todos";
  import type { Todo } from "$lib/types";

  export let todo: Todo;
</script>

<li
  class="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200"
>
  <input
    type="checkbox"
    checked={todo.completed}
    on:change={() => todos.toggle(todo.id)}
    class="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
  />

  <span
    class="flex-1 {todo.completed
      ? 'line-through text-gray-500'
      : 'text-gray-900'}"
  >
    {todo.text}
  </span>

  <button
    on:click={() => todos.remove(todo.id)}
    class="px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
    title="Remover tarefa"
  >
    ✕
  </button>
</li>
