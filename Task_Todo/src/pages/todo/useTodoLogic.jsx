import { useState } from "react";
import defaultGroups from "../../constants/default_groups";

const normalizeText = (name) => (name || "").trim().toLowerCase();

export const useTodo = () => {
  const [groups, setGroups] = useState(defaultGroups);
  console.log("🚀 ~ useTodo ~ groups:", groups);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState(1);
  const [editTask, setEditTask] = useState(null);

  const isGroupTitleExists = (title) => {
    return groups.some((g) => normalizeText(g.title) === normalizeText(title));
  };

  const isTaskTitleExists = (title, currentTaskId = null) => {
    return groups.some((g) =>
      (g.tasks || []).some(
        (t) =>
          String(t.id) !== String(currentTaskId) &&
          normalizeText(t.title) === normalizeText(title),
      ),
    );
  };

  const handleOpenTaskModal = (targetStatus) => {
    setEditTask(null);
    const validStatus =
      typeof targetStatus === "string" || typeof targetStatus === "number"
        ? targetStatus
        : groups[0]?.id || 1;
    setDefaultStatus(validStatus);
    setShowTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setShowTaskModal(false);
    setEditTask(null);
  };

  const handleOpenEditTaskModal = (task) => {
    setEditTask(task);
    setDefaultStatus(task.status || 1);
    setShowTaskModal(true);
  };

  const handleAddTask = (newTask) => {
    if (isTaskTitleExists(newTask.title)) {
      alert("This task title already exists");
      return false;
    }

    const status = newTask.status ?? groups[0]?.id;
    const newTaskItem = {
      ...newTask,
      id: newTask.id || Date.now(),
      status: status,
    };

    setGroups((prev) =>
      prev.map((g) =>
        String(g.id) === String(status)
          ? { ...g, tasks: [...(g.tasks || []), newTaskItem] }
          : g,
      ),
    );
    return true;
  };

  const handleUpdateTask = (updatedTask) => {
    if (isTaskTitleExists(updatedTask.title, updatedTask.id)) {
      alert("This task title already exists");
      return false;
    }

    const newStatus = updatedTask.status;
    const taskToUpdate = {
      ...updatedTask,
      title: updatedTask.title.trim(),
      status: newStatus,
    };

    setGroups((prev) =>
      prev.map((g) => {
        const otherTasks = (g.tasks || []).filter(
          (t) => String(t.id) !== String(taskToUpdate.id),
        );
        return String(g.id) === String(newStatus)
          ? { ...g, tasks: [...otherTasks, taskToUpdate] }
          : { ...g, tasks: otherTasks };
      }),
    );
    return true;
  };

  const handleChangeStatus = (taskId, newStatus) => {
    setGroups((prev) => {
      let movedTask = null;

      const updatedGroups = prev.map((group) => ({
        ...group,
        tasks: (group.tasks || []).filter((t) => {
          if (String(t.id) === String(taskId)) {
            movedTask = { ...t, status: newStatus };
            return false;
          }
          return true;
        }),
      }));

      if (!movedTask) return prev;

      return updatedGroups.map((group) =>
        String(group.id) === String(newStatus)
          ? { ...group, tasks: [...group.tasks, movedTask] }
          : group,
      );
    });
  };

  const handleDeleteTask = (taskId) => {
    setGroups((prev) =>
      prev.map((g) => ({
        ...g,
        tasks: (g.tasks || []).filter((t) => String(t.id) !== String(taskId)),
      })),
    );
  };

  const handleDeleteGroup = (target = "") => {
    const clean = String(target || "")
      .trim()
      .toLowerCase();
    setGroups((prev) => {
      if (!clean) return prev.slice(0, -1);
      return prev.filter(
        (g) => String(g.id) !== clean && g.title.toLowerCase() !== clean,
      );
    });
  };

  const handleAddGroup = (title = "") => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      alert("Please enter group name");
      return false;
    }

    if (isGroupTitleExists(cleanTitle)) {
      alert("This group name already exists");
      return false;
    }

    const newGroup = {
      id: Date.now(),
      type: cleanTitle.toLowerCase().replace(/\s+/g, "-"),
      title: cleanTitle,
      tasks: [],
    };

    setGroups((prev) => [...prev, newGroup]);
    return true;
  };

  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      return handleUpdateTask(taskData);
    }
    return handleAddTask(taskData);
  };

  return {
    groups,
    showTaskModal,
    defaultStatus,
    editTask,
    handleAddGroup,
    handleDeleteGroup,
    handleOpenTaskModal,
    handleCloseTaskModal,
    handleOpenEditTaskModal,
    handleSaveTask,
    handleChangeStatus,
    handleDeleteTask,
  };
};

export default useTodo;
