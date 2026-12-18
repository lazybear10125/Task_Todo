import { useEffect, useState } from "react";

import {
  GroupForm,
  GroupList,
  Header,
  Modal,
  TaskForm,
} from "../../components";
import { useHeaderLogic } from "../../components/header/useHeaderLogic";
import { TaskDragDropProvider } from "../../dnd-kit";
import { useLanguage } from "../../i18n";
import { useTodo } from "./useTodoLogic";

const TodoPage = () => {
  const { t } = useLanguage();
  const {
    groups,
    setGroups,
    showTaskModal,
    showGroupModal,
    defaultStatus,
    editTask,
    editGroup,
    handleSaveGroup,
    handleDeleteGroup,
    handleOpenAddGroupModal,
    handleOpenEditGroupModal,
    handleCloseGroupModal,
    handleOpenAddTaskModal,
    handleCloseTaskModal,
    handleOpenEditTaskModal,
    handleSaveTask,
    handleChangeStatus,
    handleDeleteTask,
  } = useTodo();

  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [pendingScrollGroupId, setPendingScrollGroupId] = useState(null);

  const activeSelectedGroupId = groups.some(
    (group) => String(group.id) === String(selectedGroupId),
  )
    ? selectedGroupId
    : null;

  const {
    register,
    groupTitleError,
    filteredGroups,
    isSearchPage,
    isMenuOpen,
    isGroupNotFound,
    handleOpenMenu,
    handleCloseMenu,
    handleSearchGroup,
    handleNavigateHome,
    handleResetGroups,
  } = useHeaderLogic({
    groups,
    setGroups,
    onClearSelection: () => setSelectedGroupId(null),
  });

  useEffect(() => {
    if (pendingScrollGroupId == null) return;

    const targetVisible = filteredGroups.some(
      (group) => String(group.id) === String(pendingScrollGroupId),
    );
    if (!targetVisible) return;

    const frameId = requestAnimationFrame(() => {
      const element = document.getElementById(`group-${pendingScrollGroupId}`);
      if (element) {
        const headerOffset = 96;
        const elementTop =
          element.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({
          top: Math.max(0, elementTop),
          behavior: "smooth",
        });
      }
      setPendingScrollGroupId(null);
    });

    return () => cancelAnimationFrame(frameId);
  }, [pendingScrollGroupId, filteredGroups]);

  const handleSelectGroupFromMenu = (groupId) => {
    if (
      activeSelectedGroupId != null &&
      String(activeSelectedGroupId) === String(groupId)
    ) {
      setSelectedGroupId(null);
      setPendingScrollGroupId(null);
      return;
    }

    const targetGroup = groups.find(
      (group) => String(group.id) === String(groupId),
    );
    if (!targetGroup) {
      setSelectedGroupId(null);
      return;
    }

    setSelectedGroupId(targetGroup.id);

    const isVisibleInCurrentView = filteredGroups.some(
      (group) => String(group.id) === String(targetGroup.id),
    );
    if (isSearchPage && !isVisibleInCurrentView) {
      handleSearchGroup("");
    }

    setPendingScrollGroupId(targetGroup.id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f5f9]">
      <Header
        register={register}
        groupTitleError={groupTitleError}
        groups={groups}
        selectedGroupId={activeSelectedGroupId}
        isMenuOpen={isMenuOpen}
        onOpenMenu={handleOpenMenu}
        onCloseMenu={handleCloseMenu}
        onSearchGroup={handleSearchGroup}
        onNavigateHome={handleNavigateHome}
        onSelectGroup={handleSelectGroupFromMenu}
        onResetGroups={handleResetGroups}
        onAddGroup={handleOpenAddGroupModal}
        onOpenAddTask={handleOpenAddTaskModal}
      />

      <main
        className={`flex-1 flex flex-col min-w-0 overflow-y-auto overflow-x-hidden pt-32 sm:pt-28 md:pt-20 transition-[padding] duration-250 ease-in-out ${
          isMenuOpen ? "md:pl-72" : ""
        }`}
      >
        {isGroupNotFound && (
          <p className="text-center text-slate-500 mt-6 w-full">
            {t("groupNotFound")}
          </p>
        )}
        <TaskDragDropProvider groups={groups} setGroups={setGroups}>
          <GroupList
            groups={filteredGroups}
            allGroups={groups}
            selectedGroupId={activeSelectedGroupId}
            onStatusChange={handleChangeStatus}
            onAddTask={handleOpenAddTaskModal}
            onEditGroup={handleOpenEditGroupModal}
            onDeleteGroup={handleDeleteGroup}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleOpenEditTaskModal}
            onOpenAddGroup={handleOpenAddGroupModal}
          />
        </TaskDragDropProvider>
      </main>

      <Modal
        isOpen={showGroupModal}
        onClose={handleCloseGroupModal}
        title={editGroup ? t("editGroup") : t("addGroup")}
      >
        <GroupForm
          groups={groups}
          groupToEdit={editGroup}
          onClose={handleCloseGroupModal}
          onSaveGroup={handleSaveGroup}
        />
      </Modal>

      <Modal
        isOpen={showTaskModal}
        onClose={handleCloseTaskModal}
        title={editTask ? t("editTask") : t("addTask")}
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
