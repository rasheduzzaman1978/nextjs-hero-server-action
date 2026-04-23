"use client";

import { useEffect, useState } from "react";
import TasksCard from "@/components/TasksCard";
import AddTaskButton from "@/components/AddTaskButton";
import AddTaskForm from "@/components/AddTaskForm";
import { getTasks } from "@/lib/tasks";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    dueDate: "",
    assignedTo: "",
    tags: "",
  });

  useEffect(() => {
    const loadTasks = async () => {
      const data = await getTasks();
      setTasks(data);
    };

    loadTasks();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      status: formData.status,
      priority: formData.priority,
      dueDate: formData.dueDate,
      assignedTo: formData.assignedTo,
      tags: formData.tags.split(",").map((tag) => tag.trim()),
      createdAt: new Date().toISOString().split("T")[0],
    };

    setTasks((prev) => [...prev, newTask]);

    setFormData({
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      dueDate: "",
      assignedTo: "",
      tags: "",
    });

    setShowForm(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Tasks: {tasks.length}</h2>

        <AddTaskButton
          showForm={showForm}
          setShowForm={setShowForm}
        />
      </div>

      {showForm && (
        <AddTaskForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          setShowForm={setShowForm}
        />
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TasksCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}