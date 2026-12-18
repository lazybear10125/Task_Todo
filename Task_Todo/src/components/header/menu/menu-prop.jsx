import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Plus } from "lucide-react";

import { useLanguage } from "../../../i18n";
import Button from "../../button/button";

const MenuProp = ({
  isOpen,
  onClose,
  title = "Menu",
  groups = [],
  selectedGroupId = null,
  onSelectGroup,
  onNavigateHome,
  onResetGroups,
  onAddGroup,
  children,
}) => {
  const { t } = useLanguage();
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleGroupClick = (groupId) => {
    onSelectGroup?.(groupId);
    onClose?.();
  };

  const handleHomeClick = () => {
    onNavigateHome?.();
    onClose?.();
  };

  const handleResetClick = () => {
    onResetGroups?.();
    onClose?.();
  };

  // console.log("🚀 ~ MenuProp ~ onAddGroup:", onAddGroup);
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden"
            onClick={onClose}
          />
          <motion.aside
            key="menu-sidebar"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.25, ease: "easeInOut" }}
            className="fixed top-0 left-0 z-50 bg-white h-full w-72 max-w-[85vw] border-r border-[#e2e8f0] p-5 sm:p-6 shadow-xl flex flex-col gap-4"
            aria-label={title}
          >
            <div className="flex justify-between items-center border-b border-[#f1f5f9] pb-3">
              <h2 className="m-0 text-[18px] font-bold text-[#0f172a]">
                {title}
              </h2>
            </div>

            {onNavigateHome && (
              <Button
                type="button"
                variant="item_menu"
                className="justify-start py-2"
                onClick={handleHomeClick}
              >
                {t("homeAllGroups")}
              </Button>
            )}

            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[#64748b] pt-1">
              <span>{t("groupsLabel")}</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="add"
                  onClick={onAddGroup}
                  className="p-0!  shrink-0 self-start justify-self-start bg-transparent! text-[#64748b]! border!  border-[#cbd5e1]! hover:bg-[#eff6ff]! hover:border-[black]! hover:text-[black]! transition-all duration-200 rounded-full! "
                  title={t("addGroup")}
                  aria-label={t("addGroup")}
                >
                  <Plus size={16} />
                </Button>
                <span>{groups.length}</span>{" "}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-2 pr-0.5">
              {children ??
                (groups.length === 0 ? (
                  <p className="m-0 text-sm text-[#94a3b8] text-center py-6 border border-dashed border-[#e2e8f0] rounded-lg">
                    {t("noGroupsAvailable")}
                  </p>
                ) : (
                  groups.map((group) => {
                    const isSelected =
                      selectedGroupId != null &&
                      String(selectedGroupId) === String(group.id);

                    return (
                      <Button
                        key={group.id}
                        // isSelected={isSelected}
                        type="button"
                        variant="item_menu"
                        aria-current={isSelected ? "true" : undefined}
                        className={
                          isSelected
                            ? "justify-between py-2 bg-[#eff6ff] border-[gray]! text-[black]! font-bold"
                            : "justify-between py-2"
                        }
                        onClick={() => handleGroupClick(group.id)}
                      >
                        <span className="truncate">{group.title}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                            isSelected
                              ? "bg-[#dbeafe] text-[black]"
                              : "bg-[#f1f5f9] text-[#64748b]"
                          }`}
                        >
                          {group.tasks?.length || 0}
                        </span>
                      </Button>
                    );
                  })
                ))}
            </div>

            {onResetGroups && (
              <div className="border-t border-[#f1f5f9] pt-3">
                <Button
                  type="button"
                  variant="reset"
                  className="w-full justify-center py-2 text-sm"
                  onClick={handleResetClick}
                >
                  {t("resetDefaultGroups")}
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MenuProp;
