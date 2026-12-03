import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createGroupSchema } from "../../schema";
import { showErrorAlert, showInforAlert } from "../../sweetalert";

export const useHeaderLogic = ({ groups = [], onAddGroup } = {}) => {
  const [searchGroup, setSearchGroup] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const groupSchema = createGroupSchema(groups);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(groupSchema),
    defaultValues: {
      groupTitle: "",
    },
  });

  const handleOpenMenu = () => {
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const handleAddGroupSubmit = handleSubmit(
    ({ groupTitle }) => {
      if (onAddGroup?.(groupTitle)) {
        reset({ groupTitle: "" });
        setSearchGroup("");
      }
    },
    (formErrors) => {
      const groupError = formErrors.groupTitle;

      if (!groupError) return;

      if (!getValues("groupTitle")?.trim()) {
        showInforAlert("Group name required!", "Please enter a group name!");
        return;
      }

      if (groupError.type === "custom") {
        showErrorAlert(
          "Group name already exists",
          "This group name already exists",
        );
        return;
      }

      showErrorAlert("Invalid group name", groupError.message);
    },
  );

  const handleSearchGroup = () => {
    clearErrors("groupTitle");
    setSearchGroup((getValues("groupTitle") || "").trim());
  };

  const normalizedKeyword = searchGroup.toLowerCase();
  const filteredGroups = groups.filter((group) =>
    (group.title || "").toLowerCase().includes(normalizedKeyword),
  );
  const isGroupNotFound =
    normalizedKeyword !== "" && filteredGroups.length === 0;

  return {
    register,
    groupTitleError: errors.groupTitle?.message || "",
    filteredGroups,
    isMenuOpen,
    isGroupNotFound,
    handleOpenMenu,
    handleCloseMenu,
    handleAddGroupSubmit,
    handleSearchGroup,
  };
};

export default useHeaderLogic;
