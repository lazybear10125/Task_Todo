import { useState } from "react";
import defaultGroups from "../../constants/default-groups";

const normalizeText = (text) => (text || "").trim().toLowerCase();

export const useTodo = () => {
  const [groups, setGroups] = useState(defaultGroups);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState(1);
  const [editTask, setEditTask] = useState(null);

  const isDuplicateGroup = (title) => {
    const normalizedTitle = normalizeText(title);
    return groups.some(
      (group) => normalizeText(group.title) === normalizedTitle,
    );
  };

  const isDuplicateTask = (title, currentTaskId = null) => {
    const normalizedTitle = normalizeText(title);
    return groups.some((group) =>
      (group.tasks || []).some(
        (task) =>
          String(task.id) !== String(currentTaskId) &&
          normalizeText(task.title) === normalizedTitle,
      ),
    );
  };

  const handleOpenAddTaskModal = (status) => {
    setEditTask(null);
    const selectedStatus =
      typeof status === "string" || typeof status === "number"
        ? status
        : (groups[0]?.id ?? 1);
    setDefaultStatus(selectedStatus);
    setShowTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setShowTaskModal(false);
    setEditTask(null);
  };

  const handleOpenEditTaskModal = (task) => {
    setEditTask(task);
    setDefaultStatus(task.status ?? groups[0]?.id ?? 1);
    setShowTaskModal(true);
  };

  const handleAddTask = (newTask) => {
    if (groups.length === 0) {
      alert("Please create a group first");
      return false;
    }

    if (isDuplicateTask(newTask.title)) {
      alert("This task title already exists");
      return false;
    }

    const requestedStatus = newTask.status ?? groups[0]?.id;
    const targetGroup = groups.find(
      (group) => String(group.id) === String(requestedStatus),
    );
    if (!targetGroup) {
      alert("Selected group does not exist");
      return false;
    }

    const newTaskItem = {
      ...newTask,
      id: newTask.id || Date.now(),
      title: newTask.title.trim(),
      description: (newTask.description || "").trim(),
      status: targetGroup.id,
    };

    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        if (String(group.id) !== String(targetGroup.id)) return group;
        return {
          ...group,
          tasks: [...(group.tasks || []), newTaskItem],
        };
      }),
    );
    return true;
  };

  const handleUpdateTask = (updatedTask) => {
    if (isDuplicateTask(updatedTask.title, updatedTask.id)) {
      alert("This task title already exists");
      return false;
    }

    const targetGroup = groups.find(
      (group) => String(group.id) === String(updatedTask.status),
    );
    if (!targetGroup) {
      alert("Selected group does not exist");
      return false;
    }

    const taskToUpdate = {
      ...updatedTask,
      title: updatedTask.title.trim(),
      description: (updatedTask.description || "").trim(),
      status: targetGroup.id,
    };

    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        const tasks = group.tasks || [];
        const isTargetGroup = String(group.id) === String(targetGroup.id);
        const hasTask = tasks.some(
          (task) => String(task.id) === String(taskToUpdate.id),
        );

        if (isTargetGroup && hasTask) {
          return {
            ...group,
            tasks: tasks.map((task) =>
              String(task.id) === String(taskToUpdate.id) ? taskToUpdate : task,
            ),
          };
        }

        const otherTasks = tasks.filter(
          (task) => String(task.id) !== String(taskToUpdate.id),
        );

        if (isTargetGroup) {
          return {
            ...group,
            tasks: [...otherTasks, taskToUpdate],
          };
        }

        return {
          ...group,
          tasks: otherTasks,
        };
      }),
    );
    return true;
  };

  const handleChangeStatus = (taskId, newStatus) => {
    setGroups((prevGroups) => {
      const targetGroup = prevGroups.find(
        (group) => String(group.id) === String(newStatus),
      );
      if (!targetGroup) return prevGroups;

      let movedTask = null;
      for (const group of prevGroups) {
        const foundTask = (group.tasks || []).find(
          (task) => String(task.id) === String(taskId),
        );
        if (foundTask) {
          movedTask = foundTask;
          break;
        }
      }

      if (!movedTask || String(movedTask.status) === String(targetGroup.id)) {
        return prevGroups;
      }

      return prevGroups.map((group) => {
        const remainingTasks = (group.tasks || []).filter(
          (task) => String(task.id) !== String(taskId),
        );

        if (String(group.id) === String(targetGroup.id)) {
          return {
            ...group,
            tasks: [
              ...remainingTasks,
              { ...movedTask, status: targetGroup.id },
            ],
          };
        }

        return {
          ...group,
          tasks: remainingTasks,
        };
      });
    });
  };

  const handleDeleteTask = (taskId) => {
    setGroups((prevGroups) =>
      prevGroups.map((group) => ({
        ...group,
        tasks: (group.tasks || []).filter(
          (task) => String(task.id) !== String(taskId),
        ),
      })),
    );
  };

  const handleDeleteGroup = (groupId) => {
    if (groupId == null || groupId === "") return;

    setGroups((prevGroups) =>
      prevGroups.filter((group) => String(group.id) !== String(groupId)),
    );
  };

  const handleAddGroup = (title = "") => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      alert("Please enter group name");
      return false;
    }

    if (isDuplicateGroup(trimmedTitle)) {
      alert("This group name already exists");
      return false;
    }

    const newGroup = {
      id: Date.now(),
      type: trimmedTitle.toLowerCase().replace(/\s+/g, "-"),
      title: trimmedTitle,
      tasks: [],
    };

    setGroups((prevGroups) => [...prevGroups, newGroup]);
    return true;
  };

  const handleSaveTask = (taskValues) => {
    if (taskValues.id) {
      return handleUpdateTask(taskValues);
    }
    return handleAddTask(taskValues);
  };

  return {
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
  };
};

export default useTodo;
