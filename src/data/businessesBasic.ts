// src/data/businessesBasic.ts
import { Money, moneyFromDollars, type MoneyStr } from '../core/bigMoney';
import { PHOTO_ASSETS } from './media';
import type { FleetVehicle, MaterialId } from '../types/game';

export interface ShopTierConfig {
  tier: 'small' | 'chain' | 'large_chain';
  nameRu: string;
  nameEn: string;
  openCost: MoneyStr;
  baseHourlyIncome: MoneyStr;
  maxLevel: number;
  baseUpgradeCost: MoneyStr;
  baseUpgradeSec: number;
}

export const SHOP_TIERS: ShopTierConfig[] = [
  { tier: 'small', nameRu: 'Малый магазин', nameEn: 'Small Shop', openCost: moneyFromDollars(4_500n), baseHourlyIncome: moneyFromDollars(420n), maxLevel: 10, baseUpgradeCost: moneyFromDollars(3_200n), baseUpgradeSec: 45 },
  { tier: 'chain', nameRu: 'Сеть магазинов', nameEn: 'Shop Chain', openCost: moneyFromDollars(65_000n), baseHourlyIncome: moneyFromDollars(5_400n), maxLevel: 10, baseUpgradeCost: moneyFromDollars(48_000n), baseUpgradeSec: 120 },
  { tier: 'large_chain', nameRu: 'Крупная сеть магазинов', nameEn: 'Large Shop Chain', openCost: moneyFromDollars(450_000n), baseHourlyIncome: moneyFromDollars(34_000n), maxLevel: 10, baseUpgradeCost: moneyFromDollars(320_000n), baseUpgradeSec: 240 },
];

export interface FactoryTierConfig {
  tier: 'small' | 'large';
  nameRu: string;
  nameEn: string;
  openCost: MoneyStr;
  baseHourlyIncome: MoneyStr;
  maxLevel: number;
  baseUpgradeCost: MoneyStr;
  baseUpgradeSec: number;
}

export const FACTORY_TIERS: FactoryTierConfig[] = [
  { tier: 'small', nameRu: 'Малый завод', nameEn: 'Small Factory', openCost: moneyFromDollars(120_000n), baseHourlyIncome: moneyFromDollars(8_500n), maxLevel: 20, baseUpgradeCost: moneyFromDollars(75_000n), baseUpgradeSec: 150 },
  { tier: 'large', nameRu: 'Крупный завод', nameEn: 'Large Factory', openCost: moneyFromDollars(2_800_000n), baseHourlyIncome: moneyFromDollars(145_000n), maxLevel: 50, baseUpgradeCost: moneyFromDollars(1_600_000n), baseUpgradeSec: 300 },
];

export function getPassiveUpgradeSpec(
  kind: 'shop' | 'factory',
  tier: string,
  currentLevel: number
): { cost: MoneyStr; durationSec: number } {
  const cfg =
    kind === 'shop'
      ? SHOP_TIERS.find((t) => t.tier === tier) ?? SHOP_TIERS[0]
      : FACTORY_TIERS.find((t) => t.tier === tier) ?? FACTORY_TIERS[0];

  const growth = kind === 'shop' ? 1.62 : tier === 'small' ? 1.38 : 1.24;
  const cost = Money.mulRatio(cfg.baseUpgradeCost, Math.pow(growth, Math.max(0, currentLevel - 1)));
  const durationSec = Math.round(cfg.baseUpgradeSec * (1 + (currentLevel - 1) * 0.28));
  return { cost, durationSec };
}

export interface FleetVehicleSpec {
  modelId: string;
  name: string;
  category: FleetVehicle['category'];
  categoryLabelRu: string;
  categoryLabelEn: string;
  price: MoneyStr;
  hourlyIncome: MoneyStr;
  kmPerHour: number;
  maxKm: number;
  imageUrl: string;
  fallbackImageUrl?: string;
}

export const TAXI_OPEN_COST = moneyFromDollars(22_000n);
export const SHIPPING_OPEN_COST = moneyFromDollars(95_000n);

