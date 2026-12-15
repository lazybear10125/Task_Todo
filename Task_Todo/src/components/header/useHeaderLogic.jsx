import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import defaultGroups from "../../constants/default-groups";
import { showSuccessAlert } from "../../sweetalert";

const cloneDefaultGroups = () =>
  defaultGroups.map((group) => ({
    ...group,
    tasks: (group.tasks || []).map((task) => ({ ...task })),
  }));

export const useHeaderLogic = ({
  groups = [],
  setGroups,
  onClearSelection,
} = {}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isSearchPage = location.pathname === "/search";
  const urlKeyword = isSearchPage ? (searchParams.get("q") || "").trim() : "";

  const {
    register,
    getValues,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      groupTitle: urlKeyword,
    },
  });

  useEffect(() => {
    setValue("groupTitle", urlKeyword);
  }, [urlKeyword, setValue]);

  const handleOpenMenu = () => {
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const handleSearchGroup = (explicitKeyword) => {
    clearErrors("groupTitle");

    const rawKeyword =
      typeof explicitKeyword === "string"
        ? explicitKeyword
        : getValues("groupTitle") || "";
    const keyword = rawKeyword.trim();

    if (typeof explicitKeyword === "string") {
      setValue("groupTitle", keyword);
    }

    if (keyword) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
      return;
    }

    navigate("/home");
  };

  const handleNavigateHome = () => {
    clearErrors("groupTitle");
    setValue("groupTitle", "");
    onClearSelection?.();
    navigate("/home");
  };

  const handleResetGroups = () => {
    setGroups?.(cloneDefaultGroups());
    clearErrors("groupTitle");
    setValue("groupTitle", "");
    onClearSelection?.();
    navigate("/home");
    showSuccessAlert("Reset groups to default");
  };

  const normalizedKeyword = urlKeyword.toLowerCase();

  const filteredGroups =
    isSearchPage && normalizedKeyword !== ""
      ? groups.filter((group) =>
          (group.title || "").toLowerCase().includes(normalizedKeyword),
        )
      : groups;

  const isGroupNotFound =
    isSearchPage && normalizedKeyword !== "" && filteredGroups.length === 0;

  return {
    register,
    groupTitleError: errors.groupTitle?.message || "",
    filteredGroups,
    isSearchPage,
    isMenuOpen,
    isGroupNotFound,
    handleOpenMenu,
    handleCloseMenu,
    handleSearchGroup,
    handleNavigateHome,
    handleResetGroups,
  };
};

export default useHeaderLogic;
