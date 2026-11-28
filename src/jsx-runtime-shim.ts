import React from 'react'

export const Fragment = React.Fragment

type JsxProps = ({ children?: React.ReactNode } & Record<string, unknown>) | null

export function jsx(type: React.ElementType, props: JsxProps, key?: React.Key) {
  const { children, ...rest } = props ?? {}
  const nextProps = key === undefined ? rest : { ...rest, key }
  return children === undefined
    ? React.createElement(type, nextProps)
    : React.createElement(type, nextProps, children)
}

export function jsxs(type: React.ElementType, props: JsxProps, key?: React.Key) {
  const { children, ...rest } = props ?? {}
  const nextProps = key === undefined ? rest : { ...rest, key }
  if (Array.isArray(children)) {
    return React.createElement(type, nextProps, ...children)
  }
  return children === undefined
    ? React.createElement(type, nextProps)
    : React.createElement(type, nextProps, children)
}

export const jsxDEV = jsx
