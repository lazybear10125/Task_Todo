import { useRef } from "react";
import { useDroppable } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";

import {
  findGroupByTaskId,
  getGroupDndId,
  getTaskDndId,
  moveTaskBetweenGroups,
  reorderTaskInGroup,
} from "./dnd-utils";

export const useDroppableGroup = (groupId) =>
  useDroppable({
    id: getGroupDndId(groupId),
    type: "group",
    accept: "task",
    collisionPriority: 1, // CollisionPriority.Low so task sortables take precedence
    data: {
      type: "group",
      groupId,
    },
  });

export const useSortableTask = ({ task, index, groupId }) =>
  useSortable({
    id: getTaskDndId(task.id),
    index,
    group: getGroupDndId(groupId),
    type: "task",
    accept: "task",
    data: {
      type: "task",
      task,
      groupId,
    },
  });

export const useTaskDragHandlers = ({ groups, setGroups }) => {
  const snapshotRef = useRef(null);

  const handleDragStart = () => {
    snapshotRef.current = groups.map((group) => ({
      ...group,
      tasks: [...(group.tasks || [])],
    }));
  };

  const handleDragOver = (event) => {
    const { source, target } = event.operation;
    if (!source || !target) return;
    if (source.data?.type !== "task") return;

    const sourceTaskId = source.data.task?.id;
    if (sourceTaskId == null) return;

    const sourceGroup = findGroupByTaskId(groups, sourceTaskId);
    if (!sourceGroup) return;

    if (target.data?.type === "task") {
      const targetTaskId = target.data.task?.id;
      if (
        targetTaskId == null ||
        String(targetTaskId) === String(sourceTaskId)
      ) {
        return;
      }

      const targetGroup = findGroupByTaskId(groups, targetTaskId);
      if (!targetGroup || String(sourceGroup.id) === String(targetGroup.id)) {
        return;
      }

      const targetIndex = (targetGroup.tasks || []).findIndex(
        (task) => String(task.id) === String(targetTaskId),
      );

      setGroups((prevGroups) =>
        moveTaskBetweenGroups(prevGroups, {
          taskId: sourceTaskId,
          targetGroupId: targetGroup.id,
          targetIndex,
        }),
      );
      return;
    }

    if (target.data?.type === "group") {
      const targetGroupId = target.data.groupId;
      if (
        targetGroupId == null ||
        String(sourceGroup.id) === String(targetGroupId)
      ) {
        return;
      }

      setGroups((prevGroups) =>
        moveTaskBetweenGroups(prevGroups, {
          taskId: sourceTaskId,
          targetGroupId,
          targetIndex: null,
        }),
      );
    }
  };

  const handleDragEnd = (event) => {
    if (event.canceled) {
      if (snapshotRef.current) {
        setGroups(snapshotRef.current);
      }
      snapshotRef.current = null;
      return;
    }

    snapshotRef.current = null;

    const { source, target } = event.operation;
    if (!source || !target || source.data?.type !== "task") return;

    const sourceTaskId = source.data.task?.id;
    if (sourceTaskId == null) return;

    if (isSortable(source)) {
      const toIndex = source.sortable.index;
      setGroups((prevGroups) =>
        reorderTaskInGroup(prevGroups, {
          taskId: sourceTaskId,
          toIndex,
        }),
      );
    }
  };

  return {
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  };
};
