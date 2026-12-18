import { useState } from "react";

import defaultGroups from "../../constants/default-groups";
import { useLanguage } from "../../i18n";
import { normalizeText } from "../../schema";
import {
  showErrorAlert,
  showInforAlert,
  showSuccessAlert,
  showWarningAlert,
} from "../../sweetalert";

const createInitialGroups = () =>
  defaultGroups.map((group) => ({
    ...group,
    tasks: (group.tasks || []).map((task) => ({ ...task })),
  }));

export const useTodo = () => {
  const { t } = useLanguage();
  const [groups, setGroups] = useState(createInitialGroups);
  console.log("🚀 ~ useTodo ~ groups:", groups);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState("");
  const [editTask, setEditTask] = useState(null);
  const [editGroup, setEditGroup] = useState(null);

  const isDuplicateGroup = (title, currentGroupId = null) => {
    const normalizedTitle = normalizeText(title);

    return groups.some(
      (group) =>
        String(group.id) !== String(currentGroupId) &&
        normalizeText(group.title) === normalizedTitle,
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
      typeof status === "string" || typeof status === "number" ? status : "";
    setDefaultStatus(selectedStatus);
    setShowTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setShowTaskModal(false);
    setEditTask(null);
  };

  const handleOpenAddGroupModal = () => {
    setEditGroup(null);
    setShowGroupModal(true);
  };

  const handleOpenEditGroupModal = (group) => {
    if (!group) return;
    setEditGroup(group);
    setShowGroupModal(true);
  };

  const handleCloseGroupModal = () => {
    setShowGroupModal(false);
    setEditGroup(null);
  };

  const handleOpenEditTaskModal = (task) => {
    setEditTask(task);
    setDefaultStatus(task.status ?? groups[0]?.id ?? 1);
    setShowTaskModal(true);
  };

  const handleAddTask = (newTask) => {
    if (groups.length === 0) {
      showErrorAlert(t("alerts.noGroupsTitle"), t("alerts.noGroupsText"));
      return false;
    }

    if (isDuplicateTask(newTask.title)) {
      showWarningAlert(
        t("alerts.duplicateTaskTitle"),
        t("alerts.duplicateTaskText"),
      );
      return false;
    }

    const requestedStatus = newTask.status;
    if (requestedStatus == null || String(requestedStatus).trim() === "") {
      showErrorAlert(
        t("alerts.statusRequiredTitle"),
        t("alerts.statusRequiredText"),
      );
      return false;
    }

    const targetGroup = groups.find(
      (group) => String(group.id) === String(requestedStatus),
    );
    if (!targetGroup) {
      showErrorAlert(
        t("alerts.invalidGroupTitle"),
        t("alerts.invalidGroupText"),
      );
      return false;
    }

    const newTaskItem = {
      ...newTask,
      id: newTask.id || Date.now(),
      title: newTask.title.trim(),
      description: (newTask.description || "").trim(),
      status: targetGroup.id,
    };

    showSuccessAlert(t("alerts.taskCreated"));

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
    return true;
  };

  const handleUpdateTask = (updatedTask) => {
    if (isDuplicateTask(updatedTask.title, updatedTask.id)) {
      showWarningAlert(t("alerts.duplicateTaskText"));
      return false;
    }

    const targetGroup = groups.find(
      (group) => String(group.id) === String(updatedTask.status),
    );
    if (!targetGroup) {
      showErrorAlert(t("alerts.invalidGroupText"));
      return false;
    }

    const taskToUpdate = {
      ...updatedTask,
      title: updatedTask.title.trim(),
      description: (updatedTask.description || "").trim(),
      status: targetGroup.id,
    };

    showSuccessAlert(t("alerts.taskUpdated"));

    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        const tasks = group.tasks || [];
        const isTargetGroup = String(group.id) === String(targetGroup.id);
        const alreadyInGroup = tasks.some(
          (task) => String(task.id) === String(taskToUpdate.id),
        );

        if (isTargetGroup && alreadyInGroup) {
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

        return {
          ...group,
          tasks: isTargetGroup ? [...otherTasks, taskToUpdate] : otherTasks,
        };
      }),
    );
    handleCloseTaskModal();
    return true;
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
    showSuccessAlert(t("alerts.taskDeleted"));
  };

  const handleDeleteGroup = (groupId) => {
    if (groupId == null || groupId === "") return;

    setGroups((prevGroups) =>
      prevGroups.filter((group) => String(group.id) !== String(groupId)),
    );
    showSuccessAlert(t("alerts.groupDeleted"));
  };

  const handleAddGroup = (title = "") => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      showInforAlert(
        t("alerts.groupRequiredTitle"),
        t("alerts.groupRequiredText"),
      );
      return false;
    }

    if (isDuplicateGroup(trimmedTitle)) {
      showErrorAlert(
        t("alerts.duplicateGroupTitle"),
        t("alerts.duplicateGroupText"),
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
    showSuccessAlert(t("alerts.groupCreated"));
    return true;
  };

  const handleUpdateGroup = (updatedGroup) => {
    const trimmedTitle = (updatedGroup?.title || "").trim();
    if (!trimmedTitle) {
      showInforAlert(
        t("alerts.groupRequiredTitle"),
        t("alerts.groupRequiredText"),
      );
      return false;
    }

    if (isDuplicateGroup(trimmedTitle, updatedGroup.id)) {
      showErrorAlert(
        t("alerts.duplicateGroupTitle"),
        t("alerts.duplicateGroupText"),
      );
      return false;
    }

    setGroups((prevGroups) =>
      prevGroups.map((group) =>
        String(group.id) === String(updatedGroup.id)
          ? {
              ...group,
              title: trimmedTitle,
              type: trimmedTitle.toLowerCase().replace(/\s+/g, "-"),
            }
          : group,
      ),
    );
    showSuccessAlert(t("alerts.groupUpdated"));
    return true;
  };

  const handleSaveGroup = (groupValues) => {
    if (groupValues?.id != null) {
      return handleUpdateGroup(groupValues);
    }
    return handleAddGroup(groupValues?.title || "");
  };

  const handleSaveTask = (taskValues) => {
    if (taskValues.id) {
      return handleUpdateTask(taskValues);
    }
    return handleAddTask(taskValues);
  };

  return {
    groups,
    setGroups,
    showTaskModal,
    showGroupModal,
    defaultStatus,
    editTask,
    editGroup,
    handleAddGroup,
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
  };
};

export default useTodo;
