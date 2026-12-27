import LargeTodoCard from "./LargeTodoCard";

interface Props {
  todos: TodoModel[];
}

export default function LargeTodoCardList({ todos }: Props) {
  return todos.map((todo) => (
    <div key={todo.id}>
      <LargeTodoCard todo={todo} />
    </div>
  ));
}