export const TAXI_VEHICLES: FleetVehicleSpec[] = [
  { modelId: 'tx_eco_1', name: 'Lada Granta', category: 'economy', categoryLabelRu: 'Эконом', categoryLabelEn: 'Economy', price: moneyFromDollars(12_000n), hourlyIncome: moneyFromDollars(780n), kmPerHour: 120, maxKm: 42_000, imageUrl: PHOTO_ASSETS.car_lada_granta.src, fallbackImageUrl: PHOTO_ASSETS.car_lada_granta.fallback },
  { modelId: 'tx_eco_2', name: 'Hyundai Solaris', category: 'economy', categoryLabelRu: 'Эконом', categoryLabelEn: 'Economy', price: moneyFromDollars(19_500n), hourlyIncome: moneyFromDollars(1_250n), kmPerHour: 125, maxKm: 48_000, imageUrl: PHOTO_ASSETS.car_solaris.src, fallbackImageUrl: PHOTO_ASSETS.car_solaris.fallback },
  { modelId: 'tx_com_1', name: 'Škoda Octavia', category: 'comfort', categoryLabelRu: 'Комфорт', categoryLabelEn: 'Comfort', price: moneyFromDollars(34_000n), hourlyIncome: moneyFromDollars(2_350n), kmPerHour: 130, maxKm: 55_000, imageUrl: PHOTO_ASSETS.car_octavia.src, fallbackImageUrl: PHOTO_ASSETS.car_octavia.fallback },
  { modelId: 'tx_com_2', name: 'Toyota Camry', category: 'comfort', categoryLabelRu: 'Комфорт', categoryLabelEn: 'Comfort', price: moneyFromDollars(52_000n), hourlyIncome: moneyFromDollars(3_700n), kmPerHour: 135, maxKm: 65_000, imageUrl: PHOTO_ASSETS.car_camry.src, fallbackImageUrl: PHOTO_ASSETS.car_camry.fallback },
  { modelId: 'tx_biz_1', name: 'BMW 5 Series', category: 'business', categoryLabelRu: 'Бизнес', categoryLabelEn: 'Business', price: moneyFromDollars(95_000n), hourlyIncome: moneyFromDollars(7_100n), kmPerHour: 140, maxKm: 70_000, imageUrl: PHOTO_ASSETS.car_bmw_5.src, fallbackImageUrl: PHOTO_ASSETS.car_bmw_5.fallback },
  { modelId: 'tx_biz_2', name: 'Mercedes-Benz E-Class', category: 'business', categoryLabelRu: 'Бизнес', categoryLabelEn: 'Business', price: moneyFromDollars(135_000n), hourlyIncome: moneyFromDollars(10_400n), kmPerHour: 145, maxKm: 75_000, imageUrl: PHOTO_ASSETS.car_mb_e.src, fallbackImageUrl: PHOTO_ASSETS.car_mb_e.fallback },
  { modelId: 'tx_pre_1', name: 'Mercedes-Benz S-Class', category: 'premium', categoryLabelRu: 'Премиум', categoryLabelEn: 'Premium', price: moneyFromDollars(240_000n), hourlyIncome: moneyFromDollars(19_500n), kmPerHour: 150, maxKm: 82_000, imageUrl: PHOTO_ASSETS.car_mb_s.src, fallbackImageUrl: PHOTO_ASSETS.car_mb_s.fallback },
  { modelId: 'tx_eli_1', name: 'Mercedes-Maybach S 680', category: 'elite', categoryLabelRu: 'Элит', categoryLabelEn: 'Elite', price: moneyFromDollars(480_000n), hourlyIncome: moneyFromDollars(42_000n), kmPerHour: 155, maxKm: 95_000, imageUrl: PHOTO_ASSETS.car_maybach.src, fallbackImageUrl: PHOTO_ASSETS.car_maybach.fallback },
  { modelId: 'tx_eli_2', name: 'Rolls-Royce Ghost', category: 'elite', categoryLabelRu: 'Элит', categoryLabelEn: 'Elite', price: moneyFromDollars(790_000n), hourlyIncome: moneyFromDollars(72_000n), kmPerHour: 160, maxKm: 110_000, imageUrl: PHOTO_ASSETS.car_ghost.src, fallbackImageUrl: PHOTO_ASSETS.car_ghost.fallback },
];

