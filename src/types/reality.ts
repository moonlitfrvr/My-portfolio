export type RealityMode = 'cyber' | 'earth' | 'blueprint';

export interface RealityPalette {
  mode: RealityMode;
  code: string;
  label: string;
  badgeText: string;
  pageBg: string;
  headerBg: string;
  surfaceBg: string;
  surfaceMutedBg: string;
  gridClass: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  borderStrong: string;
  titleBarBg: string;
  titleBarText: string;
  accentHex: string;
  accentSecondaryHex: string;
  strokeHex: string;
  strokeMutedHex: string;
  surfaceHex: string;
  displayFontClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  hoverBgClass: string;
}

export const REALITY_ORDER: RealityMode[] = ['cyber', 'earth', 'blueprint'];

export const REALITY_THEMES: Record<RealityMode, RealityPalette> = {
  cyber: {
    mode: 'cyber',
    code: '01',
    label: 'CYBER',
    badgeText: 'CYBER REALITY',
    pageBg: 'bg-[#060908]',
    headerBg: 'bg-[#060908]/90',
    surfaceBg: 'bg-[#0B100D]',
    surfaceMutedBg: 'bg-[#090D0B]',
    gridClass: 'grid-cyber',
    textPrimary: 'text-[#DCE6DF]',
    textSecondary: 'text-[#9FB0A5]',
    textMuted: 'text-[#6A7D71]',
    border: 'border-[#4ADE80]/22',
    borderStrong: 'border-[#4ADE80]/60',
    titleBarBg: 'bg-[#4ADE80]',
    titleBarText: 'text-[#060908]',
    accentHex: '#4ADE80',
    accentSecondaryHex: '#67E8F9',
    strokeHex: '#D1DFD6',
    strokeMutedHex: '#52685B',
    surfaceHex: '#0B100D',
    displayFontClass: 'font-cyber font-semibold tracking-[0.02em]',
    accentTextClass: 'text-[#4ADE80]',
    accentBorderClass: 'border-[#4ADE80]',
    hoverBgClass: 'hover:bg-[#4ADE80]/[0.06]',
  },
  earth: {
    mode: 'earth',
    code: '02',
    label: 'EARTH',
    badgeText: 'LAB REALITY',
    pageBg: 'bg-[#E4E3DD]',
    headerBg: 'bg-[#E4E3DD]/90',
    surfaceBg: 'bg-[#ECEBE6]',
    surfaceMutedBg: 'bg-[#DDDCD5]',
    gridClass: 'grid-earth',
    textPrimary: 'text-[#161614]',
    textSecondary: 'text-[#42423D]',
    textMuted: 'text-[#6B6B64]',
    border: 'border-[#161614]/18',
    borderStrong: 'border-[#161614]/85',
    titleBarBg: 'bg-[#161614]',
    titleBarText: 'text-[#ECEBE6]',
    accentHex: '#C22727',
    accentSecondaryHex: '#161614',
    strokeHex: '#161614',
    strokeMutedHex: '#7A7A72',
    surfaceHex: '#ECEBE6',
    displayFontClass: 'font-display font-medium tracking-[-0.035em]',
    accentTextClass: 'text-[#C22727]',
    accentBorderClass: 'border-[#161614]',
    hoverBgClass: 'hover:bg-[#161614]/[0.045]',
  },
  blueprint: {
    mode: 'blueprint',
    code: '03',
    label: 'BLUEPRINT',
    badgeText: 'BLUEPRINT MODE',
    pageBg: 'bg-[#0C1736]',
    headerBg: 'bg-[#0C1736]/90',
    surfaceBg: 'bg-[#101F47]',
    surfaceMutedBg: 'bg-[#0A132D]',
    gridClass: 'grid-blueprint',
    textPrimary: 'text-[#DCE8FF]',
    textSecondary: 'text-[#9BB5EB]',
    textMuted: 'text-[#6D8AC9]',
    border: 'border-[#60A5FA]/25',
    borderStrong: 'border-[#93C5FD]/70',
    titleBarBg: 'bg-[#2B59C3]',
    titleBarText: 'text-[#EFF6FF]',
    accentHex: '#60A5FA',
    accentSecondaryHex: '#93C5FD',
    strokeHex: '#BFDBFE',
    strokeMutedHex: '#5E7BB8',
    surfaceHex: '#101F47',
    displayFontClass: 'font-blueprint font-normal tracking-[0.015em]',
    accentTextClass: 'text-[#60A5FA]',
    accentBorderClass: 'border-[#60A5FA]',
    hoverBgClass: 'hover:bg-[#60A5FA]/[0.08]',
  },
};
