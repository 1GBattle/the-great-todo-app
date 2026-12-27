import CardCarousel from "./components/CardCarousel";
import LargeTodoCardList from "./components/LargeTodoCardList";
import TodoListComp from "./components/TodoListsComp";

export default function Home() {
  const todos: TodoModel[] = [
    {
      id: "todo-001",
      category: "Work",
      title: "Finish project proposal",
      dueDate: new Date("2026-12-15"),
      progress: 40,
      description: "Complete the scope, timeline, and budget sections.",
    },
    {
      id: "todo-002",
      category: "Personal",
      title: "Schedule dentist appointment",
      dueDate: new Date("2026-12-18"),
      progress: 0,
    },
    {
      id: "todo-003",
      category: "Home",
      title: "Organize the garage",
      dueDate: new Date("2026-12-20"),
      progress: 25,
      description: "Sort tools, donate unused items, and label storage bins.",
    },
    {
      id: "todo-004",
      category: "Shopping",
      title: "Buy groceries",
      dueDate: new Date("2026-12-14"),
      progress: 10,
      subTasks: [
        { id: "subtask-001", title: "Buy vegetables", completed: false },
        { id: "subtask-002", title: "Buy coffee", completed: true },
      ],
    },
    {
      id: "todo-005",
      category: "Fitness",
      title: "Plan weekly workouts",
      dueDate: new Date("2026-12-17"),
      progress: 50,
      description: "Include two strength sessions and three cardio sessions.",
    },
    {
      id: "todo-006",
      category: "Learning",
      title: "Complete TypeScript lesson",
      dueDate: new Date("2026-12-21"),
      progress: 75,
      subTasks: [
        { id: "subtask-003", title: "Review generics", completed: true },
        {
          id: "subtask-004",
          title: "Complete practice exercises",
          completed: false,
        },
      ],
    },
  ];
  return (
    <div className="p-2 h-1/2">
      <div className="h-[85%]">
        <h2 className="text-xl text-gray-600 mb-4 font-semibold">
          In progress
        </h2>

        <CardCarousel>
          <LargeTodoCardList todos={todos} />
        </CardCarousel>
      </div>
      {/* 
      <div className="py-2 mt-8 h-1/6">
        <div className="h-full">
          <h2 className="text-xl center font-semibold text-gray-600">Goals</h2>
        </div>
      </div> */}

      <div className="h-[60%]">
        <h2 className="text-xl center font-semibold text-gray-600 mb-4">
          Lists
        </h2>

        <div className="">
          <CardCarousel slidesToShow={1.15}>
            <TodoListComp />
          </CardCarousel>
        </div>
      </div>
    </div>
  );
}
