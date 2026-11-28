import React from 'react'

import en from '../locale/en.json'
import zh from '../locale/zh.json'
import { WorkbenchIcon } from './icon'
import { AppShellPage } from './app-shell'

/** Client module namespace; matches package.json name. */
const NS = 'dsh-llm-wiki'

/** Slot key must match sidebar id so clicking the sidebar item activates the main panel. */
const PANEL_KEY = 'llm-wiki'

export const inject = ['slots', 'locale']

export function apply(ctx: any) {
  const { meta: _zh, ...zhDict } = zh as Record<string, unknown>
  const { meta: _en, ...enDict } = en as Record<string, unknown>

  ctx.effect(() => ctx.locale.register(NS, 'zh', zhDict as Record<string, string>))
  ctx.effect(() => ctx.locale.register(NS, 'en', enDict as Record<string, string>))

  const t = ctx.locale.bind(NS)

  const ask = (prompt: string): boolean => {
    const workspace = typeof ctx.get === 'function' ? ctx.get('uiWorkspace') : undefined
    if (!workspace || typeof workspace.startSession !== 'function') return false
    workspace.startSession(undefined, { prompt, whenDraftExists: 'append' })
    return true
  }

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      { name: 'main', key: PANEL_KEY, locale: NS, inject: () => ({ ask }) },
      AppShellPage as any,
    ),
  )

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_KEY,
        order: 20,
        label: () => t('panel.title'),
      },
      WorkbenchIcon as any,
    ),
  )
}
