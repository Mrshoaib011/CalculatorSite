import { editorialSite, guideOverrides } from './content';

const baseHubs = [
  { slug: 'concrete', name: 'Concrete & Hardscape', short: 'Concrete', description: 'Plan slabs, masonry, patios, walls, and the materials underneath them.' },
  { slug: 'roofing', name: 'Roofing & Siding', short: 'Roofing', description: 'Work out pitch, rafter length, shingles, siding, and the next roof step.' },
  { slug: 'carpentry', name: 'Carpentry, Stairs & Decks', short: 'Carpentry', description: 'Turn dimensions into boards, stairs, deck materials, and fence takeoffs.' },
  { slug: 'interior', name: 'Flooring & Walls', short: 'Interior', description: 'Estimate tile, drywall, flooring, and wallpaper without losing the details.' },
  { slug: 'landscaping', name: 'Landscaping', short: 'Landscaping', description: 'Measure soil, sod, mulch, gravel, and the volume your project needs.' },
] as const;

export const hubs = baseHubs.map((hub) => ({
  ...hub,
  ...(editorialSite as any).hubs?.[hub.slug],
}));

const baseGuides = [
  { slug: 'concrete-cost-per-yard', title: 'How Much Is a Yard of Concrete?', description: 'Understand what a cubic yard covers, what changes the quote, and how to compare ready-mix estimates.', hub: 'concrete', links: ['concrete-calculator', 'cubic-yard-calculator'] },
  { slug: 'how-long-does-concrete-take-to-dry', title: 'How Long Does Concrete Take to Dry and Cure?', description: 'A practical timeline for setting, finishing, walking, and loading new concrete.', hub: 'concrete', links: ['concrete-calculator'] },
  { slug: 'how-to-pour-a-concrete-slab', title: 'How to Pour a Concrete Slab', description: 'A careful sequence for planning, preparing, pouring, and curing a small concrete slab.', hub: 'concrete', links: ['concrete-calculator', 'cubic-yard-calculator'] },
  { slug: 'how-to-build-a-deck', title: 'How to Build a Deck: Step by Step', description: 'A planning-first guide to footings, framing, boards, stairs, and a safer material list.', hub: 'carpentry', links: ['deck-calculator', 'stair-calculator', 'board-foot-calculator', 'concrete-calculator'] },
  { slug: 'privacy-fence-cost-per-foot', title: '6-Foot Privacy Fence Cost per Foot', description: 'See which measurements and material choices move a privacy-fence estimate up or down.', hub: 'carpentry', links: ['fence-calculator', 'lumber-calculator'] },
  { slug: 'how-many-stairs-in-a-flight', title: 'How Many Stairs Are in a Flight?', description: 'Use total rise and code-aware planning to understand stair counts before you cut anything.', hub: 'carpentry', links: ['stair-calculator'] },
  { slug: 'how-to-lay-sod', title: 'How to Lay Sod', description: 'Prepare the soil, order enough sod, stagger seams, and water the new lawn correctly.', hub: 'landscaping', links: ['sod-calculator', 'topsoil-calculator'] },
  { slug: 'how-thick-is-drywall', title: 'How Thick Is Drywall? Sizes Explained', description: 'Compare common drywall thicknesses and choose the right sheet for the room and use.', hub: 'interior', links: ['drywall-calculator'] },
] as const;

export const guides = baseGuides.map((guide) => ({
  ...guide,
  ...(guideOverrides.items[guide.slug] || {}),
}));

export const trustPages = [
  { slug: 'about', title: 'About ToolTally', kind: 'AboutPage' },
  { slug: 'methodology', title: 'How Our Calculators Work: Formulas & Sources', kind: 'WebPage' },
  { slug: 'contact', title: 'Contact ToolTally', kind: 'ContactPage' },
  { slug: 'privacy-policy', title: 'Privacy Policy', kind: 'WebPage' },
  { slug: 'terms', title: 'Terms of Use', kind: 'WebPage' },
  { slug: 'disclaimer', title: 'Disclaimer', kind: 'WebPage' },
] as const;
