import {
  BUTTON_BASE_STYLES,
  BUTTON_EFFECTS,
  BUTTON_HOVER_STYLES,
  BUTTON_RADIUS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from "./button.styles";

const Button = ({
  variant = "add",
  size = "md",
  radius = "md",
  effect = "none",
  disableHover = false,
  type = "button",
  className = "",
  children,
  disabled = false,
  ...props
}) => {
  const variantStyle = BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.add;
  const hoverStyle = disableHover
    ? ""
    : (BUTTON_HOVER_STYLES[variant] ?? BUTTON_HOVER_STYLES.add);
  const sizeStyle = BUTTON_SIZES[size] ?? BUTTON_SIZES.md;
  const radiusStyle = BUTTON_RADIUS[radius] ?? BUTTON_RADIUS.md;
  const effectStyle = BUTTON_EFFECTS[effect] ?? BUTTON_EFFECTS.none;

  const buttonClassName = [
    BUTTON_BASE_STYLES,
    sizeStyle,
    radiusStyle,
    variantStyle,
    hoverStyle,
    effectStyle,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      disabled={disabled}
      className={buttonClassName}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
