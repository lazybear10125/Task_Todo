export const getGroupDndId = (groupId) => `group-drop-${groupId}`;
export const getTaskDndId = (taskId) => `task-sort-${taskId}`;

export const findGroupByTaskId = (groups, taskId) =>
  groups.find((group) =>
    (group.tasks || []).some((task) => String(task.id) === String(taskId)),
  );

export const moveTaskBetweenGroups = (
  groups,
  { taskId, targetGroupId, targetIndex = null },
) => {
  const sourceGroup = findGroupByTaskId(groups, taskId);
  const targetGroup = groups.find(
    (group) => String(group.id) === String(targetGroupId),
  );

  if (!sourceGroup || !targetGroup) return groups;
  if (String(sourceGroup.id) === String(targetGroup.id)) return groups;

  const movedTask = (sourceGroup.tasks || []).find(
    (task) => String(task.id) === String(taskId),
  );
  if (!movedTask) return groups;

  const updatedTask = {
    ...movedTask,
    status: targetGroup.id,
  };

  return groups.map((group) => {
    if (String(group.id) === String(sourceGroup.id)) {
      return {
        ...group,
        tasks: (group.tasks || []).filter(
          (task) => String(task.id) !== String(taskId),
        ),
      };
    }

    if (String(group.id) === String(targetGroup.id)) {
      const currentTasks = (group.tasks || []).filter(
        (task) => String(task.id) !== String(taskId),
      );
      const insertIndex =
        typeof targetIndex === "number" &&
        targetIndex >= 0 &&
        targetIndex <= currentTasks.length
          ? targetIndex
          : currentTasks.length;

      const nextTasks = [...currentTasks];
      nextTasks.splice(insertIndex, 0, updatedTask);

      return {
        ...group,
        tasks: nextTasks,
      };
    }

    return group;
  });
};

export const reorderTaskInGroup = (groups, { taskId, toIndex }) => {
  if (typeof toIndex !== "number" || toIndex < 0) return groups;

  const group = findGroupByTaskId(groups, taskId);
  if (!group) return groups;

  const tasks = group.tasks || [];
  const fromIndex = tasks.findIndex(
    (task) => String(task.id) === String(taskId),
  );

  if (fromIndex === -1 || toIndex >= tasks.length || fromIndex === toIndex) {
    return groups;
  }

  const nextTasks = [...tasks];
  const [movedTask] = nextTasks.splice(fromIndex, 1);
  nextTasks.splice(toIndex, 0, movedTask);

  return groups.map((item) =>
    String(item.id) === String(group.id) ? { ...item, tasks: nextTasks } : item,
  );
};
