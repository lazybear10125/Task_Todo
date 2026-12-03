import { GroupList, Header, Modal, TaskForm } from "../../components";
import { useHeaderLogic } from "../../components/header/useHeaderLogic";
import { useTodo } from "./useTodoLogic";

const TodoPage = () => {
  const {
    groups,
    showTaskModal,
    defaultStatus,
    editTask,
    handleAddGroup,
    handleDeleteGroup,
    handleOpenAddTaskModal,
    handleCloseTaskModal,
    handleOpenEditTaskModal,
    handleSaveTask,
    handleChangeStatus,
    handleDeleteTask,
  } = useTodo();

  const {
    register,
    groupTitleError,
    filteredGroups,
    isMenuOpen,
    isGroupNotFound,
    handleOpenMenu,
    handleCloseMenu,
    handleAddGroupSubmit,
    handleSearchGroup,
  } = useHeaderLogic({
    groups,
    onAddGroup: handleAddGroup,
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f5f9]">
      <Header
        register={register}
        groupTitleError={groupTitleError}
        isMenuOpen={isMenuOpen}
        onOpenMenu={handleOpenMenu}
        onCloseMenu={handleCloseMenu}
        onAddGroupSubmit={handleAddGroupSubmit}
        onSearchGroup={handleSearchGroup}
        onOpenAddTask={handleOpenAddTaskModal}
      />

      <main className="flex-1 flex overflow-y-auto overflow-x-hidden pt-20">
        {isGroupNotFound && (
          <p className="text-center text-dark-500 mt-6 w-full">
            Not find GroupName fit!
          </p>
        )}
        <GroupList
          groups={filteredGroups}
          allGroups={groups}
          onStatusChange={handleChangeStatus}
          onAddTask={handleOpenAddTaskModal}
          onDeleteGroup={handleDeleteGroup}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleOpenEditTaskModal}
        />
      </main>

      <Modal
        isOpen={showTaskModal}
        onClose={handleCloseTaskModal}
        title={editTask ? "Edit Task" : "Add Task"}
      >
        <TaskForm
          groups={groups}
          defaultStatus={defaultStatus}
          taskToEdit={editTask}
          onClose={handleCloseTaskModal}
          onSaveTask={handleSaveTask}
        />
      </Modal>
    </div>
  );
};

export default TodoPage;
