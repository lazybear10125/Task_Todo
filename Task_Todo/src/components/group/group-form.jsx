import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLanguage } from "../../i18n";
import { createGroupSchema } from "../../schema";
import { showErrorAlert, showInforAlert } from "../../sweetalert";
import Button from "../button/button";

const GroupForm = ({
  groups = [],
  groupToEdit = null,
  onClose,
  onSaveGroup,
}) => {
  const { t } = useLanguage();
  const isEditMode = Boolean(groupToEdit);
  const initialValues = {
    groupTitle: groupToEdit?.title || "",
  };

  const schema = useMemo(
    () => createGroupSchema(groups, groupToEdit?.id, t),
    [groups, groupToEdit?.id, t],
  );

  const {
    register,
    handleSubmit,
    getValues,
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

  const handleValidSubmit = ({ groupTitle }) => {
    if (!onSaveGroup) return;

    const saved = onSaveGroup(
      isEditMode
        ? {
            id: groupToEdit.id,
            title: groupTitle,
          }
        : {
            title: groupTitle,
          },
    );

    if (saved) {
      reset({ groupTitle: "" });
      onClose?.();
    }
  };

  const handleInvalidSubmit = (formErrors) => {
    const groupError = formErrors.groupTitle;
    if (!groupError) return;

    if (!getValues("groupTitle")?.trim()) {
      showInforAlert(
        t("alerts.groupRequiredTitle"),
        t("alerts.groupRequiredText"),
      );
      return;
    }

    if (groupError.type === "custom") {
      showErrorAlert(
        t("alerts.duplicateGroupTitle"),
        t("alerts.duplicateGroupText"),
      );
      return;
    }

    showErrorAlert(t("alerts.invalidGroupNameTitle"), groupError.message);
  };

  const errorMessage = errors.groupTitle?.message?.trim();

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(handleValidSubmit, handleInvalidSubmit)}
      autoComplete="off"
    >
      <div className="flex flex-col">
        <label
          htmlFor="group-title"
          className="text-[13px] font-semibold text-[#334155] mb-1.5"
        >
          {t("groupNameLabel")} <span className="text-[#ef4444]">*</span>
        </label>
        <input
          id="group-title"
          type="text"
          autoFocus
          aria-invalid={Boolean(errors.groupTitle)}
          className={`border rounded-lg px-3 py-2 text-sm outline-none ${
            errors.groupTitle
              ? "border-[#ef4444] focus:border-[#ef4444]"
              : "border-[#cbd5e1] focus:border-[#2563eb]"
          }`}
          placeholder={t("groupNamePlaceholder")}
          {...register("groupTitle")}
        />
        {errorMessage && (
          <p className="m-0 mt-1 text-xs text-[#ef4444]">{errorMessage}</p>
        )}
      </div>

      <div className="flex justify-end gap-2.5 border-t border-[#f1f5f9] pt-4">
        <Button variant="cancel" onClick={handleCancel}>
          {t("cancel")}
        </Button>
        <Button variant="save" type="submit">
          {isEditMode ? t("saveChanges") : t("createGroup")}
        </Button>
      </div>
    </form>
  );
};

export default GroupForm;