export const SHIPPING_VEHICLES: FleetVehicleSpec[] = [
  { modelId: 'sh_van_1', name: 'Ford Transit Cargo', category: 'city_van', categoryLabelRu: 'Городской фургон', categoryLabelEn: 'City Van', price: moneyFromDollars(42_000n), hourlyIncome: moneyFromDollars(3_200n), kmPerHour: 110, maxKm: 60_000, imageUrl: PHOTO_ASSETS.van_transit.src, fallbackImageUrl: PHOTO_ASSETS.van_transit.fallback },
  { modelId: 'sh_van_2', name: 'Mercedes-Benz Sprinter', category: 'city_van', categoryLabelRu: 'Городской фургон', categoryLabelEn: 'City Van', price: moneyFromDollars(78_000n), hourlyIncome: moneyFromDollars(6_300n), kmPerHour: 115, maxKm: 75_000, imageUrl: PHOTO_ASSETS.van_sprinter.src, fallbackImageUrl: PHOTO_ASSETS.van_sprinter.fallback },
  { modelId: 'sh_van_3', name: 'Iveco Daily Cargo', category: 'city_van', categoryLabelRu: 'Городской фургон', categoryLabelEn: 'City Van', price: moneyFromDollars(115_000n), hourlyIncome: moneyFromDollars(9_600n), kmPerHour: 120, maxKm: 85_000, imageUrl: PHOTO_ASSETS.van_transit.src, fallbackImageUrl: PHOTO_ASSETS.van_transit.fallback },
  { modelId: 'sh_trk_1', name: 'Volvo FH16 Globetrotter', category: 'long_truck', categoryLabelRu: 'Дальнобойная фура', categoryLabelEn: 'Long Distance Truck', price: moneyFromDollars(260_000n), hourlyIncome: moneyFromDollars(22_500n), kmPerHour: 135, maxKm: 120_000, imageUrl: PHOTO_ASSETS.truck_volvo.src, fallbackImageUrl: PHOTO_ASSETS.truck_volvo.fallback },
  { modelId: 'sh_trk_2', name: 'Scania R730 V8', category: 'long_truck', categoryLabelRu: 'Дальнобойная фура', categoryLabelEn: 'Long Distance Truck', price: moneyFromDollars(420_000n), hourlyIncome: moneyFromDollars(38_000n), kmPerHour: 145, maxKm: 145_000, imageUrl: PHOTO_ASSETS.truck_scania.src, fallbackImageUrl: PHOTO_ASSETS.truck_scania.fallback },
  { modelId: 'sh_trk_3', name: 'Tesla Semi Electric', category: 'long_truck', categoryLabelRu: 'Дальнобойная фура', categoryLabelEn: 'Long Distance Truck', price: moneyFromDollars(680_000n), hourlyIncome: moneyFromDollars(64_000n), kmPerHour: 150, maxKm: 180_000, imageUrl: PHOTO_ASSETS.truck_tesla_semi.src, fallbackImageUrl: PHOTO_ASSETS.truck_tesla_semi.fallback },
];

export function getParkingExpandCost(
  kind: 'taxi' | 'shipping',
  currentCapacity: number,
  slotsToAdd: number
): MoneyStr {
  const basePerSlot = kind === 'taxi' ? moneyFromDollars(8_500n) : moneyFromDollars(24_000n);
  const scale = 1 + Math.floor(currentCapacity / 10) * 0.35;
  return Money.mulInt(Money.mulRatio(basePerSlot, scale), slotsToAdd);
}

export const CONSTRUCTION_OPEN_COST = moneyFromDollars(180_000n);
export const BUILDER_HIRE_COST = moneyFromDollars(6_500n);

export interface MaterialSpec {
  id: MaterialId;
  nameRu: string;
  nameEn: string;
  unitRu: string;
  unitEn: string;
  unitPrice: MoneyStr;
}

