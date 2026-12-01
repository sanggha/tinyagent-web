export type Category = "research" | "cosmetic" | "supplies";

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  category: Category;
  price: number; // AUD
  size: string;
  purity?: string;
  sequence?: string;
  mw?: string;
  form: string;
  storage: string;
  hue: number; // used to tint the vial artwork
  featured?: boolean;
  description: string;
};

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  {
    id: "research",
    label: "Research Peptides",
    blurb: "Well-characterised reference peptides for in-vitro work.",
  },
  {
    id: "cosmetic",
    label: "Cosmetic Peptides",
    blurb: "Peptide ingredients for formulation and stability studies.",
  },
  {
    id: "supplies",
    label: "Lab Supplies",
    blurb: "Vials, solvents and storage for handling peptides properly.",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "angiotensin-ii",
    name: "Angiotensin II",
    subtitle: "Human, acetate salt",
    category: "research",
    price: 64,
    size: "5 mg",
    purity: "≥ 98% (HPLC)",
    sequence: "DRVYIHPF",
    mw: "1046.2 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, desiccated, protected from light",
    hue: 200,
    featured: true,
    description:
      "An octapeptide widely used as a reference standard in receptor-binding and signalling assays. Supplied lyophilised with a batch-specific certificate of analysis.",
  },
  {
    slug: "bradykinin",
    name: "Bradykinin",
    subtitle: "Nonapeptide",
    category: "research",
    price: 58,
    size: "5 mg",
    purity: "≥ 98% (HPLC)",
    sequence: "RPPGFSPFR",
    mw: "1060.2 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, desiccated",
    hue: 165,
    description:
      "A classic nonapeptide used in kinin-system research and as a mass-spectrometry calibration standard.",
  },
  {
    slug: "substance-p",
    name: "Substance P",
    subtitle: "C-terminal amide",
    category: "research",
    price: 72,
    size: "5 mg",
    purity: "≥ 97% (HPLC)",
    sequence: "RPKPQQFFGLM-NH₂",
    mw: "1347.6 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, under inert gas",
    hue: 280,
    featured: true,
    description:
      "An undecapeptide of the tachykinin family. Methionine-containing, so store under inert gas and avoid repeated freeze–thaw cycles.",
  },
  {
    slug: "leu-enkephalin",
    name: "Leu-Enkephalin",
    subtitle: "Pentapeptide",
    category: "research",
    price: 42,
    size: "10 mg",
    purity: "≥ 98% (HPLC)",
    sequence: "YGGFL",
    mw: "555.6 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, desiccated",
    hue: 30,
    description:
      "A short, highly stable pentapeptide that is a common choice for LC-MS method development and teaching labs.",
  },
  {
    slug: "kisspeptin-10",
    name: "Kisspeptin-10",
    subtitle: "Human, C-terminal amide",
    category: "research",
    price: 89,
    size: "5 mg",
    purity: "≥ 98% (HPLC)",
    sequence: "YNWNSFGLRF-NH₂",
    mw: "1302.4 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, desiccated",
    hue: 330,
    featured: true,
    description:
      "The decapeptide C-terminal fragment of kisspeptin, used in receptor pharmacology and cell-signalling studies.",
  },
  {
    slug: "melittin",
    name: "Melittin",
    subtitle: "Synthetic",
    category: "research",
    price: 96,
    size: "5 mg",
    purity: "≥ 95% (HPLC)",
    sequence: "GIGAVLKVLTTGLPALISWIKRKRQQ-NH₂",
    mw: "2846.5 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, desiccated",
    hue: 45,
    description:
      "A 26-residue amphipathic peptide used as a model system in membrane-interaction and pore-formation research.",
  },
  {
    slug: "amyloid-beta-1-42",
    name: "Amyloid β (1–42)",
    subtitle: "Human, HFIP-treated",
    category: "research",
    price: 189,
    size: "1 mg",
    purity: "≥ 95% (HPLC)",
    sequence: "DAEFRHDSGYEVHHQKLVFFAEDVGSNKGAIIGLMVGGVVIA",
    mw: "4514.1 g/mol",
    form: "HFIP film",
    storage: "−80 °C",
    hue: 220,
    description:
      "Pre-treated with HFIP to give a monomeric starting state for aggregation and fibrillisation assays.",
  },
  {
    slug: "neuropeptide-y",
    name: "Neuropeptide Y",
    subtitle: "Human",
    category: "research",
    price: 149,
    size: "1 mg",
    purity: "≥ 95% (HPLC)",
    sequence: "YPSKPDNPGEDAPAEDMARYYSALRHYINLITRQRY-NH₂",
    mw: "4271.7 g/mol",
    form: "Lyophilised powder",
    storage: "−20 °C, desiccated",
    hue: 250,
    description:
      "A 36-residue amidated peptide used in receptor-subtype selectivity studies.",
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    subtitle: "Copper tripeptide-1",
    category: "cosmetic",
    price: 54,
    size: "50 mg",
    purity: "≥ 98% (HPLC)",
    sequence: "GHK · Cu²⁺",
    mw: "403.9 g/mol",
    form: "Blue lyophilised powder",
    storage: "2–8 °C, desiccated",
    hue: 210,
    featured: true,
    description:
      "A copper-complexed tripeptide widely used as a cosmetic formulation ingredient. Ideal for solubility, pH and stability testing.",
  },
  {
    slug: "palmitoyl-tripeptide-1",
    name: "Palmitoyl Tripeptide-1",
    subtitle: "Pal-GHK",
    category: "cosmetic",
    price: 68,
    size: "100 mg",
    purity: "≥ 97% (HPLC)",
    sequence: "Pal-GHK",
    mw: "578.8 g/mol",
    form: "White powder",
    storage: "2–8 °C, desiccated",
    hue: 15,
    description:
      "A lipidated tripeptide used in emulsion and serum formulation work. Soluble in common cosmetic solvent systems.",
  },
  {
    slug: "sterile-vials-10",
    name: "Sterile Glass Vials",
    subtitle: "10 mL, crimp-top, pack of 10",
    category: "supplies",
    price: 24,
    size: "10 × 10 mL",
    form: "Borosilicate glass, rubber stopper, aluminium seal",
    storage: "Room temperature",
    hue: 190,
    description:
      "Type I borosilicate vials, pre-sterilised and individually sealed, for aliquoting and storing reconstituted samples.",
  },
  {
    slug: "acetic-acid-0-6",
    name: "Acetic Acid 0.6%",
    subtitle: "Sterile-filtered solvent",
    category: "supplies",
    price: 19,
    size: "30 mL",
    form: "Aqueous solution",
    storage: "Room temperature",
    hue: 100,
    description:
      "A dilute acidic solvent for dissolving basic or poorly water-soluble peptides before further dilution in buffer.",
  },
  {
    slug: "cold-storage-kit",
    name: "Cold Storage Kit",
    subtitle: "Cryo box, labels and desiccant",
    category: "supplies",
    price: 39,
    size: "81-place box",
    form: "Polycarbonate box, 100 labels, 10 desiccant sachets",
    storage: "Rated to −80 °C",
    hue: 260,
    description:
      "Everything you need to keep lyophilised and reconstituted peptides organised in the freezer.",
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function categoryLabel(c: Category) {
  return CATEGORIES.find((x) => x.id === c)?.label ?? c;
}

export const aud = (n: number) =>
  new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(n);

export const FREE_SHIPPING_THRESHOLD = 150;
export const SHIPPING_FLAT = 12.95;
