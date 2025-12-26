// Layout helper for 118 elements
export const periodicTableLayout = [
  // Period 1
  { number: 1, group: 1, period: 1 }, { number: 2, group: 18, period: 1 },
  // Period 2
  { number: 3, group: 1, period: 2 }, { number: 4, group: 2, period: 2 },
  ...Array.from({ length: 6 }, (_, i) => ({ number: 5 + i, group: 13 + i, period: 2 })),
  // Period 3
  { number: 11, group: 1, period: 3 }, { number: 12, group: 2, period: 3 },
  ...Array.from({ length: 6 }, (_, i) => ({ number: 13 + i, group: 13 + i, period: 3 })),
  // Period 4
  ...Array.from({ length: 18 }, (_, i) => ({ number: 19 + i, group: 1 + i, period: 4 })),
  // Period 5
  ...Array.from({ length: 18 }, (_, i) => ({ number: 37 + i, group: 1 + i, period: 5 })),
  // Period 6 (Excluding Lanthanides 57-71 which go to row 8)
  { number: 55, group: 1, period: 6 }, { number: 56, group: 2, period: 6 },
  ...Array.from({ length: 15 }, (_, i) => ({ number: 72 + i, group: 4 + i, period: 6 })), // 72-86
  // Period 7 (Excluding Actinides 89-103 which go to row 9)
  { number: 87, group: 1, period: 7 }, { number: 88, group: 2, period: 7 },
  ...Array.from({ length: 15 }, (_, i) => ({ number: 104 + i, group: 4 + i, period: 7 })), // 104-118
  // Lanthanides (Row 8)
  ...Array.from({ length: 15 }, (_, i) => ({ number: 57 + i, group: 4 + i - 1, period: 9 })), // Offset group for display
  // Actinides (Row 9)
  ...Array.from({ length: 15 }, (_, i) => ({ number: 89 + i, group: 4 + i - 1, period: 10 })),
];

// Re-export existing data
export interface ElementData {
  number: number;
  symbol: string;
  name: string;
  atomic_mass: number;
  category: string;
  group: number;
  period: number;
  electron_configuration: string;
  electronegativity: number | null;
  ionization_energy: number | null;
  atomic_radius: number | null; // in pm
  summary: string;
}

