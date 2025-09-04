<script lang="ts">
  import { todos } from "$lib/stores/todos";

  let inputText = "";

  function addTodo() {
    if (inputText.trim()) {
      todos.add(inputText.trim());
      inputText = "";
    }
  }

  function handleKeypress(event: KeyboardEvent) {
    if (event.key === "Enter") {
      addTodo();
    }
  }
</script>

<div class="mb-6">
  <div class="flex gap-2">
    <input
      type="text"
      bind:value={inputText}
      on:keypress={handleKeypress}
      placeholder="Adicionar nova tarefa..."
      class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
    <button
      on:click={addTodo}
      class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
    >
      Adicionar
    </button>
  </div>
</div>
