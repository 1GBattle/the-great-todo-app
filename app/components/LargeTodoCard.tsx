import ProgressBar from "./ProgressBar";

interface Props {
  todo: TodoModel;
}

export default function LargeTodoCard({ todo }: Props) {
  return (
    <div className="outline-1 outline-gray-100 shadow h-44 w-80  rounded-2xl px-2 py-6 bg-linear-to-br from-blue-300 to-blue-200 text-white flex flex-col justify-between">
      <h3 className="font-semibold text-xl">Todo Category</h3>

      <div>
        <div>
          <h4 className="flex-wrap">Something here</h4>
        </div>

        <div>
          <ProgressBar progressValue={30} showTitle={false} />
        </div>
      </div>
    </div>
  );
}
