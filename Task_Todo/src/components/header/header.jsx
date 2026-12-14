import { motion } from "motion/react";

import useScrollHeader from "../../hooks/useScrollHeader";
// import useHeaderLogic from "./useHeaderLogic";
import Button from "../button/button";
import { MenuProp } from "./menu";
import { useLocation, useNavigate } from "react-router-dom";

const Header = ({
  register,
  groupTitleError,
  isMenuOpen,
  onOpenMenu,
  onCloseMenu,
  onAddGroupSubmit,
  onSearchGroup,
  onOpenAddTask,
}) => {
  // console.log("🚀 ~ Header ~ onSearchGroup:", onSearchGroup);
  const hidden = useScrollHeader();

  // const header = useHeaderLogic();

  const navigate = useNavigate();

  const location = useLocation();
  console.log("🚀 ~ Header ~ location:", location);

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
        className="fixed top-0 left-0 w-full z-50 bg-white border-b border-[#e2e8f0] px-6 py-4 flex justify-between items-center flex-wrap gap-4"
      >
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="menu"
            onClick={onOpenMenu}
            aria-label="Open menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="w-6 h-6 fill-current text-gray-700"
            >
              <path d="M64 160C64 142.3 78.3 128 96 128L480 128C497.7 128 512 142.3 512 160C512 177.7 497.7 192 480 192L96 192C78.3 192 64 177.7 64 160zM128 320C128 302.3 142.3 288 160 288L544 288C561.7 288 576 302.3 576 320C576 337.7 561.7 352 544 352L160 352C142.3 352 128 337.7 128 320zM512 480C512 497.7 497.7 512 480 512L96 512C78.3 512 64 497.7 64 480C64 462.3 78.3 448 96 448L480 448C497.7 448 512 462.3 512 480z" />
            </svg>
          </Button>

          <h1
            className="m-0 cursor-pointer text-[20px] font-bold text-[#0f172a]"
            // onClick={() => {
            //   navigate("/home");
            //   window.location.reload();
            // }}
            onClick={() => {
              onSearchGroup("");
              navigate("/home", { replace: true });
              // console.log("🚀 ~ Header ~ navigate:", navigate);
            }}
          >
            Todo Task
          </h1>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <form className="flex items-center gap-2" onSubmit={onAddGroupSubmit}>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter group name..."
                aria-invalid={Boolean(groupTitleError)}
                className={`border rounded-lg px-3 py-2 text-sm outline-none w-45 ${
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

            <Button type="submit" variant="add">
              <svg
                className="w-3.5 h-3.5 fill-current pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                aria-hidden="true"
              >
                <path d="M576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 160C64 124.7 92.7 96 128 96L266.7 96C280.5 96 294 100.5 305.1 108.8L343.5 137.6C349 141.8 355.8 144 362.7 144L512 144C547.3 144 576 172.7 576 208L576 448zM320 224C306.7 224 296 234.7 296 248L296 296L248 296C234.7 296 224 306.7 224 320C224 333.3 234.7 344 248 344L296 344L296 392C296 405.3 306.7 416 320 416C333.3 416 344 405.3 344 392L344 344L392 344C405.3 344 416 333.3 416 320C416 306.7 405.3 296 392 296L344 296L344 248C344 234.7 333.3 224 320 224z" />
              </svg>
              Add Group
            </Button>

            <Button type="button" variant="search" onClick={onSearchGroup}>
              <svg
                className="w-3.5 h-3.5 fill-current pointer-events-none"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0s208 93.1 208 208zM208 352a144 144 0 1 0 0-288 144 144 0 0 0 0 288z" />
              </svg>
              Search
            </Button>
          </form>

          <Button
            type="button"
            variant="add"
            className="px-4"
            onClick={() => onOpenAddTask?.()}
          >
            <svg
              className="w-3.5 h-3.5 fill-current pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              aria-hidden="true"
            >
              <path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L308 576C285.3 544.5 272 505.8 272 464C272 363.4 349.4 280.8 448 272.7L448 234.6C448 217.6 441.3 201.3 429.3 189.3L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM464 608C543.5 608 608 543.5 608 464C608 384.5 543.5 320 464 320C384.5 320 320 384.5 320 464C320 543.5 384.5 608 464 608zM480 400L480 448L528 448C536.8 448 544 455.2 544 464C544 472.8 536.8 480 528 480L480 480L480 528C480 536.8 472.8 544 464 544C455.2 544 448 536.8 448 528L448 480L400 480C391.2 480 384 472.8 384 464C384 455.2 391.2 448 400 448L448 448L448 400C448 391.2 455.2 384 464 384C472.8 384 480 391.2 480 400z" />
            </svg>
            Add Task
          </Button>
        </div>
      </motion.header>

      <MenuProp isOpen={isMenuOpen} onClose={onCloseMenu} title="Menu" />
    </>
  );
};

export default Header;
