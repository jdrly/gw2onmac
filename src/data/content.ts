// The page copy, from docs/gw2onmac.pen. Where the mobile frame shortens a line, `short` holds
// the mobile wording (shown below the md breakpoint, see .only-wide / .only-narrow in global.css).
// Versions, dates, downloads and release notes come from GitHub (src/content.config.ts).
import { links } from './site';

export type IconName =
  | 'zap'
  | 'flame'
  | 'sparkles'
  | 'type'
  | 'gamepad-2'
  | 'file-text'
  | 'store'
  | 'download'
  | 'shield-check'
  | 'lock'
  | 'triangle-alert';

/** Text with an optional shorter mobile version */
export interface Copy {
  text: string;
  short?: string;
}

/** The second download: the newest 0.1.x, for the macOS versions 0.2 doesn't run on (min: what 0.1.x needs) */
export const olderMac = { line: '0.1.', macos: '26.0 to 26.4', min: '26.0' };

export const hero = {
  kicker: { text: 'A free, open-source app for Apple Silicon Macs', short: 'Free and open source, for Apple Silicon' },
  headline: 'Guild Wars 2, at home on your Mac.',
  lede: {
    text: "Install and play Guild Wars 2 through Steam or ArenaNet's installer, with Metal graphics and no Rosetta. Your account, your install, no tinkering.",
    short:
      "Install and play Guild Wars 2 through Steam or ArenaNet's installer, with Metal graphics and no Rosetta.",
  },
};

export const features: { icon: IconName; title: string; text: Copy }[] = [
  {
    icon: 'zap',
    title: 'Direct3D 11 on Metal',
    text: {
      text: 'My custom build of DXMT translates Direct3D 11 to Metal 4, tuned for Guild Wars 2.',
      short: 'My custom DXMT build translates Direct3D 11 to Metal 4 for Guild Wars 2.',
    },
  },
  {
    icon: 'flame',
    title: 'Tuned for busy crowds',
    text: {
      text: "Custom Wine and FEX builds run without Rosetta and cut CPU overhead in Lion's Arch and meta events.",
      short: 'Custom Wine and FEX builds cut CPU overhead in busy maps, with no Rosetta.',
    },
  },
  {
    icon: 'sparkles',
    title: 'Fewer shader stutters',
    text: {
      text: 'Preloads shaders from your past sessions in the background so maps hitch less.',
      short: 'Preloads shaders from past sessions in the background.',
    },
  },
  {
    icon: 'type',
    title: 'Sharp text at 4K',
    text: {
      text: "Optional larger UI and launcher scaling, using the game's own sharp fonts for 4K displays.",
      short: "Optional larger UI and launcher scaling using the game's own fonts.",
    },
  },
  {
    icon: 'gamepad-2',
    title: 'Game Mode and Retina',
    text: {
      text: "Activates macOS Game Mode in fullscreen and renders at your display's full Retina resolution.",
      short: 'Activates macOS Game Mode in fullscreen at full Retina resolution.',
    },
  },
  {
    icon: 'file-text',
    title: 'Updates and logs',
    text: {
      text: 'Automatic updates keep the app current, and Collect Logs bundles bug reports in one click.',
      short: 'Automatic updates, plus one-click bug reports with Collect Logs.',
    },
  },
];

export interface Step {
  title: string;
  text: string;
  /** Mobile: one line instead of title + text */
  short: string;
}

export const routes: { id: string; icon: IconName; title: string; sub: string; steps: Step[] }[] = [
  {
    id: 'steam',
    icon: 'store',
    title: 'Steam',
    sub: 'For Guild Wars 2 bought on Steam.',
    steps: [
      {
        title: 'Download the .dmg',
        text: 'Drag GW2 on Mac to Applications and open it.',
        short: 'Download the .dmg, drag to Applications',
      },
      {
        title: 'Choose Steam and click Install',
        text: 'Sets up the engine and downloads Steam directly from Valve.',
        short: 'Choose Steam and click Install',
      },
      {
        title: 'Sign in and install the game',
        text: 'Steam opens to the Guild Wars 2 page. Sign in and install it; your login stays in Steam.',
        short: 'Sign in to Steam and install the game',
      },
      {
        title: 'Click Play',
        text: 'Launches Guild Wars 2 through Steam. After your first sign-in, Steam runs in the background.',
        short: 'Click Play',
      },
    ],
  },
  {
    id: 'arenanet',
    icon: 'download',
    title: 'ArenaNet installer',
    sub: 'For an account bought directly from ArenaNet.',
    steps: [
      {
        title: 'Download the .dmg',
        text: 'Drag GW2 on Mac to Applications and open it.',
        short: 'Download the .dmg, drag to Applications',
      },
      {
        title: 'Get the official installer',
        text: 'Download Gw2Setup-64.exe from ArenaNet using the link in the app.',
        short: 'Download Gw2Setup-64.exe from ArenaNet',
      },
      {
        title: 'Drop it in and click Install',
        text: "Verifies ArenaNet's signature, sets up the engine, and runs the installer.",
        short: 'Drop it in and click Install',
      },
      {
        title: 'Click Play',
        text: "Opens ArenaNet's launcher so you can sign in and play, just like on Windows.",
        short: 'Click Play and sign in',
      },
    ],
  },
];

export const requirements: { label: string; value: Copy }[] = [
  { label: 'Chip', value: { text: 'Apple Silicon (M1 or later)', short: 'Apple Silicon' } },
  { label: 'macOS', value: { text: '26.5 or later' } },
  { label: 'Rosetta', value: { text: 'Not needed' } },
  { label: 'Disk', value: { text: 'About 75 GB free for the game', short: 'About 75 GB free' } },
  { label: 'Account', value: { text: 'Steam or ArenaNet' } },
];

