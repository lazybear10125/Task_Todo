import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema } from "../../../schema/task_schema";
import Button from "../../button/button";

const TaskForm = ({
  groups = [],
  defaultStatus,
  taskToEdit = null,
  onClose,
  onSaveTask,
}) => {
  const isEditMode = Boolean(taskToEdit);
  const initialValues = {
    title: taskToEdit?.title || "",
    description: taskToEdit?.description || "",
    status: String(taskToEdit?.status ?? defaultStatus ?? groups[0]?.id ?? 1),
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: initialValues,
  });

  const handleCancel = () => {
    reset(initialValues);
    onClose?.();
  };

  const handleFormSubmit = (formValues) => {
    const taskPayload = {
      title: formValues.title,
      description: formValues.description,
      status: formValues.status,
    };

    if (onSaveTask) {
      const isSaved = onSaveTask(
        isEditMode
          ? {
              ...taskToEdit,
              ...taskPayload,
            }
          : taskPayload,
      );

      if (isSaved === false) return;
    }

    onClose?.();
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <div className="flex flex-col">
        <label
          htmlFor="task-title"
          className="text-[13px] font-semibold text-[#334155] mb-1.5"
        >
          Title <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="task-title"
          type="text"
          className="border border-[#cbd5e1] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563eb]"
          placeholder="Enter task title..."
          {...register("title")}
        />
        {errors.title && (
          <p className="m-0 mt-1 text-xs text-[#ef4444]">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="flex flex-col">
        <label
          htmlFor="task-description"
          className="text-[13px] font-semibold text-[#334155] mb-1.5"
        >
          Description <span className="text-[#ef4444]">*</span>
        </label>
        <textarea
          id="task-description"
          rows="4"
          className="border border-[#cbd5e1] rounded-lg px-3 py-2 text-sm outline-none resize-y focus:border-[#2563eb]"
          placeholder="Enter task description..."
          {...register("description")}
        />
        {errors.description && (
          <p className="m-0 mt-1 text-xs text-[#ef4444]">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex flex-col">
        <label
          htmlFor="task-status"
          className="text-[13px] font-semibold text-[#334155] mb-1.5"
        >
          Status
        </label>
        <select
          id="task-status"
          className="border border-[#cbd5e1] rounded-lg px-3 py-2 text-sm outline-none bg-white cursor-pointer"
          {...register("status")}
        >
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.title}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-2.5 border-t border-[#f1f5f9] pt-4">
        <Button variant="cancel" onClick={handleCancel}>
          Cancel
        </Button>
        <Button variant="save" type="submit">
          {isEditMode ? "Save Changes" : "Create Task"}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
