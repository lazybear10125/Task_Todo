import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import { createGroupSchema } from "../../schema";
import { showErrorAlert, showInforAlert } from "../../sweetalert";

export const useHeaderLogic = ({ groups = [], onAddGroup } = {}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [searchGroup, setSearchGroup] = useState(searchParams.get("q") || "");

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const groupSchema = createGroupSchema(groups);

  const location = useLocation();

  const isSearchPage = location.pathname === "/search";

  useEffect(() => {
    if (isSearchPage) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearchGroup(searchParams.get("q") || "");
      return;
    }

    setSearchGroup("");
  }, [location.pathname, searchParams, isSearchPage]);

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

    const keyword = (getValues("groupTitle") || "").trim();

    setSearchGroup(keyword);

    if (keyword) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
      return;
    }

    navigate("/home");
  };

  const normalizedKeyword = searchGroup.toLowerCase();

  const filteredGroups = isSearchPage
    ? groups.filter((group) =>
        group.title.toLowerCase().includes(normalizedKeyword),
      )
    : groups;

  const isGroupNotFound =
    isSearchPage && normalizedKeyword !== "" && filteredGroups.length === 0;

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