export const requirementsNote = 'Game files download directly from Valve or ArenaNet. GW2 on Mac never hosts them.';

/** Under the requirements, on every width: the table is 0.2's */
export const requirementsOlder =
  'Requirements above are for 0.2. On macOS 26.0 to 26.4, use the 0.1 download at the top (requires Rosetta).';

export const safety: { icon: IconName; tone: 'accent' | 'gold'; title: string; text: Copy }[] = [
  {
    icon: 'shield-check',
    tone: 'accent',
    title: 'Not a game mod',
    text: {
      text: 'Runs the official Windows game through a compatibility layer like CrossOver or Proton. Nothing touches gameplay or network traffic.',
      short: 'Runs the official Windows game through a compatibility layer.',
    },
  },
  {
    icon: 'lock',
    tone: 'accent',
    title: 'Your account stays yours',
    text: {
      text: 'You sign in directly to Steam or ArenaNet. GW2 on Mac never sees your password, and Collect Logs strips account data.',
      short: 'You sign in directly; Collect Logs strips account data.',
    },
  },
  {
    icon: 'triangle-alert',
    tone: 'gold',
    title: 'Optional addons, off by default',
    text: {
      text: 'Larger interface, arcdps, and ReShade stay off by default. Each asks you to confirm before turning on.',
      short: 'Larger interface, arcdps, and ReShade stay off until you confirm.',
    },
  },
];

// Answers are trusted HTML (rendered with set:html): paragraphs and links only.
export const faq: { q: Copy; a: string[] }[] = [
  {
    q: { text: 'Does ArenaNet support this?' },
    a: [
      `No. GW2 on Mac is an unofficial fan project, not made or endorsed by ArenaNet or NCSOFT. Please don't contact ArenaNet support about it. Ask on <a href="${links.discord}">Discord</a> or open a <a href="${links.issues}">GitHub issue</a> instead.`,
    ],
  },
  {
    q: { text: 'Which Macs and macOS versions are supported?', short: 'Which Macs and macOS versions?' },
    a: [
      "GW2 on Mac 0.2 requires an Apple Silicon Mac (M1 or later) on macOS 26.5 or later. Intel Macs aren't supported.",
      "0.2 doesn't require Rosetta. Wine and DXMT run natively on Apple Silicon, while FEX translates the x86 code for Guild Wars 2 and Steam.",
      "On macOS 26.0 to 26.4, use the 0.1 download at the top of the page. It runs through Rosetta and keeps working there, though it won't update to 0.2.",
    ],
  },
  {
    q: { text: 'How well does it run?' },
    a: [
      "It depends on your Mac and the map. In crowded areas like Lion's Arch or large meta events, performance is usually limited by the game's main CPU thread (translated by FEX), so a faster GPU helps less there than in quieter zones.",
      "I don't publish FPS numbers because they vary too much across Macs, settings, and maps.",
    ],
  },
  {
    q: { text: 'Can I use arcdps, ReShade, or other addons?', short: 'Can I use arcdps or other addons?' },
    a: [
      'Yes. Open Settings › Interface to turn on arcdps or ReShade (both are off by default). Each asks for confirmation, then downloads from its official site. You can use both together, with ReShade chaining into arcdps.',
      'ReShade presets, shaders, and screenshots are stored outside the game folder in <code>~/Library/Application Support/GW2 on Mac arm64/ReShade</code>. Drag a preset or zip onto Settings, or click Add preset or shaders… to import it.',
      "Other addons that install as <code>d3d11.dll</code> next to the game load first and pass graphics calls through to DXMT. I haven't tested Nexus, and Blish HUD isn't supported yet.",
    ],
  },
  {
    q: { text: 'Can I reuse an existing install from CrossOver or Whisky?', short: 'Can I reuse an existing install?' },
    a: [
      'Yes. Pick Game files I already have in the app to copy an existing install from CrossOver, Whisky, Kegworks, Porting Kit, Heroic, or another wrapper instead of downloading 75 GB again. You can also pick any folder with Choose folder…, and your original files stay untouched.',
    ],
  },
  {
    q: { text: 'How does updating from GW2 on Mac 0.1 work?', short: 'How does updating from 0.1 work?' },
    a: [
      "On macOS 26.5 or later, 0.1 offers 0.2 as an automatic update. On first launch, 0.2 sets up the new engine and moves your game, settings, arcdps, and ReShade over automatically. Because it renames the folder on the same disk, it needs no extra space and doesn't redownload the game. If your 0.1 install is on another disk, the app stops before changing anything and explains why.",
      "If you kept the game in a separate Steam library outside 0.1's folder, use Game files I already have and Choose folder… to bring it over.",
      'To go back to 0.1 later, choose Rollback to 0.1.4 in Settings › Troubleshooting. It moves your game back and gives you <a href="https://github.com/jdrly/gw2-on-mac/releases/download/v0.1.4/GW2-on-Mac-0.1.4.dmg">the 0.1.4 download</a> to drag over GW2 on Mac in Applications. Your old 0.1 folders stay intact until you delete them yourself.',
    ],
  },
  {
    q: { text: 'What happens to my game when I uninstall?', short: 'What happens when I uninstall?' },
    a: [
      "Uninstalling removes the engine, caches, and local game files, so you'll need to download Guild Wars 2 again if you reinstall later. Your account, characters, and progress live on ArenaNet's servers and aren't affected.",
      "If you updated from 0.1, Uninstall won't delete the moved game while it's your only copy. Use Rollback to 0.1.4 in Settings › Troubleshooting first.",
    ],
  },
];
