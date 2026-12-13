import ProgressBar from "./ProgressBar";

interface Props {
  todo: TodoModel;
}

export default function LargeTodoCard({ todo }: Props) {
  return (
    <div className="outline-1 outline-gray-100 shadow-md h-52 w-[90%] rounded-2xl px-2 py-6 bg-linear-to-br from-blue-400 via-blue-300 to-blue-400 text-white flex flex-col justify-between">
      <h3 className="font-bold text-xl">Todo Category</h3>

      <div>
        <div>
          <h4 className="flex-wrap text-xl">{todo.title}</h4>
        </div>

        <div>
          <ProgressBar progressValue={30} showTitle={false} />
        </div>
      </div>
    </div>
  );
}
