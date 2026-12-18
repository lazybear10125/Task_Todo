import { useDroppableGroup } from "../../dnd-kit";
import GroupMenu from "./group-menu";
import TaskList from "./task/task-list";

const GroupItem = ({
  group,
  allGroups = [],
  isSelected = false,
  setSelectedGroupId,
  onStatusChange,
  onAddTask,
  onEditGroup,
  onDeleteGroup,
  onDeleteTask,
  onEditTask,
}) => {
  const { ref, isDropTarget } = useDroppableGroup(group.id);

  return (
    <div
      ref={ref}
      id={`group-${group.id}`}
      onClick={() => {
        if (isSelected && typeof setSelectedGroupId === "function") {
          setSelectedGroupId(null);
        }
      }}
      className={`w-full min-w-0 border rounded-xl p-4 flex flex-col transition-all duration-200 ${
        isDropTarget
          ? "bg-[#eff6ff] border-blue-400 ring-2 ring-blue-300/70"
          : "bg-[#f8fafc] border-[#e2e8f0]"
      } ${isSelected ? "ring-2 ring-gray-500 ring-offset-1" : ""}`}
    >
      <div className="flex justify-between items-center pb-3">
        <div className="flex items-center gap-2 m-0 text-base font-bold text-[#1e293b]">
          {group.title}
        </div>

        <GroupMenu
          group={group}
          onAddTask={onAddTask}
          onEditGroup={onEditGroup}
          onDeleteGroup={onDeleteGroup}
        />
      </div>

      <TaskList
        groupId={group.id}
        tasks={group?.tasks || []}
        allGroups={allGroups}
        onStatusChange={onStatusChange}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
      />
    </div>
  );
};

export default GroupItem;