export const CONSTRUCTION_MATERIALS: MaterialSpec[] = [
  { id: 'concrete', nameRu: 'Бетон', nameEn: 'Concrete', unitRu: 'т', unitEn: 't', unitPrice: moneyFromDollars(140n) },
  { id: 'metal', nameRu: 'Металл', nameEn: 'Metal', unitRu: 'т', unitEn: 't', unitPrice: moneyFromDollars(420n) },
  { id: 'wood', nameRu: 'Дерево', nameEn: 'Wood', unitRu: 'м³', unitEn: 'm³', unitPrice: moneyFromDollars(190n) },
  { id: 'brick', nameRu: 'Кирпич', nameEn: 'Brick', unitRu: 'тыс.', unitEn: 'k', unitPrice: moneyFromDollars(260n) },
  { id: 'glass', nameRu: 'Стекло', nameEn: 'Glass', unitRu: 'м²', unitEn: 'm²', unitPrice: moneyFromDollars(310n) },
];

export interface ConstructionProjectTemplate {
  id: string;
  nameRu: string;
  nameEn: string;
  requiredBuilders: number;
  materials: Record<MaterialId, number>;
  durationSec: number;
  profitMargin: number;
  imageUrl: string;
  fallbackImageUrl?: string;
}

export const CONSTRUCTION_PROJECTS: ConstructionProjectTemplate[] = [
  { id: 'cp_house', nameRu: 'Частный дом', nameEn: 'Private House', requiredBuilders: 5, materials: { concrete: 40, metal: 12, wood: 35, brick: 28, glass: 15 }, durationSec: 180, profitMargin: 0.45, imageUrl: PHOTO_ASSETS.re_chalet.src, fallbackImageUrl: PHOTO_ASSETS.re_chalet.fallback },
  { id: 'cp_townhouse', nameRu: 'Жилой таунхаус', nameEn: 'Townhouse Complex', requiredBuilders: 14, materials: { concrete: 140, metal: 45, wood: 90, brick: 85, glass: 55 }, durationSec: 420, profitMargin: 0.48, imageUrl: PHOTO_ASSETS.re_beverly.src, fallbackImageUrl: PHOTO_ASSETS.re_beverly.fallback },
  { id: 'cp_apartments', nameRu: 'Многоэтажный дом', nameEn: 'Apartment Building', requiredBuilders: 35, materials: { concrete: 520, metal: 210, wood: 140, brick: 320, glass: 240 }, durationSec: 900, profitMargin: 0.50, imageUrl: PHOTO_ASSETS.re_apartment.src, fallbackImageUrl: PHOTO_ASSETS.re_apartment.fallback },
  { id: 'cp_office', nameRu: 'Офисное здание', nameEn: 'Office Building', requiredBuilders: 65, materials: { concrete: 1_200, metal: 620, wood: 180, brick: 260, glass: 980 }, durationSec: 1_800, profitMargin: 0.54, imageUrl: PHOTO_ASSETS.biz_bank.src, fallbackImageUrl: PHOTO_ASSETS.biz_bank.fallback },
  { id: 'cp_mall', nameRu: 'Торговый центр', nameEn: 'Shopping Mall', requiredBuilders: 120, materials: { concrete: 2_800, metal: 1_550, wood: 420, brick: 850, glass: 2_100 }, durationSec: 3_600, profitMargin: 0.52, imageUrl: PHOTO_ASSETS.re_ginza.src, fallbackImageUrl: PHOTO_ASSETS.re_ginza.fallback },
  { id: 'cp_skyscraper', nameRu: 'Небоскрёб класса А', nameEn: 'Class-A Skyscraper', requiredBuilders: 280, materials: { concrete: 9_500, metal: 6_200, wood: 800, brick: 1_400, glass: 8_400 }, durationSec: 7_200, profitMargin: 0.55, imageUrl: PHOTO_ASSETS.re_burj.src, fallbackImageUrl: PHOTO_ASSETS.re_burj.fallback },
];

export function calculateProjectEconomics(tpl: ConstructionProjectTemplate): {
  materialCost: MoneyStr;
  payout: MoneyStr;
  netProfit: MoneyStr;
} {
  let materialCost = Money.zero;
  for (const mat of CONSTRUCTION_MATERIALS) {
    const qty = tpl.materials[mat.id] ?? 0;
    if (qty > 0) {
      materialCost = Money.add(materialCost, Money.mulInt(mat.unitPrice, qty));
    }
  }
  const payout = Money.mulRatio(materialCost, 1 + tpl.profitMargin);
  const netProfit = Money.sub(payout, materialCost);
  return { materialCost, payout, netProfit };
}
