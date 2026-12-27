import ProgressBar from "./ProgressBar";

interface Props {
  listInfo: {
    listName: string;
    numOfTodos: number;
    numOfCompletedTodos: number;
  };
}

async function getRandomBgColor(arr: string[]) {
  "use cache";

  return Math.floor(Math.random() * arr.length);
}

export default async function TodoListCard({ listInfo }: Props) {
  const bgColors = ["bg-cyan-500", "bg-sky-300", "bg-indigo-400"];

  const randomBgColor = bgColors[await getRandomBgColor(bgColors)];

  return (
    <div
      className={`${randomBgColor} h-48 rounded-lg shadow-md text-white p-2 mr-6 flex flex-col justify-between`}
    >
      <h2 className="text-xl font-bold mb-2">{listInfo.listName}</h2>

      <div>
        <p className="text-md">{listInfo.numOfTodos} total tasks</p>
        <p className="text-md">
          {listInfo.numOfTodos - listInfo.numOfCompletedTodos} remaining
        </p>

        <p className="text-md">Time remaining goes here</p>
      </div>

      <ProgressBar
        showAllTodoCounter={false}
        progressValue={Math.round(
          (listInfo.numOfCompletedTodos / listInfo.numOfTodos) * 100,
        )}
      />
    </div>
  );
}
