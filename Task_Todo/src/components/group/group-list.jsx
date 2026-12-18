import { Plus } from "lucide-react";
import Button from "../button/button";
import GroupItem from "./group-item";

const GroupList = ({
  groups = [],
  allGroups = groups,
  selectedGroupId = null,
  onStatusChange,
  onAddTask,
  onEditGroup,
  onDeleteGroup,
  onDeleteTask,
  onEditTask,
  onOpenAddGroup,
}) => {
  return (
    <div
      className="container mx-auto w-full       
        min-w-0 grid grid-cols-1 md:grid-cols-2        
        lg:grid-cols-4 gap-4 lg:gap-5 p-3 sm:p-4 lg:p-6
        items-stretch overflow-x-hidden"
    >
      {groups.map((group) => {
        const isSelected =
          selectedGroupId != null &&
          String(selectedGroupId) === String(group.id);

        return (
          <GroupItem
            key={group.id}
            group={group}
            allGroups={allGroups}
            isSelected={isSelected}
            setSelectedGroupId={selectedGroupId}
            onStatusChange={onStatusChange}
            onAddTask={onAddTask}
            onEditGroup={onEditGroup}
            onDeleteGroup={onDeleteGroup}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        );
      })}

      <Button
        type="button"
        variant="add"
        effect="scale"
        disableHover
        aria-label="Add Group"
        title="Add Group"
        className="p-0! w-full h-20 shrink-0 self-start
            justify-self-start bg-transparent!         
            text-[#64748b]! border! border-dashed!     
            border-[#cbd5e1]! hover:bg-[#eff6ff]!      
            hover:border-[black]!                    
            hover:text-[black]! transition-all       
            duration-200"
        onClick={() => onOpenAddGroup?.()}
      >
        Add Group
        <Plus size={16} aria-hidden="true" />
      </Button>
    </div>
  );
};

export default GroupList;
