/** Self-contained Tailwind v3 config for the Claude Design bundle (chess-site).
 *  Mirrors theme.extend from the app's tailwind.config.ts (primary, board,
 *  shadow-glow, Space Grotesk font).
 *
 *  Claude Design renders finished designs from the STATIC bundle CSS — there is
 *  no Tailwind compile step at design time. Beyond the classes the carded
 *  components use (picked up by `content`), we safelist the DS's brand-token
 *  vocabulary plus the common layout/typography utilities the design agent
 *  reaches for, so designs built with this DS render on-brand. Patterns are
 *  BOUNDED (explicit value lists) to keep the CSS small.
 */
const space =
  '(0|0\\.5|1|1\\.5|2|2\\.5|3|3\\.5|4|5|6|7|8|10|12|14|16|20|24|32)';
module.exports = {
  darkMode: 'class',
  content: [
    './components/EvalBar.tsx',
    './components/GameHeader.tsx',
    './components/MoveList.tsx',
    './components/TimerBar.tsx',
    './.design-sync/previews/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Space Grotesk'", 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          dark: '#312E81',
        },
        board: {
          light: '#F0D9B5',
          dark: '#B58863',
        },
      },
      boxShadow: {
        glow: '0 10px 50px rgba(79,70,229,0.25)',
      },
    },
  },
  safelist: [
    // Brand + board tokens (the distinctive DS vocabulary).
    {
      pattern: /^(bg|text|border|ring|from|to|via)-primary(-dark)?$/,
      variants: ['hover', 'focus', 'active', 'disabled'],
    },
    { pattern: /^(bg|text|border)-board-(light|dark)$/ },
    { pattern: /^shadow-glow$/, variants: ['hover'] },
    // Dark-theme color ramp the components live on.
    {
      pattern:
        /^(bg|text|border|ring|from|to|via)-(slate|gray|emerald|amber|sky|red|green|blue|indigo|white|black)(-(50|100|200|300|400|500|600|700|800|900|950))?$/,
      variants: ['hover', 'focus'],
    },
    // Opacity-suffixed surfaces used heavily (white/5, primary/20, etc.).
    {
      pattern:
        /^(bg|text|border|ring)-(white|black|primary|slate-900|emerald-400|emerald-500)\/(5|10|15|20|25|30|40|50|60|70|80|90)$/,
    },
    // Spacing (padding / margin / gap / space-between).
    {
      pattern: new RegExp(
        `^-?(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-${space}$`
      ),
    },
    // Sizing.
    {
      pattern:
        /^(w|h|min-w|min-h|max-w|max-h)-(0|1|2|3|4|5|6|8|10|12|16|20|24|32|40|48|56|64|72|80|96|px|full|screen|fit|auto|xs|sm|md|lg|xl|2xl|3xl|4xl|6xl)$/,
    },
    // Layout / flex / grid.
    {
      pattern:
        /^(flex|grid|hidden|block|inline-flex|inline-block|relative|absolute|fixed|sticky)$/,
    },
    {
      pattern:
        /^(flex-(row|col|wrap|nowrap|1|auto|none|initial)|items-(start|center|end|stretch|baseline)|justify-(start|center|end|between|around|evenly)|self-(start|center|end|stretch)|grid-cols-(1|2|3|4|5|6|12)|col-span-(1|2|3|4|5|6|full))$/,
    },
    // Typography.
    {
      pattern:
        /^(text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)|font-(normal|medium|semibold|bold|black)|text-(left|center|right)|leading-(none|tight|snug|normal|relaxed)|tracking-(tighter|tight|normal|wide|wider|widest)|truncate|uppercase|lowercase|capitalize|whitespace-nowrap|tabular-nums)$/,
    },
    // Borders / radius / shadow / opacity / overflow / transition / backdrop.
    {
      pattern:
        /^(rounded(-(sm|md|lg|xl|2xl|3xl|full))?|border(-(0|2|4|8))?|border-(t|r|b|l)|shadow(-(sm|md|lg|xl|2xl|inner|none))?|opacity-(0|25|50|75|100)|overflow-(hidden|auto|scroll|y-auto)|transition(-(colors|all|opacity|transform))?|duration-(150|200|300)|backdrop-blur(-(sm|md))?)$/,
    },
  ],
  plugins: [],
};
