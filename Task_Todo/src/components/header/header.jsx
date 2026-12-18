import { motion } from "motion/react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import useScrollHeader from "../../hooks/useScrollHeader";
import { useLanguage } from "../../i18n";
import Button from "../button/button";
import { MenuProp } from "./menu";

const Header = ({
  register,
  groupTitleError,
  groups = [],
  selectedGroupId = null,
  isMenuOpen,
  onOpenMenu,
  onCloseMenu,
  onSearchGroup,
  onNavigateHome,
  onSelectGroup,
  // onResetGroups,
  onAddGroup,
  onOpenAddTask,
}) => {
  const hidden = useScrollHeader();
  const { lang, setLang, t } = useLanguage();

  const handleTitleClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
      return;
    }
    onSearchGroup?.("");
  };

  const handleSearchFormSubmit = (event) => {
    event.preventDefault();
    onSearchGroup?.();
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: hidden ? "-100%" : "0%",
          opacity: hidden ? 0 : 1,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className={`fixed top-0 z-50 bg-white border-b border-[#e2e8f0] px-6 py-4 flex justify-between items-center flex-wrap gap-4 transition-[left,width] duration-250 ease-in-out ${
          isMenuOpen
            ? "left-0 md:left-72 w-full md:w-[calc(100%-18rem)]"
            : "left-0 w-full"
        }`}
      >
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="menu"
            size="icon"
            onClick={isMenuOpen ? onCloseMenu : onOpenMenu}
            aria-label={isMenuOpen ? t("sidebarCollapse") : t("sidebarExpand")}
            title={isMenuOpen ? t("sidebarCollapse") : t("sidebarExpand")}
          >
            {isMenuOpen ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )}
          </Button>

          <h1
            className="m-0 cursor-pointer text-[20px] font-bold text-[#0f172a]"
            onClick={handleTitleClick}
          >
            {t("appTitle")}
          </h1>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <form
            className="flex items-center gap-3 flex-wrap"
            onSubmit={handleSearchFormSubmit}
          >
            <div className="relative">
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                aria-invalid={Boolean(groupTitleError)}
                className={`border rounded-lg px-3 py-2 text-sm outline-none w-50 ${
                  groupTitleError
                    ? "border-[#ef4444] focus:border-[#ef4444]"
                    : "border-[#cbd5e1] focus:border-[#2563eb]"
                }`}
                {...register("groupTitle")}
              />
              {groupTitleError && (
                <p className="m-0 absolute top-full left-0 mt-0.5 text-[11px] leading-none text-[#ef4444] whitespace-nowrap">
                  {groupTitleError}
                </p>
              )}
            </div>

            <div className="flex justify-between ml-auto">
              <Button className="flex" type="submit" variant="search">
                <svg
                  className="w-4 h-3.5 fill-current pointer-events-none"
                  viewBox="0 0 512 512"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0s208 93.1 208 208zM208 352a144 144 0 1 0 0-288 144 144 0 0 0 0 288z" />
                </svg>
                {t("searchButton")}
              </Button>
            </div>
          </form>

          <Button
            type="button"
            variant="add"
            className="px-4"
            onClick={() => onOpenAddTask?.()}
          >
            <svg
              className="w-3.5 h-3.5 fill-current pointer-events-none "
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              aria-hidden="true"
            >
              <path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L308 576C285.3 544.5 272 505.8 272 464C272 363.4 349.4 280.8 448 272.7L448 234.6C448 217.6 441.3 201.3 429.3 189.3L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM464 608C543.5 608 608 543.5 608 464C608 384.5 543.5 320 464 320C384.5 320 320 384.5 320 464C320 543.5 384.5 608 464 608zM480 400L480 448L528 448C536.8 448 544 455.2 544 464C544 472.8 536.8 480 528 480L480 480L480 528C480 536.8 472.8 544 464 544C455.2 544 448 536.8 448 528L448 480L400 480C391.2 480 384 472.8 384 464C384 455.2 391.2 448 400 448L448 448L448 400C448 391.2 455.2 384 464 384C472.8 384 480 391.2 480 400z" />
            </svg>
            {t("addTask")}
          </Button>

          <div
            role="group"
            aria-label={t("languageLabel")}
            className="inline-flex items-center rounded-lg border border-[#cbd5e1] bg-[#f8fafc] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={`px-2 py-1 rounded-md cursor-pointer transition-colors border-0 ${
                lang === "vi"
                  ? "bg-[green] text-white"
                  : "bg-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              VN
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 rounded-md cursor-pointer transition-colors border-0 ${
                lang === "en"
                  ? "bg-[green] text-white"
                  : "bg-transparent text-[#64748b] hover:text-[#0f172a]"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </motion.header>

      <MenuProp
        isOpen={isMenuOpen}
        onClose={onCloseMenu}
        title={t("menuTitle")}
        groups={groups}
        selectedGroupId={selectedGroupId}
        onSelectGroup={onSelectGroup}
        onNavigateHome={onNavigateHome}
        onAddGroup={onAddGroup}
        // onResetGroups={onResetGroups}
      />
    </>
  );
};

export default Header;
