import type {
  ButtonHTMLAttributes,
  ComponentType,
  ReactNode,
  Ref,
} from "react";
import { cx, sortCx } from "../../../utils/cx";
import { directionalIconClass } from "../../../utils/directional-icon";

/**
 * BoardUI ButtonGroup（针对本工作台统一为「浅槽托底 + 纯白高对比浮起选中态」）：
 * - 容器为柔和凹槽，视觉语言与顶栏 Tab 胶囊 100% 一致；
 * - 选中态具备高对比纯白浮卡 + 微投影 + 暖珊瑚图标点亮 + 半粗体字重，一眼分辨当前项；
 * - 无浏览器原生边框干扰，深浅色自动适配。
 */

type ButtonGroupSize = "medium" | "small";

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const styles = sortCx({
  group: [
    "atlas-bui-group",
    "inline-flex items-center gap-0.5 isolate",
    "rounded-[10px] p-[3px]",
  ].join(" "),

  item: [
    "atlas-bui-group__item",
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap",
    "rounded-[7px] font-sans select-none cursor-pointer",
    "outline-none focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-border-focus-ring",
    "disabled:cursor-not-allowed disabled:opacity-45",
  ].join(" "),

  size: {
    medium: "h-[28px] px-3 text-[12px]",
    small: "h-[25px] px-2.5 text-[11.5px]",
  },

  iconOnlySize: {
    medium: "w-[28px] px-0",
    small: "w-[25px] px-0",
  },

  icon: {
    medium: "size-3.5 shrink-0",
    small: "size-3.5 shrink-0",
  },

  selected: "is-selected",
});

/* ------------------------------------------------------------------- group */

export interface ButtonGroupProps {
  size?: ButtonGroupSize;
  /** ButtonGroupItem children. */
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  ref?: Ref<HTMLDivElement>;
}

export function ButtonGroup({ size = "medium", children, className, ref, ...props }: ButtonGroupProps) {
  return (
    <div ref={ref} role="group" data-size={size} className={cx(styles.group, className)} {...props}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------- item */

export interface ButtonGroupItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  size?: ButtonGroupSize;
  /** Highlights the item as the active option; sets aria-pressed. */
  selected?: boolean;
  iconOnly?: boolean;
  leadingIcon?: IconComponent;
  trailingIcon?: IconComponent;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export function ButtonGroupItem({
  size = "medium",
  selected = false,
  iconOnly = false,
  leadingIcon: Leading,
  trailingIcon: Trailing,
  children,
  className,
  type = "button",
  ref,
  ...props
}: ButtonGroupItemProps) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cx(
        styles.item,
        styles.size[size],
        iconOnly && styles.iconOnlySize[size],
        selected && styles.selected,
        className,
      )}
      {...props}
    >
      {Leading ? <Leading className={cx(styles.icon[size], directionalIconClass(Leading))} aria-hidden /> : null}
      {!iconOnly && children !== undefined && children !== null && <span>{children}</span>}
      {!iconOnly && Trailing ? <Trailing className={cx(styles.icon[size], directionalIconClass(Trailing))} aria-hidden /> : null}
    </button>
  );
}
