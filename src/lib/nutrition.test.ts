import { describe, expect, it } from '@jest/globals';

import {
  applyGoalToCalories,
  computeAge,
  computeBmr,
  computeDailyTargets,
  computeMacros,
  computeTdee,
} from './nutrition';

describe('computeAge', () => {
  it('computes age before the birthday this year', () => {
    const now = new Date('2026-06-19');
    expect(computeAge('1990-12-25', now)).toBe(35);
  });

  it('computes age after the birthday this year', () => {
    const now = new Date('2026-06-19');
    expect(computeAge('1990-01-10', now)).toBe(36);
  });

  it('handles birthday exactly today', () => {
    const now = new Date('2026-06-19');
    expect(computeAge('2000-06-19', now)).toBe(26);
  });

  it('throws on an invalid date', () => {
    expect(() => computeAge('not-a-date')).toThrow();
  });
});

describe('computeBmr (Mifflin-St Jeor)', () => {
  it('matches the reference value for a man', () => {
    // 10*80 + 6.25*180 - 5*30 + 5 = 1780
    expect(computeBmr({ sex: 'homme', weightKg: 80, heightCm: 180, age: 30 })).toBe(1780);
  });

  it('matches the reference value for a woman', () => {
    // 10*60 + 6.25*165 - 5*25 - 161 = 1345.25 -> 1345
    expect(computeBmr({ sex: 'femme', weightKg: 60, heightCm: 165, age: 25 })).toBe(1345);
  });

  it('uses the averaged constant for "autre"', () => {
    // 10*70 + 6.25*170 - 5*28 - 78 = 1544.5 -> 1545
    expect(computeBmr({ sex: 'autre', weightKg: 70, heightCm: 170, age: 28 })).toBe(1545);
  });

  it('throws for non-positive inputs', () => {
    expect(() =>
      computeBmr({ sex: 'homme', weightKg: 0, heightCm: 180, age: 30 }),
    ).toThrow();
  });
});

describe('computeTdee', () => {
  it('applies the activity multiplier', () => {
    expect(computeTdee(1780, 'modere')).toBe(Math.round(1780 * 1.55)); // 2759
  });
});

describe('applyGoalToCalories', () => {
  it('creates a deficit for weight loss', () => {
    expect(applyGoalToCalories(2000, 'perte_poids')).toBe(1600);
  });

  it('keeps maintenance unchanged', () => {
    expect(applyGoalToCalories(2000, 'maintien')).toBe(2000);
  });

  it('creates a surplus for muscle gain', () => {
    expect(applyGoalToCalories(2000, 'prise_masse')).toBe(2200);
  });
});

describe('computeMacros', () => {
  it('returns a coherent split whose calories roughly reconcile', () => {
    const macros = computeMacros(2000, 'maintien', 70);
    expect(macros.protein_g).toBe(112); // 1.6 * 70
    expect(macros.fat_g).toBe(Math.round((2000 * 0.3) / 9)); // 67
    expect(macros.carbs_g).toBeGreaterThan(0);

    const reconstructed = macros.protein_g * 4 + macros.carbs_g * 4 + macros.fat_g * 9;
    // within a rounding tolerance of the target calories
    expect(Math.abs(reconstructed - 2000)).toBeLessThanOrEqual(10);
  });

  it('clamps carbohydrates at zero for very low calorie targets', () => {
    const macros = computeMacros(300, 'perte_poids', 90);
    expect(macros.carbs_g).toBeGreaterThanOrEqual(0);
  });
});

describe('computeDailyTargets (end-to-end)', () => {
  it('produces sensible targets for a typical profile', () => {
    const targets = computeDailyTargets({
      sex: 'homme',
      weightKg: 80,
      heightCm: 180,
      age: 30,
      activityLevel: 'modere',
      goal: 'perte_poids',
    });

    // BMR 1780 -> TDEE 2759 -> -20% => 2207
    expect(targets.calories).toBe(2207);
    expect(targets.protein_g).toBe(160); // 2.0 * 80
    expect(targets.fat_g).toBeGreaterThan(0);
    expect(targets.carbs_g).toBeGreaterThan(0);
  });
});
