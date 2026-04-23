import React from 'react';
import TasksCard from "@/components/TasksCard";
import { getTasks } from "@/lib/tasks";
import AddTask from "@/components/AddTask";

const TasksPage = async () => {
  const tasks = await getTasks();

  return (
    <div>
      <h2 className="text-2xl font-bold">Tasks: {tasks.length}</h2>
      <AddTask />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 pt-8">
        {tasks.map((task) => (
          <TasksCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
 