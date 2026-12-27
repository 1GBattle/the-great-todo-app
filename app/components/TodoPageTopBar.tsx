"use client";
import { IoChevronBackOutline } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";

export default function TodoPageTopBar() {
  const router = useRouter();

  return (
    <div className="h-full bg-linear-to-br from-sky-200 via-sky-100 to-sky-200 px-2 py-4 flex flex-col justify-between">
      <div className="flex items-center">
        <button
          onClick={() => router.back()}
          className="p-1 rounded-full shadow-md "
        >
          <IoChevronBackOutline className="h-9 w-9" />
        </button>

        <button className="p-2 rounded-full ml-auto shadow-md">
          <FaRegTrashAlt className="h-7 w-7" />
        </button>
      </div>

      <div className="mt-8 w-[50%] wrap-normal -indent-4 pl-4">
        <h1 className="text-3xl font-bold text-black">
          Some name of todo List
        </h1>
      </div>

      <ProgressBar
        progressValue={90}
        showAllTodoCounter={true}
        numOfTodos={4}
      />
    </div>
  );
}
