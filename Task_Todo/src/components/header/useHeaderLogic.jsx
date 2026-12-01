import { useState } from "react";

export const useHeaderLogic = ({ groups = [], onAddGroup } = {}) => {
  const [groupTitle, setGroupTitle] = useState("");
  const [searchGroup, setSearchGroup] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOpenMenu = () => {
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const handleAddGroupSubmit = (event) => {
    event.preventDefault();
    if (onAddGroup?.(groupTitle)) {
      setGroupTitle("");
    }
  };

  const handleSearchGroup = () => {
    setSearchGroup(groupTitle.trim());
  };

  const normalizedKeyword = searchGroup.toLowerCase();
  const filteredGroups = groups.filter((group) =>
    (group.title || "").toLowerCase().includes(normalizedKeyword),
  );

  return {
    groupTitle,
    setGroupTitle,
    filteredGroups,
    isMenuOpen,
    handleOpenMenu,
    handleCloseMenu,
    handleAddGroupSubmit,
    handleSearchGroup,
  };
};

export default useHeaderLogic;
