import { GripVertical } from "lucide-react";

import { useSortableTask } from "../../../dnd-kit";
import { useLanguage } from "../../../i18n";
import Button from "../../button/button";

const TaskCard = ({
  cardRef,
  task,
  allGroups = [],
  onStatusChange,
  onDeleteTask,
  onEditTask,
  isDragging = false,
  isOverlay = false,
}) => {
  const { t } = useLanguage();
  const handleEdit = (event) => {
    event.stopPropagation();
    if (!onEditTask) return;
    onEditTask(task);
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    if (!onDeleteTask) return;
    onDeleteTask(task.id);
  };

  const handleStatusChange = (event) => {
    if (!onStatusChange) return;
    onStatusChange(task.id, event.target.value);
  };

  return (
    <div
      ref={cardRef}
      className={`border-0 rounded-lg px-2.5 py-3 flex flex-col gap-3 bg-[#e2ebf6] w-full min-w-0 transition-opacity duration-150 ${
        isOverlay
          ? "cursor-grabbing"
          : "cursor-grab active:cursor-grabbing"
      } ${isDragging ? "opacity-40 ring-2 ring-dashed ring-blue-400" : ""}`}
    >
      <div className="flex flex-wrap justify-between items-start gap-2 min-w-0 w-full">
        <div className="flex items-start gap-1.5 min-w-0 flex-1">
          <GripVertical
            size={15}
            aria-hidden="true"
            className="text-[#64748b] shrink-0 mt-0.5"
          />
          <h4 className="m-0 min-w-0 flex-1 text-sm font-semibold text-[#0f172a] wrap-anywhere">
            {task.title}
          </h4>
        </div>
        <div className="flex gap-1.5 shrink-0">
          {onEditTask && (
            <Button
              variant="edit"
              className="text-xs px-2.5 py-1 rounded-md hover:underline"
              onClick={handleEdit}
            >
              {t("edit")}
            </Button>
          )}
          {onDeleteTask && (
            <Button variant="delete" onClick={handleDelete}>
              {t("delete")}
            </Button>
          )}
        </div>
      </div>

      {task.description && (
        <p className="w-full min-w-0 m-0 text-[13px] text-[#475569] whitespace-pre-wrap wrap-anywhere">
          <strong>{t("contentLabel")}</strong> {task.description}
        </p>
      )}

      <div className="flex justify-between items-center pt-1 text-xs">
        <span className="text-[#64748b]">
          <strong>{t("statusLabel")}</strong>
        </span>
        <select
          className="bg-[#f1f5f9] border border-[#cbd5e1] rounded-md px-2 py-0.75 text-xs text-[#334155] cursor-pointer outline-none"
          value={task.status}
          onChange={handleStatusChange}
        >
          {allGroups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

const SortableTaskItem = ({
  task,
  index,
  groupId,
  allGroups = [],
  onStatusChange,
  onDeleteTask,
  onEditTask,
}) => {
  const { ref, isDragging } = useSortableTask({
    task,
    index,
    groupId,
  });

  return (
    <TaskCard
      cardRef={ref}
      task={task}
      allGroups={allGroups}
      onStatusChange={onStatusChange}
      onDeleteTask={onDeleteTask}
      onEditTask={onEditTask}
      isDragging={isDragging}
    />
  );
};

const TaskItem = ({ isOverlay = false, ...props }) => {
  if (isOverlay) {
    return <TaskCard {...props} isOverlay />;
  }

  return <SortableTaskItem {...props} />;
};

export default TaskItem;
