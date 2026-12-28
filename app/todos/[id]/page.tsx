import SubTaskList from "../../components/SubTaskList";

export default function TodoPage() {
  return (
    <div className="h-full p-2">
      <div className="flex flex-row gap-4 w-full mb-4">
        <div className="h-24 outline-1 outline-gray-400 p-2 rounded-lg w-1/2 shadow-md">
          <h4 className="font-semibold">Due Date</h4>
        </div>

        <div className="h-24 outline-1 outline-gray-400 p-2 rounded-lg w-1/2 shadow-md">
          <h4 className="font-semibold">Time</h4>
        </div>
      </div>
      <div className="h-[70%] overflow-scroll">
        <SubTaskList />
      </div>
    </div>
  );
}
