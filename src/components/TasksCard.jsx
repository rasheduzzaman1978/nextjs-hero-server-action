import React from "react";
import { CircleDollar } from "@gravity-ui/icons";
import { Card, CardHeader, CardFooter, Link } from "@heroui/react";

const TasksCard = ({ task }) => {
  const {
    title,
    description,
    status,
    priority,
    dueDate,
    assignedTo,
    tags,
  } = task;

  const formattedDate = new Date(dueDate).toLocaleDateString("en-GB");

  return (
    <Card className="border border-gray-200 bg-white text-black shadow-md dark:border-gray-800 dark:bg-zinc-900 dark:text-white">
      <div className="p-4">
        <CircleDollar
          aria-label="Dollar sign icon"
          className="mb-3 size-6 text-primary"
          role="img"
        />

        <CardHeader className="flex flex-col items-start gap-1 px-0">
          <h2 className="text-lg font-bold">{title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </CardHeader>

        <div className="space-y-2 px-1 py-3">
          <p>
            <span className="font-semibold">Status:</span> {status}
          </p>

          <p>
            <span className="font-semibold">Priority:</span> {priority}
          </p>

          <p>
            <span className="font-semibold">Due Date:</span> {formattedDate}
          </p>

          <p>
            <span className="font-semibold">Assigned To:</span> {assignedTo}
          </p>
        </div>

        {tags?.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-700 dark:bg-zinc-800 dark:text-gray-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <CardFooter className="px-0 pt-2">
          <Link
            href="https://heroui.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary"
          >
            View Details
          </Link>
        </CardFooter>
      </div>
    </Card>
  );
};

export default TasksCard;