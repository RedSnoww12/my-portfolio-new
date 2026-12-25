/**
 * What the ring road goes past. Positions are in units of the ring drawing, or in shares of a lap
 * for what stands right beside the road, and match the map of Paris.
 */

/** Outlines seen in the distance, drawn 100 units high with their feet at 0. Heights are in the units of the ring drawing too, and taller than life. */
export const landmarks: { name: string; x: number; y: number; height: number; path: string }[] = [
  {
    name: "Tour Eiffel",
    x: 259,
    y: 403,
    height: 59,
    path: "M-20 0H-11.5C-11 -7 -6 -12 0 -12S11 -7 11.5 0H20C16 -11 12 -17 10 -19H11V-21.5H9.2C7.6 -28 6 -33 5 -37H6V-39.5H4.4C3 -55 1.8 -72 1.4 -88H2.2V-90.5H1L.4 -100H-.4L-1 -90.5H-2.2V-88H-1.4C-1.8 -72 -3 -55 -4.4 -39.5H-6V-37H-5C-6 -33 -7.6 -28 -9.2 -21.5H-11V-19H-10C-12 -17 -16 -11 -20 0ZM-4.6 -21.5L0 -35L4.6 -21.5Z",
  },
  {
    name: "Sacré-Cœur",
    x: 557,
    y: 135,
    height: 37,
    path: "M-120 0C-80 -4 -64 -34 -30 -36H-26V-52H-21C-21 -60 -19 -64 -16 -68C-13 -64 -11 -60 -11 -52H-8V-62C-9 -76 -4 -88 0 -94V-100V-94C4 -88 9 -76 8 -62V-52H11C11 -60 13 -64 16 -68C19 -64 21 -60 21 -52H26V-36H30C64 -34 80 -4 120 0Z",
  },
  {
    name: "Tour Montparnasse",
    x: 428,
    y: 557,
    height: 40,
    path: "M-15 0C-16 -30 -16 -70 -15 -97H-11V-100H11V-97H15C16 -70 16 -30 15 0Z",
  },
  {
    name: "Arc de Triomphe",
    x: 263,
    y: 258,
    height: 22,
    path: "M-45 0V-88H-49V-94H-43V-100H43V-94H49V-88H45V0H18V-46C18 -66 -18 -66 -18 -46V0Z",
  },
  {
    name: "La Défense",
    x: -70,
    y: 92,
    height: 50,
    path: "M-120 0V-38H-98V-62H-78V-24H-62V-50H-22V0H-30V-40H-54V0H-14V-74H4V-80H10V0H18V-88L40 -100V0H48V-66H66V0H72V-46H92V-30H112V0Z",
  },
  {
    name: "Stade de France",
    x: 662,
    y: -222,
    height: 22,
    path: "M-150 0L-138 -52H-172C-150 -86 -80 -100 0 -100S150 -86 172 -52H138L150 0H128L114 -52H70L76 0H58L52 -52H-52L-58 0H-76L-70 -52H-114L-128 0Z",
  },
];

/** Stretches of road along the two woods, which are both outside the ring. */
export const woods: { name: string; from: number; to: number }[] = [
  { name: "Bois de Vincennes", from: 0.262, to: 0.328 },
  { name: "Bois de Boulogne", from: 0.684, to: 0.79 },
];

/** Where the ring road crosses the Seine. */
export const bridges = [0.348, 0.637];
