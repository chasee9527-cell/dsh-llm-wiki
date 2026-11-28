import React from 'react'

/** 侧边栏图标的 props 由 `sidebar.panellist` 的 owner 提供。 */
export interface SidebarIconProps {
  /** 期望的正方形边长（像素）。 */
  size: number
  /** 该面板当前是否被选中。 */
  active?: boolean
}

/**
 * 原创图形：三个节点用连线组成的「图谱」标记。
 * 用 currentColor，跟随侧边栏自身的选中/未选中配色。
 */
export function WorkbenchIcon({ size }: SidebarIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
    >
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="18" r="2.2" />
      <circle cx="19" cy="18" r="2.2" />
      <path d="M10.6 6.9 6.4 16m11.2-9.1L13.4 16M7.2 18h9.6" />
    </svg>
  )
}
