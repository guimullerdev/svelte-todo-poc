import type { PageServerLoad } from "./$types";
import type { Todo } from "$lib/types";

export const load: PageServerLoad = async () => {
  const initialTodos: Todo[] = [
    {
      id: "1",
      text: "Aprender SvelteKit",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "2",
      text: "Configurar Tailwind CSS",
      completed: true,
      createdAt: new Date(),
    },
  ];

  return {
    todos: initialTodos,
  };
};
