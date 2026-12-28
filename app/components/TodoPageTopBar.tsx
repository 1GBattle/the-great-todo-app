"use client";
import { useState } from "react";
import { IoChevronBackOutline } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";
import ReactModal from "react-modal";

export default function TodoPageTopBar() {
  ReactModal.setAppElement(document.body);
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDeleteClick = () => {
    console.log("Delete clicked");
    setIsModalOpen(false);
  };

  return (
    <div className="h-full bg-linear-to-br from-sky-200 via-sky-100 to-sky-200 px-2 py-4 flex flex-col justify-between">
      <ReactModal
        className="h-40 flex flex-col justify-center items-center bg-white p-4 rounded-lg shadow-lg"
        isOpen={isModalOpen}
        contentLabel="Delete Confirmation"
        closeTimeoutMS={1000}
        style={{
          overlay: {
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          },
          content: {
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "400px",
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
          },
        }}
      >
        <p className="text-lg font-medium">
          Are you sure you want to delete this todo?
        </p>
        <p className="text-sm text-gray-500 mt-1">
          This action cannot be undone.
        </p>

        <div className="mt-4 flex space-x-4">
          <button
            className="bg-red-500 text-white px-4 py-2 rounded"
            onClick={handleDeleteClick}
          >
            Delete
          </button>
          <button
            className="bg-gray-300 text-black px-4 py-2 rounded"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </button>
        </div>
      </ReactModal>

      <div className="flex items-center">
        <button
          onClick={() => router.back()}
          className="p-1 rounded-full shadow-md "
        >
          <IoChevronBackOutline className="h-9 w-9" />
        </button>

        <button
          onClick={() => setIsModalOpen(true)}
          className="p-2 rounded-full ml-auto shadow-md"
        >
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
