import { useEffect } from "react";

import Button from "../../button/button";

const MENU_ITEMS = [
  "Bear",
  "Name",
  "Bi",
  "Bor",
  "Bir",
  "Zoo",
  "How",
  "Are",
  "You",
];

const MenuProp = ({ isOpen, onClose, title = "Menu", children }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      onClose?.();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex"
      onClick={onClose}
    >
      <aside
        className="bg-white h-full w-80 sm:w-96 max-w-[85vw] p-6 shadow-2xl flex flex-col gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b border-[#f1f5f9] pb-3">
          <h2 className="m-0 text-[18px] font-bold text-[#0f172a]">{title}</h2>
          <button
            type="button"
            className="bg-transparent border-0 text-[18px] text-[#94a3b8] hover:text-[#475569] cursor-pointer p-0 leading-none"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-2">
          {children ??
            MENU_ITEMS.map((item) => (
              <Button key={item} variant="item_menu">
                {item}
              </Button>
            ))}
        </div>
      </aside>
    </div>
  );
};

export default MenuProp;
