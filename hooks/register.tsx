import type { EngineInterface, Register, ThemeColors, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { DUSK, GARDEN, STORM } from './scene'

// The look darkens as the context window fills:
//   bloom  under half full: the blush garden
//   dusk   half full: the same garden toward evening
//   storm  almost full (85%): dark pink, rain and beetles
// "Full" means the point where auto-compact runs when it is on, else the model's window.
// Text and accent pass WCAG AA on every surface of every stage; sage stays decorative.

type Stage = 'bloom' | 'dusk' | 'storm'
const HALF = 50
const ALMOST_FULL = 85

const ROLES = { danger: '#C0392B', success: '#5E8A5A', warning: '#A8661A', pro: '#7A4A8C' }

type Messages = { user: string; userText: string; reply: string; replyText: string }

const withMessages = (theme: ThemeColors, light: Messages | null, dark: Messages | null) => {
  const inputs = theme.inputs as Partial<Record<'light' | 'dark', Record<string, string>>>
  for (const [mode, m] of [['light', light], ['dark', dark]] as const) {
    if (m && inputs[mode]) {
      Object.assign(inputs[mode], {
        'bg-user-message': m.user,
        'text-user-message': m.userText,
        'bg-assistant-message': m.reply,
        'text-assistant-message': m.replyText,
      })
    }
  }
  return theme
}

const bloom = makeColors({
  label: 'Pink garden',
  roles: { accent: '#B83266', ...ROLES },
  light: {
    gray: { anchors: { 'surface-0': '#FBE3EA', 'surface-1': '#FFF5F7', 'surface-2': '#FFF5F7', 'text-primary': '#4A2535', 'text-secondary': '#6B3A50', 'text-muted': '#7E4D62' } },
    git: { added: '#4F7A4B' },
  },
  dark: {
    gray: { anchors: { 'surface-0': '#22141B', 'surface-1': '#2A1921', 'surface-2': '#321E28', 'surface-3': '#38222D', 'text-primary': '#FBE3EA', 'text-secondary': '#E5C3D0', 'text-muted': '#C49FB0' } },
    roles: { accent: '#E07AA0' },
    git: { added: '#9DB59A' },
  },
})

const dusk = makeColors({
  label: 'Pink garden at dusk',
  roles: { accent: '#A02A58', ...ROLES },
  light: {
    gray: { anchors: { 'surface-0': '#F5D3DF', 'surface-1': '#FBE8EE', 'surface-2': '#FBE8EE', 'text-primary': '#4A2535', 'text-secondary': '#653449', 'text-muted': '#74435A' } },
    git: { added: '#4A7346' },
  },
  dark: {
    gray: { anchors: { 'surface-0': '#190E14', 'surface-1': '#20121A', 'surface-2': '#281720', 'surface-3': '#2E1B25', 'text-primary': '#FBE3EA', 'text-secondary': '#E5C3D0', 'text-muted': '#C49FB0' } },
    roles: { accent: '#DA6E96' },
    git: { added: '#8FA88C' },
  },
})

const storm = makeColors({
  label: 'Pink garden in the rain',
  only: 'dark',
  roles: { accent: '#F49AB9', ...ROLES },
  dark: {
    gray: { anchors: { 'surface-0': '#3A1626', 'surface-1': '#43192C', 'surface-2': '#4C1D33', 'surface-3': '#522036', 'text-primary': '#FCE6EE', 'text-secondary': '#F0C9D8', 'text-muted': '#DDA9BF' } },
    git: { added: '#9DB59A' },
  },
})

const style = (glassy: boolean): ThemeSetArgs['style'] => ({
  Heading: { color: 'text-accent' },
  UserMessage: { backgroundColor: 'bg-user-message', color: 'text-user-message', radius: [18, 18, 4, 18], paddingX: 14, paddingY: 10 },
  AssistantMessage: { backgroundColor: 'bg-assistant-message', color: 'text-assistant-message', radius: glassy ? 14 : 12, padding: 14 },
  ToolUse: { color: 'text-secondary', backgroundColor: 'bg-assistant-message', radius: 10, paddingX: 8 },
})

const LOOKS: Record<Stage, { base: ThemeSetArgs; problems: string[]; toast?: string }> = {
  bloom: {
    base: {
      colors: withMessages(bloom.theme,
        { user: '#FBE3EA', userText: '#4A2535', reply: '#FFF5F7', replyText: '#4A2535' },
        { user: '#38222D', userText: '#FBE3EA', reply: '#2A1921', replyText: '#FBE3EA' }),
      backdrop: { scene: 'garden', glass: { blur: 12, opacity: 0.82 } },
    },
    problems: bloom.problems,
  },
  dusk: {
    base: {
      colors: withMessages(dusk.theme,
        { user: '#F5D3DF', userText: '#4A2535', reply: '#FBE8EE', replyText: '#4A2535' },
        { user: '#2E1B25', userText: '#FBE3EA', reply: '#20121A', replyText: '#FBE3EA' }),
      backdrop: { scene: 'dusk', glass: { blur: 12, opacity: 0.84 } },
    },
    problems: dusk.problems,
    toast: 'Context is half full: the garden dims.',
  },
  storm: {
    base: {
      colors: withMessages(storm.theme, null,
        { user: '#522036', userText: '#FCE6EE', reply: '#43192C', replyText: '#FCE6EE' }),
      backdrop: { scene: 'storm', glass: { blur: 14, opacity: 0.86 } },
      overrideColorScheme: 'dark',
    },
    problems: storm.problems,
    toast: 'Context is almost full: rain in the garden.',
  },
}

const SCENES: Record<string, string> = { garden: GARDEN, dusk: DUSK, storm: STORM }

let shown: Stage | undefined

const apply = async ($: EngineInterface, stage: Stage) => {
  if (stage === shown) {
    return
  }
  const look = LOOKS[stage]
  const unpainted = look.problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) {
    $.ui.log(`${stage}: ${unpainted}`)
  }
  let set
  try {
    set = await $.theme.set({ ...look.base, style: style(true) })
  } catch (error) {
    $.ui.log(String(error))
    set = await $.theme.set(look.base)
  }
  if (shown !== undefined && look.toast !== undefined && rank(stage) > rank(shown)) {
    $.ui.toast(look.toast)
  }
  shown = stage
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

const rank = (s: Stage) => (s === 'bloom' ? 0 : s === 'dusk' ? 1 : 2)

/** How full the window is, against the auto-compact point when that is on. */
const fill = async ($: EngineInterface): Promise<number | undefined> => {
  const { context } = await $.session.usage({ breakdown: 'summary' })
  if (context.tokens === undefined) {
    return undefined
  }
  const b = context.breakdown
  const limit = b?.isAutoCompactEnabled && b.autoCompactThreshold ? b.autoCompactThreshold : context.window
  return (100 * context.tokens) / limit
}

const check = async ($: EngineInterface) => {
  const percent = await fill($)
  if (percent === undefined) {
    // A fresh or just-compacted window has no reading yet: it starts empty.
    await apply($, 'bloom')
    return
  }
  await apply($, percent >= ALMOST_FULL ? 'storm' : percent >= HALF ? 'dusk' : 'bloom')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    shown = undefined
    await check($)
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (e.agentId === undefined) {
      await check($)
    }
    return result
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    const scene = String(e.props.scene ?? 'garden')
    const alt = scene === 'storm' ? 'Soft rain falling, with a few small beetles in the corners' : 'Small pink flowers and two butterflies in the corners'

    return <Svg source={SCENES[scene] ?? GARDEN} alt={alt} />
  })
}
