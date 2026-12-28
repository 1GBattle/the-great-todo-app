"use client";
import { useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import ReactModal from "react-modal";

export default function SubTaskCard() {
  ReactModal.setAppElement(document.body);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const toggleOpen = () => setIsExpanded(!isExpanded);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Delete button clicked");
    setIsDeleteModalOpen(true);
  };

  return (
    <div
      className={`p-4 border border-gray-400 rounded-lg shadow-md bg-white ${isExpanded ? "h-40" : "h-20"}`}
      onClick={toggleOpen}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">Subtask Title</h3>
        <button
          className="text-red-500 hover:text-red-700 shadow-md"
          onClick={handleDelete}
        >
          <FaRegTrashAlt className="w-5 h-5" />
        </button>
      </div>
      <p>Subtask description goes here.</p>
      <ReactModal
        className="h-40 flex flex-col justify-center items-center bg-white p-4 rounded-lg shadow-lg"
        isOpen={isDeleteModalOpen}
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
        <h2>Delete Subtask</h2>
        <p>Are you sure you want to delete this subtask?</p>
        <div className="flex space-x-4 mt-4">
          <button
            className="bg-red-500 p-1 text-white rounded hover:bg-red-600"
            onClick={() => {
              console.log("Subtask deleted");
              setIsDeleteModalOpen(false);
            }}
          >
            Delete
          </button>
          <button
            className="bg-gray-400 p-1 text-white rounded"
            onClick={() => setIsDeleteModalOpen(false)}
          >
            Cancel
          </button>
        </div>
      </ReactModal>
    </div>
  );
}
