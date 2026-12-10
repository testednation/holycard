import { HOME_MODULES } from './data/homeModules';
import { SHUL_MODULES } from './data/shulModules';
import { LIFECYCLE_MODULES } from './data/lifecycleModules';
import { HOLIDAY_MODULES } from './data/holidayModules';
import { ExtraModuleId, LiturgicalModuleDefinition } from './types';

export const EXTRA_LITURGICAL_MODULES: LiturgicalModuleDefinition[] = [
  ...HOME_MODULES,
  ...SHUL_MODULES,
  ...LIFECYCLE_MODULES,
  ...HOLIDAY_MODULES,
];

export const EXTRA_MODULE_MAP: Record<ExtraModuleId, LiturgicalModuleDefinition> =
  EXTRA_LITURGICAL_MODULES.reduce((acc, mod) => {
    acc[mod.id] = mod;
    return acc;
  }, {} as Record<ExtraModuleId, LiturgicalModuleDefinition>);

export function isExtraModuleId(id: string): id is ExtraModuleId {
  return id in EXTRA_MODULE_MAP;
}

export const EXTRA_MODULE_STORAGE_KEYS: string[] = EXTRA_LITURGICAL_MODULES.map(
  (m) => m.storageKey
);
