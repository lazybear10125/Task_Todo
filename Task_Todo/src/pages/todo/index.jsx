import { Header, GroupList, Modal, TaskForm } from "../../components/index";
import { useTodo } from "./useTodoLogic";

export default function TodoPage() {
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

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f5f9]">
      <Header
        onAddGroup={handleAddGroup}
        onDeleteGroup={handleDeleteGroup}
        onOpenAddTask={handleOpenAddTaskModal}
      />

      <main className="flex-1 flex overflow-y-auto overflow-x-hidden">
        <GroupList
          groups={groups}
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
          key={editTask ? editTask.id : defaultStatus}
          groups={groups}
          defaultStatus={defaultStatus}
          taskToEdit={editTask}
          isEditMode={Boolean(editTask)}
          onClose={handleCloseTaskModal}
          onSaveTask={handleSaveTask}
        />
      </Modal>
    </div>
  );
}
