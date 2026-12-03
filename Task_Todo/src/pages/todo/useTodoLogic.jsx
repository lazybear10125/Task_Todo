import { useState } from "react";

import defaultGroups from "../../constants/default-groups";
import { normalizeText } from "../../schema";
import {
  showErrorAlert,
  showInforAlert,
  showSuccessAlert,
  showWarningAlert,
} from "../../sweetalert";

export const useTodo = () => {
  const [groups, setGroups] = useState(defaultGroups);
  console.log("🚀 ~ useTodo ~ groups:", groups);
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

    return groups
      .flatMap((group) => group.tasks || [])
      .some(
        (task) =>
          String(task.id) !== String(currentTaskId) &&
          normalizeText(task.title) === normalizedTitle,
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
      showErrorAlert("No groups available", "Please create a group first");
      return false;
    }

    if (isDuplicateTask(newTask.title)) {
      showWarningAlert(
        "Task already exists",
        "This task title has already been used",
      );
      return false;
    }

    const requestedStatus = newTask.status ?? groups[0]?.id;
    const targetGroup = groups.find(
      (group) => String(group.id) === String(requestedStatus),
    );
    if (!targetGroup) {
      showErrorAlert("Invalid group", "Selected group does not exist");
      return false;
    }

    const newTaskItem = {
      ...newTask,
      id: newTask.id || Date.now(),
      title: newTask.title.trim(),
      description: (newTask.description || "").trim(),
      status: targetGroup.id,
    };

    showSuccessAlert("Task new successfully created");

    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        if (String(group.id) !== String(targetGroup.id)) return group;
        return {
          ...group,
          tasks: [...(group.tasks || []), newTaskItem],
        };
      }),
    );
    handleCloseTaskModal();
    return;
  };

  const handleUpdateTask = (updatedTask) => {
    if (isDuplicateTask(updatedTask.title, updatedTask.id)) {
      showWarningAlert("This task title already exists");
      return false;
    }

    const targetGroup = groups.find(
      (group) => String(group.id) === String(updatedTask.status),
    );
    if (!targetGroup) {
      showErrorAlert("Selected group does not exist");
      return false;
    }

    const taskToUpdate = {
      ...updatedTask,
      title: updatedTask.title.trim(),
      description: (updatedTask.description || "").trim(),
      status: targetGroup.id,
    };

    showSuccessAlert("Editing successfully");

    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        const tasks = group.tasks || [];
        const isTargetGroup = String(group.id) === String(targetGroup.id);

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
    handleCloseTaskModal();
  };

  const handleChangeStatus = (taskId, newStatus) => {
    setGroups((prevGroups) => {
      const targetGroup = prevGroups.find(
        (group) => String(group.id) === String(newStatus),
      );

      if (!targetGroup) return prevGroups;

      const movedTask = prevGroups
        .flatMap((group) => group.tasks || [])
        .find((task) => String(task.id) === String(taskId));

      if (!movedTask || String(movedTask.status) === String(newStatus)) {
        return prevGroups;
      }

      return prevGroups.map((group) => {
        const tasks = (group.tasks || []).filter(
          (task) => String(task.id) !== String(taskId),
        );

        return {
          ...group,
          tasks:
            String(group.id) === String(newStatus)
              ? [...tasks, { ...movedTask, status: targetGroup.id }]
              : tasks,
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
    showSuccessAlert("Delete Task successfully");
  };

  const handleDeleteGroup = (groupId) => {
    if (groupId == null || groupId === "") return;

    setGroups((prevGroups) =>
      prevGroups.filter((group) => String(group.id) !== String(groupId)),
    );
    showSuccessAlert("Delete Group successfully");
  };

  const handleAddGroup = (title = "") => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      showInforAlert("Group name required!", "Please enter a group name!");
      return false;
    }

    if (isDuplicateGroup(trimmedTitle)) {
      showErrorAlert(
        "Group name already exists",
        "This group name already exists",
      );
      return false;
    }

    const newGroup = {
      id: Date.now(),
      type: trimmedTitle.toLowerCase().replace(/\s+/g, "-"),
      title: trimmedTitle,
      tasks: [],
    };

    setGroups((prevGroups) => [...prevGroups, newGroup]);
    showSuccessAlert("Group new successfully created");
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
