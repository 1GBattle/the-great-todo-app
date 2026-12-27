import TodoListCard from "./TodoListCard";

export default function TodoListComp() {
  const todoLists = [
    {
      listName: "Home",
      numOfTodos: 4,
      numOfCompletedTodos: 3,
    },
    {
      listName: "Work",
      numOfTodos: 12,
      numOfCompletedTodos: 7,
    },
  ];
  return todoLists.map((list) => (
    <div key={list.listName}>
      <TodoListCard listInfo={list} />
    </div>
  ));
}
