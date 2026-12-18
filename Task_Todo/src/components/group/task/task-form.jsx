import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLanguage } from "../../../i18n";
import { createTaskSchema } from "../../../schema";
import Button from "../../button/button";

const getFieldBorderClass = (hasError) =>
  hasError
    ? "border-[#ef4444] focus:border-[#ef4444]"
    : "border-[#cbd5e1] focus:border-[#2563eb]";

const TaskForm = ({
  groups = [],
  defaultStatus,
  taskToEdit = null,
  onClose,
  onSaveTask,
}) => {
  const { t } = useLanguage();
  const isEditMode = Boolean(taskToEdit);
  const initialValues = {
    title: taskToEdit?.title || "",
    description: taskToEdit?.description || "",
    status:
      taskToEdit?.status != null
        ? String(taskToEdit.status)
        : defaultStatus != null && String(defaultStatus).trim() !== ""
          ? String(defaultStatus)
          : "",
  };

  const schema = useMemo(
    () => createTaskSchema(groups, taskToEdit?.id, t),
    [groups, taskToEdit?.id, t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: initialValues,
  });

  const handleCancel = () => {
    reset(initialValues);
    onClose?.();
  };

  const handleFormSubmit = (formValues) => {
    if (!onSaveTask) return;

    const taskPayload = {
      title: formValues.title,
      description: formValues.description,
      status: formValues.status,
    };

    onSaveTask(
      isEditMode
        ? {
            ...taskToEdit,
            ...taskPayload,
          }
        : taskPayload,
    );
  };

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(handleFormSubmit)}
      autoComplete="off"
    >
      <div className="flex flex-col">
        <label
          htmlFor="task-title"
          className="text-[13px] font-semibold text-[#334155] mb-1.5"
        >
          {t("taskTitleLabel")} <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="task-title"
          type="text"
          aria-invalid={Boolean(errors.title)}
          className={`border rounded-lg px-3 py-2 text-sm outline-none ${getFieldBorderClass(errors.title)}`}
          placeholder={t("taskTitlePlaceholder")}
          {...register("title")}
          autoComplete="off"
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
          {t("taskDescriptionLabel")} <span className="text-[#ef4444]">*</span>
        </label>
        <textarea
          id="task-description"
          rows="4"
          aria-invalid={Boolean(errors.description)}
          className={`border rounded-lg px-3 py-2 text-sm outline-none resize-y ${getFieldBorderClass(errors.description)}`}
          placeholder={t("taskDescriptionPlaceholder")}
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
          {t("taskStatusLabel")} <span className="text-[#ef4444]">*</span>
        </label>
        <select
          id="task-status"
          aria-invalid={Boolean(errors.status)}
          className={`border rounded-lg px-3 py-2 text-sm outline-none bg-white cursor-pointer ${getFieldBorderClass(errors.status)}`}
          {...register("status")}
        >
          <option value="">{t("chooseStatus")}</option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.title}
            </option>
          ))}
        </select>
        {errors.status && (
          <p className="m-0 mt-1 text-xs text-[#ef4444]">
            {errors.status.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2.5 border-t border-[#f1f5f9] pt-4">
        <Button variant="cancel" onClick={handleCancel}>
          {t("cancel")}
        </Button>
        <Button variant="save" type="submit">
          {isEditMode ? t("saveChanges") : t("createTask")}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
