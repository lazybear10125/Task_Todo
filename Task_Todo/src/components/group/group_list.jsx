import GroupItem from "./group_item";

const GroupList = ({
  groups = [],
  allGroups = groups,
  onStatusChange,
  onAddTask,
  onDeleteGroup,
  onDeleteTask,
  onEditTask,
}) => {
  return (
    <div className="container mx-auto flex-1 w-full min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 p-3 sm:p-4 lg:p-6 items-start overflow-x-hidden">
      {groups.map((group) => (
        <GroupItem
          key={group.id}
          group={group}
          allGroups={allGroups}
          onStatusChange={onStatusChange}
          onAddTask={onAddTask}
          onDeleteGroup={onDeleteGroup}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </div>
  );
};

export default GroupList;
