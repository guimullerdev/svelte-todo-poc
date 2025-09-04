<script lang="ts">
  import { onMount } from "svelte";
  import { derived } from "svelte/store";
  import { todos, filter } from "$lib/stores/todos";
  import TodoInput from "$lib/components/TodoInput.svelte";
  import TodoItem from "$lib/components/TodoItem.svelte";
  import TodoFilter from "$lib/components/TodoFilter.svelte";
  import type { PageData } from "./$types";

  export let data: PageData;

  onMount(() => {
    todos.set(data.todos);
  });

  const filteredTodos = derived([todos, filter], ([$todos, $filter]) => {
    switch ($filter) {
      case "active":
        return $todos.filter((todo) => !todo.completed);
      case "completed":
        return $todos.filter((todo) => todo.completed);
      default:
        return $todos;
    }
  });

  const stats = derived(todos, ($todos) => ({
    total: $todos.length,
    completed: $todos.filter((todo) => todo.completed).length,
    active: $todos.filter((todo) => !todo.completed).length,
  }));
</script>

<svelte:head>
  <title>Todo App - SvelteKit</title>
  <meta
    name="description"
    content="Uma aplicação de tarefas feita com SvelteKit, TypeScript e Tailwind CSS"
  />
</svelte:head>

<div class="bg-white rounded-lg shadow-lg p-6">
  <h1 class="text-3xl font-bold text-gray-800 mb-6 text-center">
    📝 Minhas Tarefas
  </h1>

  <TodoInput />

  <TodoFilter />

  {#if $stats.total > 0}
    <div class="mb-4 p-3 bg-gray-50 rounded-lg">
      <p class="text-sm text-gray-600">
        Total: {$stats.total} | Ativas: {$stats.active} | Concluídas: {$stats.completed}
      </p>
    </div>
  {/if}

  <ul class="space-y-2">
    {#each $filteredTodos as todo (todo.id)}
      <TodoItem {todo} />
    {:else}
      <li class="text-center py-8 text-gray-500">
        {#if $filter === "active"}
          Nenhuma tarefa ativa
        {:else if $filter === "completed"}
          Nenhuma tarefa concluída
        {:else}
          Nenhuma tarefa adicionada ainda
        {/if}
      </li>
    {/each}
  </ul>

  {#if $stats.completed > 0}
    <div class="mt-6 text-center">
      <button
        on:click={todos.clearCompleted}
        class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
      >
        Limpar Concluídas
      </button>
    </div>
  {/if}
</div>
