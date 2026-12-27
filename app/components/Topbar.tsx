"use client";
import { BsGridFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { LuBellDot } from "react-icons/lu";
import ProgressBar from "./ProgressBar";

export default function Topbar() {
  return (
    <nav className="bg-linear-to-br from-sky-200 via-sky-100 to-sky-200 h-full py-10 px-6 flex justify-around flex-col gap-12 rounded-2xl -mt-2">
      <div className="flex justify-between items-center">
        <button className="outline-gray-200 pointer border rounded-full p-2 shadow-lg">
          <BsGridFill className="h-5 w-5" />
        </button>

        <div className="flex flex-row justify-around items-center gap-4">
          <button className="outline-gray-200 pointer border rounded-full p-2 shadow-lg">
            <LuBellDot className="h-5 w-5" />
          </button>
          <button className="rounded-full">
            <CgProfile className="h-12 w-12" />
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between h-[60%]">
        <div className="-mt-2">
          <h1 className="text-3xl font-bold">Hello, Gary!</h1>
          <p className="text-md px-4">Some text related to progress here</p>
        </div>

        <div className="mt-4">
          <ProgressBar
            progressValue={90}
            showAllTodoCounter={true}
            numOfTodos={4}
          />
        </div>
      </div>
    </nav>
  );
}