export const periodicTableData: ElementData[] = [
  { number: 1, symbol: "H", name: "Hydrogen", atomic_mass: 1.008, category: "diatomic nonmetal", group: 1, period: 1, electron_configuration: "1s1", electronegativity: 2.2, ionization_energy: 1312, atomic_radius: 53, summary: "The lightest element." },
  { number: 2, symbol: "He", name: "Helium", atomic_mass: 4.0026, category: "noble gas", group: 18, period: 1, electron_configuration: "1s2", electronegativity: null, ionization_energy: 2372, atomic_radius: 31, summary: "Colorless, odorless, tasteless, non-toxic, inert, monatomic gas." },
  { number: 3, symbol: "Li", name: "Lithium", atomic_mass: 6.94, category: "alkali metal", group: 1, period: 2, electron_configuration: "[He] 2s1", electronegativity: 0.98, ionization_energy: 520, atomic_radius: 167, summary: "Soft, silvery-white alkali metal." },
  { number: 4, symbol: "Be", name: "Beryllium", atomic_mass: 9.0122, category: "alkaline earth metal", group: 2, period: 2, electron_configuration: "[He] 2s2", electronegativity: 1.57, ionization_energy: 899, atomic_radius: 112, summary: "A divalent element that occurs naturally only in combination with other elements." },
  { number: 5, symbol: "B", name: "Boron", atomic_mass: 10.81, category: "metalloid", group: 13, period: 2, electron_configuration: "[He] 2s2 2p1", electronegativity: 2.04, ionization_energy: 800, atomic_radius: 87, summary: "Produced entirely by cosmic ray spallation and supernovae." },
  { number: 6, symbol: "C", name: "Carbon", atomic_mass: 12.011, category: "polyatomic nonmetal", group: 14, period: 2, electron_configuration: "[He] 2s2 2p2", electronegativity: 2.55, ionization_energy: 1086, atomic_radius: 67, summary: "It is nonmetallic and tetravalent." },
  { number: 7, symbol: "N", name: "Nitrogen", atomic_mass: 14.007, category: "diatomic nonmetal", group: 15, period: 2, electron_configuration: "[He] 2s2 2p3", electronegativity: 3.04, ionization_energy: 1402, atomic_radius: 56, summary: "A common mechanical element." },
  { number: 8, symbol: "O", name: "Oxygen", atomic_mass: 15.999, category: "diatomic nonmetal", group: 16, period: 2, electron_configuration: "[He] 2s2 2p4", electronegativity: 3.44, ionization_energy: 1314, atomic_radius: 48, summary: "A highly reactive nonmetal and an oxidizing agent." },
  { number: 9, symbol: "F", name: "Fluorine", atomic_mass: 18.998, category: "diatomic nonmetal", group: 17, period: 2, electron_configuration: "[He] 2s2 2p5", electronegativity: 3.98, ionization_energy: 1681, atomic_radius: 42, summary: "The lightest halogen and exists as a highly toxic pale yellow diatomic gas." },
  { number: 10, symbol: "Ne", name: "Neon", atomic_mass: 20.180, category: "noble gas", group: 18, period: 2, electron_configuration: "[He] 2s2 2p6", electronegativity: null, ionization_energy: 2080, atomic_radius: 38, summary: "A colorless, odorless, inert monatomic gas." },
  { number: 11, symbol: "Na", name: "Sodium", atomic_mass: 22.990, category: "alkali metal", group: 1, period: 3, electron_configuration: "[Ne] 3s1", electronegativity: 0.93, ionization_energy: 496, atomic_radius: 190, summary: "Soft, silvery-white, highly reactive metal." },
  { number: 12, symbol: "Mg", name: "Magnesium", atomic_mass: 24.305, category: "alkaline earth metal", group: 2, period: 3, electron_configuration: "[Ne] 3s2", electronegativity: 1.31, ionization_energy: 738, atomic_radius: 145, summary: "Shiny gray solid." },
  { number: 13, symbol: "Al", name: "Aluminium", atomic_mass: 26.982, category: "post-transition metal", group: 13, period: 3, electron_configuration: "[Ne] 3s2 3p1", electronegativity: 1.61, ionization_energy: 578, atomic_radius: 118, summary: "Silvery-white, soft, nonmagnetic and ductile metal." },
  { number: 14, symbol: "Si", name: "Silicon", atomic_mass: 28.085, category: "metalloid", group: 14, period: 3, electron_configuration: "[Ne] 3s2 3p2", electronegativity: 1.9, ionization_energy: 786, atomic_radius: 111, summary: "Hard, brittle crystalline solid with a blue-grey metallic lustre." },
  { number: 15, symbol: "P", name: "Phosphorus", atomic_mass: 30.974, category: "polyatomic nonmetal", group: 15, period: 3, electron_configuration: "[Ne] 3s2 3p3", electronegativity: 2.19, ionization_energy: 1012, atomic_radius: 98, summary: "Exists in two major forms, white phosphorus and red phosphorus." },
  { number: 16, symbol: "S", name: "Sulfur", atomic_mass: 32.06, category: "polyatomic nonmetal", group: 16, period: 3, electron_configuration: "[Ne] 3s2 3p4", electronegativity: 2.58, ionization_energy: 1000, atomic_radius: 88, summary: "Abundant, multivalent and nonmetallic." },
  { number: 17, symbol: "Cl", name: "Chlorine", atomic_mass: 35.45, category: "diatomic nonmetal", group: 17, period: 3, electron_configuration: "[Ne] 3s2 3p5", electronegativity: 3.16, ionization_energy: 1251, atomic_radius: 79, summary: "Second-lightest of the halogens." },
  { number: 18, symbol: "Ar", name: "Argon", atomic_mass: 39.948, category: "noble gas", group: 18, period: 3, electron_configuration: "[Ne] 3s2 3p6", electronegativity: null, ionization_energy: 1520, atomic_radius: 71, summary: "Third-most abundant gas in the Earth's atmosphere." },
  { number: 19, symbol: "K", name: "Potassium", atomic_mass: 39.098, category: "alkali metal", group: 1, period: 4, electron_configuration: "[Ar] 4s1", electronegativity: 0.82, ionization_energy: 419, atomic_radius: 243, summary: "Silvery-white metal that is soft enough to be cut with a knife with little force." },
  { number: 20, symbol: "Ca", name: "Calcium", atomic_mass: 40.078, category: "alkaline earth metal", group: 2, period: 4, electron_configuration: "[Ar] 4s2", electronegativity: 1.00, ionization_energy: 590, atomic_radius: 194, summary: "Reactive yellow-grey alkaline earth metal." }
];

export const getElementByNumber = (n: number) => periodicTableData.find(e => e.number === n);
export const getElementBySymbol = (s: string) => periodicTableData.find(e => e.symbol === s);
