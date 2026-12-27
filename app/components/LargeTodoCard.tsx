import Link from "next/link";
import ProgressBar from "./ProgressBar";

interface Props {
  todo: TodoModel;
}

export default function LargeTodoCard({ todo }: Props) {
  return (
    <Link
      href={`/todos/${todo.id}`}
      className="outline-1 outline-gray-100 shadow-md h-44 w-[95%] rounded-2xl px-2 py-6 bg-linear-to-br from-blue-400 via-blue-300 to-blue-400 text-white flex flex-col justify-between mr-2"
    >
      <h3 className="font-bold text-xl">{todo.title}</h3>

      <div>
        <ProgressBar
          progressValue={30}
          showAllTodoCounter={false}
          numOfTasks={todo.subTasks?.length ? todo.subTasks.length : 1}
        />
      </div>
    </Link>
  );
}
