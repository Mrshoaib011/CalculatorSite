export type CalculationValues = Record<string, number | string>;

const num = (values: CalculationValues, key: string, fallback = 0) => {
  const value = Number(values[key]);
  return Number.isFinite(value) ? value : fallback;
};
const ceil = (value: number) => Math.max(0, Math.ceil(value));
const withWaste = (value: number, values: CalculationValues) => value * (1 + num(values, 'waste', 0) / 100);
const volumeYards = (length: number, width: number, depthInches: number) => (length * width * (depthInches / 12)) / 27;
const area = (length: number, width: number) => length * width;

export type CalculationResult = {
  primary: number;
  secondary?: { label: string; value: number; unit: string }[];
  note?: string;
};

export function calculate(slug: string, values: CalculationValues): CalculationResult {
  const wasteResult = (value: number, label: string, unit: string): CalculationResult => ({ primary: withWaste(value, values), secondary: [{ label, value: withWaste(value, values), unit }] });
  switch (slug) {
    case 'concrete-calculator': {
      const yards = volumeYards(num(values, 'length'), num(values, 'width'), num(values, 'depth'));
      return { primary: withWaste(yards, values), secondary: [{ label: 'Cubic feet', value: withWaste(yards, values) * 27, unit: 'ft³' }, { label: 'Approx. 80 lb bags', value: ceil(withWaste(yards, values) * 45), unit: 'bags' }] };
    }
    case 'cubic-yard-calculator': return wasteResult(volumeYards(num(values, 'length'), num(values, 'width'), num(values, 'depth')), 'Cubic feet', 'ft³');
    case 'brick-calculator': {
      const wallArea = area(num(values, 'length'), num(values, 'height')) * 144;
      const brickArea = num(values, 'brickLength') * num(values, 'brickHeight');
      return { primary: ceil(withWaste(wallArea / Math.max(brickArea, 1), values)), secondary: [{ label: 'Wall area', value: wallArea / 144, unit: 'ft²' }, { label: 'Mortar planning', value: ceil(withWaste(wallArea / Math.max(brickArea, 1) * 0.045, values)), unit: 'ft³' }] };
    }
    case 'retaining-wall-calculator': {
      const blocksPerRow = ceil(num(values, 'length') * 12 / Math.max(num(values, 'blockLength'), 1));
      const rows = ceil(num(values, 'height') * 12 / Math.max(num(values, 'blockHeight'), 1));
      return { primary: ceil(withWaste(blocksPerRow * rows, values)), secondary: [{ label: 'Rows', value: rows, unit: 'rows' }, { label: 'Drainage gravel', value: withWaste(num(values, 'length') * num(values, 'height') * 0.12, values), unit: 'yd³' }] };
    }
    case 'paver-calculator': {
      const pavers = area(num(values, 'length'), num(values, 'width')) * 144 / Math.max(num(values, 'paverLength') * num(values, 'paverWidth'), 1);
      return { primary: ceil(withWaste(pavers, values)), secondary: [{ label: 'Base aggregate', value: withWaste(volumeYards(num(values, 'length'), num(values, 'width'), 4), values), unit: 'yd³' }, { label: 'Bedding sand', value: withWaste(volumeYards(num(values, 'length'), num(values, 'width'), 1), values), unit: 'yd³' }] };
    }
    case 'roof-pitch-calculator': {
      const ratio = num(values, 'rise') / Math.max(num(values, 'run'), 0.01);
      return { primary: ratio * 12, secondary: [{ label: 'Angle', value: Math.atan(ratio) * (180 / Math.PI), unit: '°' }, { label: 'Slope', value: ratio * 100, unit: '%' }] };
    }
    case 'rafter-calculator': {
      const halfRun = num(values, 'span') * 6;
      const rise = halfRun * num(values, 'rise') / Math.max(num(values, 'run'), 0.01);
      const slopeRun = Math.sqrt(halfRun ** 2 + rise ** 2);
      return { primary: (slopeRun + num(values, 'overhang') / 12) / 12, secondary: [{ label: 'Horizontal run', value: halfRun / 12, unit: 'ft' }, { label: 'Rise to ridge', value: rise / 12, unit: 'ft' }] };
    }
    case 'shingle-calculator': {
      const squares = area(num(values, 'length'), num(values, 'width')) * num(values, 'slopes') / 100;
      return { primary: ceil(withWaste(squares * 3, values)), secondary: [{ label: 'Roofing squares', value: withWaste(squares, values), unit: 'squares' }] };
    }
    case 'siding-calculator': {
      const wallArea = Math.max(0, area(num(values, 'length'), num(values, 'height')) - num(values, 'openings'));
      const panelArea = num(values, 'panelWidth') / 12 * 12;
      return { primary: ceil(withWaste(wallArea / Math.max(panelArea, 0.01), values)), secondary: [{ label: 'Net wall area', value: wallArea, unit: 'ft²' }, { label: 'Siding squares', value: withWaste(wallArea / 100, values), unit: 'squares' }] };
    }
    case 'stair-calculator': {
      const targetRiser = Math.min(7.75, Math.max(6.5, (num(values, 'totalRise') / 7.25))); const risers = ceil(num(values, 'totalRise') / targetRiser); const actualRiser = num(values, 'totalRise') / Math.max(risers, 1); const treads = Math.max(0, risers - 1); return { primary: risers, secondary: [{ label: 'Actual riser', value: actualRiser, unit: 'in' }, { label: 'Estimated run', value: treads * num(values, 'treadDepth'), unit: 'in' }], note: 'Check every dimension against the adopted local code before construction.' };
    }
    case 'board-foot-calculator': return { primary: withWaste(num(values, 'thickness') * num(values, 'width') * num(values, 'length') * num(values, 'pieces') / 12, values), secondary: [{ label: 'Linear feet', value: num(values, 'length') * num(values, 'pieces'), unit: 'ft' }] };
    case 'deck-calculator': {
      const rows = area(num(values, 'length'), num(values, 'width')) * 12 / (Math.max(num(values, 'boardWidth'), 0.1) + 0.125) / Math.max(num(values, 'length'), 0.1);
      const joists = ceil(num(values, 'length') * 12 / Math.max(num(values, 'joistSpacing'), 1)) + 1;
      return { primary: ceil(withWaste(rows, values)), secondary: [{ label: 'Joists', value: joists, unit: 'pieces' }, { label: 'Screws', value: ceil(withWaste(rows * joists * 2.2, values)), unit: 'screws' }] };
    }
    case 'fence-calculator': {
      const pickets = num(values, 'length') * 12 / Math.max(num(values, 'picketWidth') + num(values, 'gap'), 0.1);
      const posts = ceil(num(values, 'length') / Math.max(num(values, 'postSpacing'), 0.1)) + 1;
      return { primary: ceil(withWaste(pickets, values)), secondary: [{ label: 'Posts', value: posts, unit: 'posts' }, { label: 'Rails', value: posts * 2, unit: 'rails' }, { label: 'Footing concrete', value: withWaste(posts * 0.12, values), unit: 'yd³' }] };
    }
    case 'lumber-calculator': return { primary: withWaste(num(values, 'length') * num(values, 'pieces'), values), secondary: [{ label: 'Board feet', value: withWaste(num(values, 'thickness') * num(values, 'width') * num(values, 'length') * num(values, 'pieces') / 12, values), unit: 'board ft' }] };
    case 'tile-calculator': return { primary: ceil(withWaste(area(num(values, 'length'), num(values, 'width')) * 144 / Math.max(num(values, 'tileLength') * num(values, 'tileWidth'), 1), values)), secondary: [{ label: 'Surface area', value: area(num(values, 'length'), num(values, 'width')), unit: 'ft²' }] };
    case 'drywall-calculator': {
      const sheetArea = String(values.sheetSize || '4x8') === '4x12' ? 48 : 32; const walls = Math.max(0, 2 * num(values, 'length') * num(values, 'height') + 2 * num(values, 'width') * num(values, 'height') - num(values, 'openings')); return { primary: ceil(withWaste(walls / sheetArea, values)), secondary: [{ label: 'Joint compound', value: withWaste(walls / 100, values), unit: 'boxes' }, { label: 'Drywall screws', value: ceil(withWaste(walls * 0.35, values)), unit: 'screws' }] };
    }
    case 'flooring-calculator': return { primary: ceil(withWaste(area(num(values, 'length'), num(values, 'width')) / Math.max(num(values, 'boxCoverage'), 0.1), values)), secondary: [{ label: 'Floor area', value: area(num(values, 'length'), num(values, 'width')), unit: 'ft²' }] };
    case 'wallpaper-calculator': { const wallArea = num(values, 'wallLength') * num(values, 'wallHeight'); const repeatLoss = Math.min(0.25, num(values, 'repeat') / 48 * 0.08); return { primary: ceil(wallArea / Math.max(num(values, 'rollCoverage'), 0.1) * (1 + repeatLoss) * (1 + num(values, 'waste') / 100)), secondary: [{ label: 'Wall area', value: wallArea, unit: 'ft²' }] }; }
    case 'mulch-calculator': { const yards = volumeYards(num(values, 'length'), num(values, 'width'), num(values, 'depth')); return { primary: withWaste(yards, values), secondary: [{ label: 'Two-cubic-foot bags', value: ceil(withWaste(yards, values) * 13.5), unit: 'bags' }] }; }
    case 'gravel-calculator': { const yards = withWaste(volumeYards(num(values, 'length'), num(values, 'width'), num(values, 'depth')), values); return { primary: yards * num(values, 'density', 1.4), secondary: [{ label: 'Volume', value: yards, unit: 'yd³' }] }; }
    case 'topsoil-calculator': { const yards = volumeYards(num(values, 'length'), num(values, 'width'), num(values, 'depth')); return { primary: withWaste(yards, values), secondary: [{ label: 'Bags', value: ceil(withWaste(yards, values) * 18.2), unit: 'bags' }] }; }
    case 'sod-calculator': { const squareFeet = area(num(values, 'length'), num(values, 'width')); return { primary: ceil(withWaste(squareFeet / Math.max(num(values, 'palletCoverage'), 1), values)), secondary: [{ label: 'Sod area', value: withWaste(squareFeet, values), unit: 'ft²' }] }; }
    default: return { primary: 0 };
  }
}

export function formatResult(value: number, unit: string) {
  const decimals = unit === '°' || unit === '%' || unit === 'ft' ? 1 : 2;
  return `${value.toLocaleString('en-US', { maximumFractionDigits: decimals })} ${unit}`;
}
