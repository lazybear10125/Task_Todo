import {
  KeyboardSensor,
  PointerActivationConstraints,
  PointerSensor,
} from "@dnd-kit/dom";
import { DragDropProvider, DragOverlay } from "@dnd-kit/react";

import TaskItem from "../components/group/task/task-item";
import { useTaskDragHandlers } from "./useTaskDnd";

const INTERACTIVE_SELECTOR =
  'button, select, option, input, textarea, a, [data-no-dnd="true"]';

const sensors = [
  PointerSensor.configure({
    activationConstraints: [
      new PointerActivationConstraints.Distance({ value: 8 }),
    ],
    preventActivation: (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest(INTERACTIVE_SELECTOR));
    },
  }),
  KeyboardSensor,
];

const TaskDragDropProvider = ({ groups, setGroups, children }) => {
  const { handleDragStart, handleDragOver, handleDragEnd } =
    useTaskDragHandlers({
      groups,
      setGroups,
    });

  return (
    <DragDropProvider
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {children}

      <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
        {(source) => {
          const task = source?.data?.task;
          if (!task) return null;

          return (
            <div className="shadow-xl ring-2 ring-blue-400/60 rounded-lg rotate-1 opacity-95 cursor-grabbing">
              <TaskItem task={task} allGroups={groups} isOverlay />
            </div>
          );
        }}
      </DragOverlay>
    </DragDropProvider>
  );
};

export default TaskDragDropProvider;
