"use client";

const AddTaskButton = ({ showForm, setShowForm }) => {
  return (
    <button
      onClick={() => setShowForm(!showForm)}
      className="rounded-lg bg-black px-5 py-2 text-white dark:bg-white dark:text-black"
    >
      {showForm ? "Close Form" : "Add New Task"}
    </button>
  );
};

export default AddTaskButton;