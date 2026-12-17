export const BUTTON_BASE_STYLES =
  "inline-flex items-center justify-center gap-1.5 font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

export const BUTTON_VARIANTS = {
  add: "bg-[#2563eb] text-white border-0",
  edit: "bg-[#eff6ff] text-[#2563eb] border-0",
  delete: "bg-[#eff6ff] text-[#ff0c30] border-0 text-xs px-2.5 py-1 rounded-md",
  search: "bg-[#eff6ff] text-[#000] border border-[#bfdbfe]",
  save: "bg-[#2563eb] text-white border-0",
  cancel: "bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]",
  menu: "bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1]",
  item_menu:
    "w-full flex gap-2 px-3 text-[#475569] border border-[#cbd5e1] rounded-md duration-200",
  reset:
    "flex gap-1 px-1 text-[#475569] border border-[#cbd5e1] rounded-md duration-200",
};

export const BUTTON_HOVER_STYLES = {
  add: "hover:bg-[#1d4ed8]",
  edit: "hover:bg-[#dbeafe]",
  delete: "hover:bg-[#fee2e2] hover:underline",
  search: "hover:bg-[#dbeafe]",
  save: "hover:bg-[#1d4ed8]",
  cancel: "hover:bg-[#e2e8f0]",
  menu: "hover:bg-[#e2e8f0]",
  item_menu: "hover:bg-[#e2e8f0] hover:font-bold",
  reset: "hover:bg-[#e2e8f0] hover:font-bold",
};

export const BUTTON_SIZES = {
  xs: "h-7 px-2.5 py-1 text-xs",
  sm: "h-8 px-3 py-1.5 text-xs",
  md: "px-3.5 py-2 text-sm",
  lg: "h-11 px-5 py-2.5 text-base",
  icon: "w-9 h-9 p-0",
};

export const BUTTON_RADIUS = {
  none: "rounded-none",
  sm: "rounded-md",
  md: "rounded-lg",
  lg: "rounded-xl",
  full: "rounded-full",
};

export const BUTTON_EFFECTS = {
  none: "",
  shadow: "shadow-sm hover:shadow-md",
  scale: "active:scale-95 transition-transform",
  lift: "hover:-translate-y-0.5 transition-transform",
};
