<script lang="ts">
  import { filter } from "$lib/stores/todos";
  import type { Filter } from "$lib/types";

  const filters: { label: string; value: Filter }[] = [
    { label: "Todas", value: "all" },
    { label: "Ativas", value: "active" },
    { label: "Concluídas", value: "completed" },
  ];

  function setFilter(filterValue: Filter) {
    filter.set(filterValue);
  }
</script>

<div class="flex gap-2 mb-4">
  {#each filters as filterItem}
    <button
      on:click={() => setFilter(filterItem.value)}
      class="px-4 py-2 rounded-lg transition-colors
          {$filter === filterItem.value
        ? 'bg-blue-500 text-white'
        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}"
    >
      {filterItem.label}
    </button>
  {/each}
</div>
