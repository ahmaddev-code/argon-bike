export type BikeSilhouette = 'tri' | 'aero' | 'climb' | 'endurance';

export interface BikeColorway {
  name: string;
  primary: string;
  accent: string;
  secondary: string;
  filter: string;
}

export interface BikeModel {
  id: string;
  name: string;
  series: string;
  badge: string;
  category: 'TRI' | 'AERO' | 'ROAD';
  silhouette: BikeSilhouette;
  image: string;
  isDarkPhoto?: boolean;
  price: number;
  tagline: string;
  description: string;
  defaultColor: BikeColorway;
  colorways: BikeColorway[];
  specs: {
    label: string;
    value: string;
  }[];
}

export const BIKE_MODELS: BikeModel[] = [
  {
    id: 'e-119-tri',
    name: 'E-119 TRI+ DISC',
    series: 'AERO CARBON SERIES',
    badge: 'TRI',
    category: 'TRI',
    silhouette: 'tri',
    image: '/bikes/e119-dark.jpg',
    isDarkPhoto: true,
    price: 5800,
    tagline: 'Engineered in the wind tunnel to shatter personal records.',
    description:
      'Full monocoque aero carbon chassis with integrated cockpit, deep 80mm wheelset, and UCI-tested wind-slicing tube profiles built for pure velocity.',
    defaultColor: {
      name: 'Racing Vermilion',
      primary: '#1E1F23',
      accent: '#E84C2B',
      secondary: '#D4B895',
      filter: 'none',
    },
    colorways: [
      { name: 'Racing Vermilion', primary: '#1E1F23', accent: '#E84C2B', secondary: '#D4B895', filter: 'none' },
      { name: 'Stealth Carbon', primary: '#18191C', accent: '#6B7280', secondary: '#E5E7EB', filter: 'grayscale(1) contrast(1.08)' },
      { name: 'Champagne Gold', primary: '#22201E', accent: '#D4B895', secondary: '#E84C2B', filter: 'hue-rotate(28deg) saturate(0.85) brightness(1.06)' },
    ],
    specs: [
      { label: 'Frame Weight', value: '890g Aero Carbon' },
      { label: 'Groupset', value: 'Shimano Dura-Ace Di2 12s' },
      { label: 'Wheelset', value: '80mm Carbon Aero Disc' },
      { label: 'Wind Tunnel', value: '-18.4W @ 45 km/h' },
      { label: 'Tire Clearance', value: 'Up to 30mm Tubeless' },
      { label: 'Frame Sizes', value: 'XS · S · M · L · XL' },
    ],
  },
  {
    id: 'nitrogen-disc',
    name: 'NITROGEN AERO PRO',
    series: 'SPRINT & CRITERIUM',
    badge: 'AERO',
    category: 'AERO',
    silhouette: 'aero',
    image: '/bikes/nitrogen-light.jpg',
    price: 4450,
    tagline: 'Aggressive aero geometry for breakaways and flat-out sprints.',
    description:
      'Truncated Kamm-tail aero tubes paired with a hidden-cable monocoque bar-stem deliver effortless speed in crosswinds and bunch sprints.',
    defaultColor: {
      name: 'Titanium Vermilion',
      primary: '#71767F',
      accent: '#E84C2B',
      secondary: '#18181B',
      filter: 'none',
    },
    colorways: [
      { name: 'Titanium Vermilion', primary: '#71767F', accent: '#E84C2B', secondary: '#18181B', filter: 'none' },
      { name: 'Stealth Graphite', primary: '#27272A', accent: '#71717A', secondary: '#E4E4E7', filter: 'grayscale(1) contrast(1.06)' },
      { name: 'Amber Carbon', primary: '#52525B', accent: '#F59E0B', secondary: '#18181B', filter: 'hue-rotate(24deg) saturate(1.1)' },
    ],
    specs: [
      { label: 'Frame Weight', value: '860g Aero Carbon' },
      { label: 'Groupset', value: 'SRAM Force AXS Wireless' },
      { label: 'Wheelset', value: '60mm Deep Carbon' },
      { label: 'Wind Tunnel', value: '-14.2W @ 45 km/h' },
      { label: 'Tire Clearance', value: 'Up to 30mm Tubeless' },
      { label: 'Frame Sizes', value: 'XS · S · M · L · XL' },
    ],
  },
  {
    id: 'krypton-pro',
    name: 'KRYPTON PRO ENDURANCE',
    series: 'ALL-ROAD PERFORMANCE',
    badge: 'ENDURANCE',
    category: 'ROAD',
    silhouette: 'endurance',
    image: '/bikes/krypton-light.jpg',
    price: 3600,
    tagline: 'Long-distance speed engineered for cobblestones and backroads.',
    description:
      'Tuned vertical compliance absorbs harsh road vibration without sacrificing Argon 18 race DNA — built for 200km epics.',
    defaultColor: {
      name: 'Crimson Carbon',
      primary: '#7F1D1D',
      accent: '#DC2626',
      secondary: '#18181B',
      filter: 'none',
    },
    colorways: [
      { name: 'Crimson Carbon', primary: '#7F1D1D', accent: '#DC2626', secondary: '#18181B', filter: 'none' },
      { name: 'Obsidian Matte', primary: '#202226', accent: '#71717A', secondary: '#9CA3AF', filter: 'grayscale(1) contrast(1.08)' },
      { name: 'Emerald Carbon', primary: '#14532D', accent: '#10B981', secondary: '#18181B', filter: 'hue-rotate(140deg) saturate(0.85)' },
    ],
    specs: [
      { label: 'Frame Weight', value: '870g Endurance Carbon' },
      { label: 'Groupset', value: 'Shimano 105 Di2 12s' },
      { label: 'Wheelset', value: '38mm All-Road Carbon' },
      { label: 'Compliance', value: '+24% Vibration Damping' },
      { label: 'Tire Clearance', value: 'Up to 35mm All-Road' },
      { label: 'Frame Sizes', value: 'XS · S · M · L · XL' },
    ],
  },
  {
    id: 'gallium-pro',
    name: 'GALLIUM PRO DISC',
    series: 'WORLDTOUR CLIMBING',
    badge: 'PRO',
    category: 'ROAD',
    silhouette: 'climb',
    image: '/bikes/nitrogen-light.jpg',
    price: 3200,
    tagline: 'Featherweight stiffness built for high-mountain attacks.',
    description:
      'Ultra-light 790g high-modulus carbon layup delivers explosive out-of-the-saddle acceleration and razor-sharp descending precision.',
    defaultColor: {
      name: 'Obsidian Stealth',
      primary: '#242529',
      accent: '#52525B',
      secondary: '#A1A1AA',
      filter: 'grayscale(1) contrast(1.1) brightness(0.96)',
    },
    colorways: [
      { name: 'Obsidian Stealth', primary: '#242529', accent: '#52525B', secondary: '#A1A1AA', filter: 'grayscale(1) contrast(1.1) brightness(0.96)' },
      { name: 'Titanium Silver', primary: '#71767F', accent: '#E84C2B', secondary: '#18181B', filter: 'none' },
      { name: 'Cobalt Carbon', primary: '#1E3A8A', accent: '#3B82F6', secondary: '#18181B', filter: 'hue-rotate(210deg) saturate(1.15)' },
    ],
    specs: [
      { label: 'Frame Weight', value: '790g High-Mod Carbon' },
      { label: 'Groupset', value: 'Shimano Ultegra Di2 12s' },
      { label: 'Wheelset', value: '45mm Carbon Climbing' },
      { label: 'Stiffness Ratio', value: '142 N/mm BB Shell' },
      { label: 'Tire Clearance', value: 'Up to 32mm Tubeless' },
      { label: 'Frame Sizes', value: 'XXS · XS · S · M · L · XL' },
    ],
  },
];

export const AERO_HOTSPOTS = [
  {
    id: 'cockpit',
    x: 68,
    y: 25,
    title: 'INTEGRATED AERO COCKPIT',
    metric: '-4.8W SAVED',
    detail: 'Zero exposed cables. One-piece sculpted carbon bar-stem routes hydraulic lines cleanly through the headtube.',
  },
  {
    id: 'frame',
    x: 43,
    y: 44,
    title: 'MONOCOQUE CARBON LAYUP',
    metric: '790G CHASSIS',
    detail: 'Aerospace-grade unidirectional carbon fiber tuned for torsional sprint stiffness and featherweight climbing.',
  },
  {
    id: 'drivetrain',
    x: 45,
    y: 70,
    title: '12-SPEED ELECTRONIC DI2',
    metric: '0.04S SHIFT',
    detail: 'Crisp wireless electronic shifting paired with a hollow-forged aerodynamic 54/40T Dura-Ace crankset.',
  },
  {
    id: 'wheels',
    x: 71,
    y: 66,
    title: '80MM DEEP CARBON RIMS',
    metric: 'WIND-TUNNEL PROVEN',
    detail: 'Toroidal rim profiles stabilize crosswind handling while slicing through air at 50+ km/h.',
  },
];
