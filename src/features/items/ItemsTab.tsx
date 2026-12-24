// src/features/items/ItemsTab.tsx
import React, { useMemo, useState } from 'react';
import {
  Anchor,
  Car,
  CheckCircle2,
  Compass,
  Crown,
  Gem,
  Lock,
  Plane,
  Plus,
  Ship,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Money } from '../../core/bigMoney';
import { calculateNetWorthBreakdown } from '../../core/engine';
import { triggerHaptic } from '../../core/haptics';
import {
  COLLECTION_CATALOG,
  COLLECTION_CATEGORIES,
  getGarageExpandCost,
  getHangarExpandCost,
  LUXURY_AIRCRAFTS,
  LUXURY_CARS,
  LUXURY_ISLANDS,
  LUXURY_YACHTS,
  RESIDENCE_PURCHASE_COST,
} from '../../data/items';
import { PHOTO_ASSETS } from '../../data/media';
import { useGameStore } from '../../store/gameStore';
import type { CollectionCategory, OwnedIsland } from '../../types/game';
import { AssetImage } from '../../components/ui/AssetImage';
import { MoneyText } from '../../components/ui/MoneyText';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { SheetModal } from '../../components/ui/SheetModal';

type ItemsSection = 'garage' | 'hangar' | 'yachts' | 'islands' | 'collections' | 'residence';

export const ItemsTab: React.FC = () => {
  const state = useGameStore();
  const lang = state.settings.language;
  const haptics = state.settings.hapticsEnabled;
  const expandedOn = state.settings.features.expandedEdition;

  const [section, setSection] = useState<ItemsSection>('garage');
  const [activeCollection, setActiveCollection] = useState<CollectionCategory>('coins');
  const [dockIslandId, setDockIslandId] = useState<string | null>(null);

  const nw = useMemo(() => calculateNetWorthBreakdown(state), [state]);
  const nftCoin = useMemo(
    () => Object.values(state.investing.crypto).find((c) => c.isNftCurrency) ?? null,
    [state.investing.crypto]
  );

  const totalLuxuryValue = Money.add(
    Money.add(nw.vehiclesAndIslands, nw.collections),
    Money.sum(state.items.collections.nft.map((n) => n.purchasePrice))
  );

  const dockIsland: OwnedIsland | null = dockIslandId
    ? state.items.islands.find((i) => i.id === dockIslandId) ?? null
    : null;

  const garageExpandCost = getGarageExpandCost(state.items.garageCapacity);
  const hangarExpandCost = getHangarExpandCost(state.items.hangarCapacity);

  const tabs: Array<{ id: ItemsSection; ru: string; en: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'garage', ru: 'Авто', en: 'Cars', icon: Car },
    { id: 'hangar', ru: 'Авиа', en: 'Jets', icon: Plane },
    { id: 'yachts', ru: 'Яхты', en: 'Yachts', icon: Ship },
    { id: 'islands', ru: 'Острова', en: 'Islands', icon: Compass },
    { id: 'collections', ru: 'Коллекции', en: 'Collect', icon: Gem },
    ...(expandedOn ? [{ id: 'residence' as const, ru: 'Резид.', en: 'Estate', icon: Crown }] : []),
  ];

  const getItemPhoto = (catalogId: string, ownedUrl?: string, ownedFallback?: string) => {
    if (ownedUrl) return { src: ownedUrl, fallback: ownedFallback };
    const found =
      LUXURY_CARS.find((c) => c.catalogId === catalogId) ??
      LUXURY_AIRCRAFTS.find((a) => a.catalogId === catalogId) ??
      LUXURY_YACHTS.find((y) => y.catalogId === catalogId) ??
      LUXURY_ISLANDS.find((i) => i.catalogId === catalogId) ??
      COLLECTION_CATALOG.find((c) => c.catalogId === catalogId);
    return { src: found?.imageUrl, fallback: found?.fallbackImageUrl };
  };

  return (
    <div className="space-y-4 pb-4">
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-slate-500">
            {lang === 'ru' ? 'Предметы роскоши' : 'Luxury Assets Value'}
          </div>
          <MoneyText value={totalLuxuryValue} className="text-2xl font-extrabold block mt-0.5" />
        </div>
        <div className="text-right text-[11px] text-slate-500">
          <div>{lang === 'ru' ? 'Статус и стиль' : 'Status Assets'}</div>
          <div className="font-semibold text-amber-500">
            {lang === 'ru' ? 'Входят в Net Worth' : 'Count in Net Worth'}
          </div>
        </div>
      </section>

      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {tabs.map(({ id, ru, en, icon: Icon }) => {
          const active = section === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`shrink-0 px-3.5 py-2 rounded-2xl border flex items-center gap-1.5 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {lang === 'ru' ? ru : en}
            </button>
          );
        })}
      </div>

      {/* 1. ГАРАЖ */}
      {section === 'garage' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="text-xs">
              <span className="text-slate-500">{lang === 'ru' ? 'Мест в гараже:' : 'Garage:'}</span>{' '}
              <b className="tabular-nums">
                {state.items.cars.length} / {state.items.garageCapacity}
              </b>
            </div>
            <button
              type="button"
              disabled={Money.lt(state.cash, garageExpandCost)}
              onClick={() => {
                if (state.expandGarage()) void triggerHaptic(haptics, 'medium');
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 disabled:opacity-40 text-white text-[11px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> 2 • <MoneyText value={garageExpandCost} />
            </button>
          </div>

          {state.items.cars.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-[11px] font-bold uppercase text-slate-500">
                {lang === 'ru' ? 'Ваш гараж' : 'Your Garage'}
              </h3>
              {state.items.cars.map((car) => {
                const ph = getItemPhoto(car.catalogId, car.imageUrl, car.fallbackImageUrl);
                return (
                  <div
                    key={car.id}
                    className="p-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <AssetImage src={ph.src} fallbackSrc={ph.fallback} alt={car.name} className="w-16 h-12 rounded-xl shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{car.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {lang === 'ru' ? 'Продажа (75%): ' : 'Resale (75%): '}
                          <MoneyText value={Money.mulRatio(car.purchasePrice, car.resaleRatio)} />
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        state.sellLuxuryCar(car.id);
                        void triggerHaptic(haptics, 'light');
                      }}
                      className="p-2 rounded-xl bg-rose-500/15 text-rose-500 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-[11px] font-bold uppercase text-slate-500">
              {lang === 'ru' ? 'Автосалон люкс и спорткаров' : 'Luxury & Supercar Showroom'}
            </h3>
            {LUXURY_CARS.map((spec) => {
              const disabled =
                state.items.cars.length >= state.items.garageCapacity ||
                Money.lt(state.cash, spec.price);
              return (
                <div
                  key={spec.catalogId}
                  className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="relative h-40 w-full">
                    <AssetImage src={spec.imageUrl} fallbackSrc={spec.fallbackImageUrl} alt={spec.name} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold">
                          {lang === 'ru' ? spec.subtitleRu : spec.subtitleEn}
                        </div>
                        <div className="text-sm font-extrabold truncate">{spec.name}</div>
                      </div>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          if (state.buyLuxuryCar(spec.catalogId)) void triggerHaptic(haptics, 'success');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700/80 disabled:text-slate-300 text-slate-950 text-xs font-extrabold shrink-0 shadow-md active:scale-95 transition"
                      >
                        <MoneyText value={spec.price} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. АНГАР */}
      {section === 'hangar' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="text-xs">
              <span className="text-slate-500">{lang === 'ru' ? 'Мест в ангаре:' : 'Hangar:'}</span>{' '}
              <b className="tabular-nums">
                {state.items.aircrafts.length} / {state.items.hangarCapacity}
              </b>
            </div>
            <button
              type="button"
              disabled={Money.lt(state.cash, hangarExpandCost)}
              onClick={() => {
                if (state.expandHangar()) void triggerHaptic(haptics, 'medium');
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 disabled:opacity-40 text-white text-[11px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> 1 • <MoneyText value={hangarExpandCost} />
            </button>
          </div>

          {state.items.aircrafts.map((air) => {
            const ph = getItemPhoto(air.catalogId, air.imageUrl, air.fallbackImageUrl);
            return (
              <div
                key={air.id}
                className="p-2.5 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <AssetImage src={ph.src} fallbackSrc={ph.fallback} alt={air.name} className="w-16 h-12 rounded-xl shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{air.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {lang === 'ru' ? 'Продажа (75%): ' : 'Resale (75%): '}
                      <MoneyText value={Money.mulRatio(air.purchasePrice, air.resaleRatio)} />
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => state.sellLuxuryAircraft(air.id)}
                  className="p-2 rounded-xl bg-rose-500/15 text-rose-500 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}

          <div className="space-y-3">
            {LUXURY_AIRCRAFTS.map((spec) => {
              const disabled =
                state.items.aircrafts.length >= state.items.hangarCapacity ||
                Money.lt(state.cash, spec.price);
              return (
                <div
                  key={spec.catalogId}
                  className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="relative h-40 w-full">
                    <AssetImage src={spec.imageUrl} fallbackSrc={spec.fallbackImageUrl} alt={spec.name} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-sky-300 font-bold">
                          {lang === 'ru' ? spec.subtitleRu : spec.subtitleEn}
                        </div>
                        <div className="text-sm font-extrabold truncate">{spec.name}</div>
                      </div>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          if (state.buyLuxuryAircraft(spec.catalogId)) {
                            void triggerHaptic(haptics, 'success');
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-emerald-500 disabled:bg-slate-700/80 disabled:text-slate-300 text-slate-950 text-xs font-extrabold shrink-0 shadow-md"
                      >
                        <MoneyText value={spec.price} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. ЯХТЫ */}
      {section === 'yachts' && (
        <div className="space-y-3">
          {state.items.yachts.map((y) => {
            const dockedAt = state.items.islands.find((i) => i.dockedYachtIds.includes(y.id));
            const ph = getItemPhoto(y.catalogId, y.imageUrl, y.fallbackImageUrl);
            return (
              <div
                key={y.id}
                className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <AssetImage src={ph.src} fallbackSrc={ph.fallback} alt={y.name} className="w-16 h-12 rounded-xl shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{y.name}</div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {dockedAt
                        ? `${lang === 'ru' ? 'Пришвартована:' : 'Docked at:'} ${dockedAt.name}`
                        : lang === 'ru' ? 'В открытой марине' : 'In public marina'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => state.sellLuxuryYacht(y.id)}
                  className="p-2 rounded-xl bg-rose-500/15 text-rose-500 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}

          <div className="space-y-3">
            {LUXURY_YACHTS.map((spec) => (
              <div
                key={spec.catalogId}
                className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="relative h-40 w-full">
                  <AssetImage src={spec.imageUrl} fallbackSrc={spec.fallbackImageUrl} alt={spec.name} className="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">
                        {lang === 'ru' ? spec.subtitleRu : spec.subtitleEn}
                      </div>
                      <div className="text-sm font-extrabold truncate">{spec.name}</div>
                    </div>
                    <button
                      type="button"
                      disabled={Money.lt(state.cash, spec.price)}
                      onClick={() => {
                        if (state.buyLuxuryYacht(spec.catalogId)) void triggerHaptic(haptics, 'success');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500 disabled:bg-slate-700/80 disabled:text-slate-300 text-slate-950 text-xs font-extrabold shrink-0 shadow-md"
                    >
                      <MoneyText value={spec.price} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. ЧАСТНЫЕ ОСТРОВА */}
      {section === 'islands' && (
        <div className="space-y-3">
          {state.items.islands.map((isl) => {
            const ph = getItemPhoto(isl.catalogId, isl.imageUrl, isl.fallbackImageUrl);
            return (
              <div
                key={isl.id}
                className="rounded-3xl overflow-hidden bg-emerald-500/10 border border-emerald-500/35"
              >
                <div className="relative h-32 w-full">
                  <AssetImage src={ph.src} fallbackSrc={ph.fallback} alt={isl.name} className="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <div>
                      <div className="text-sm font-bold">{isl.name}</div>
                      <div className="text-[11px] opacity-85">
                        {lang === 'ru' ? 'Причал для яхт:' : 'Yacht pier:'} {isl.dockedYachtIds.length}/{isl.maxYachtSlots}
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDockIslandId(isl.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-cyan-500 text-slate-950 text-[11px] font-bold flex items-center gap-1"
                      >
                        <Anchor className="w-3.5 h-3.5" />
                        {lang === 'ru' ? 'Причал' : 'Dock'}
                      </button>
                      <button
                        type="button"
                        onClick={() => state.sellLuxuryIsland(isl.id)}
                        className="p-1.5 rounded-xl bg-rose-500/80 text-white"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="space-y-3">
            {LUXURY_ISLANDS.map((spec) => {
              const owned = state.items.islands.some((i) => i.catalogId === spec.catalogId);
              return (
                <div
                  key={spec.catalogId}
                  className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <div className="relative h-40 w-full">
                    <AssetImage src={spec.imageUrl} fallbackSrc={spec.fallbackImageUrl} alt={spec.nameRu} className="w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-teal-300 font-bold">
                          {lang === 'ru' ? spec.regionRu : spec.regionEn} • {spec.maxYachtSlots}{' '}
                          {lang === 'ru' ? 'причала' : 'docks'}
                        </div>
                        <div className="text-sm font-extrabold truncate">
                          {lang === 'ru' ? spec.nameRu : spec.nameEn}
                        </div>
                      </div>
                      {owned ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/90 text-slate-950 text-xs font-extrabold">
                          <CheckCircle2 className="w-4 h-4" /> OK
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={Money.lt(state.cash, spec.price)}
                          onClick={() => {
                            if (state.buyLuxuryIsland(spec.catalogId)) {
                              void triggerHaptic(haptics, 'success');
                            }
                          }}
                          className="px-3.5 py-2 rounded-xl bg-emerald-500 disabled:bg-slate-700/80 disabled:text-slate-300 text-slate-950 text-xs font-extrabold shrink-0"
                        >
                          <MoneyText value={spec.price} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. 6 КОЛЛЕКЦИЙ (С РЕАЛЬНЫМИ ФОТО) */}
      {section === 'collections' && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-1.5">
            {COLLECTION_CATEGORIES.map((cat) => {
              const total = COLLECTION_CATALOG.filter((i) => i.category === cat.id).length;
              const owned = state.items.collections[cat.id].length;
              const active = activeCollection === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCollection(cat.id)}
                  className={`p-2.5 rounded-2xl border text-left transition ${
                    active
                      ? 'bg-violet-600 border-violet-500 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="text-[11px] font-bold truncate">
                    {lang === 'ru' ? cat.nameRu : cat.nameEn}
                  </div>
                  <div className={`text-[10px] tabular-nums mt-0.5 ${active ? 'opacity-90' : 'text-slate-500'}`}>
                    {owned} / {total}
                  </div>
                </button>
              );
            })}
          </div>

          {(() => {
            const itemsInCat = COLLECTION_CATALOG.filter((i) => i.category === activeCollection);
            const ownedList = state.items.collections[activeCollection];
            const isNft = activeCollection === 'nft';

            return (
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>
                      {lang === 'ru' ? 'Собрано:' : 'Progress:'} {ownedList.length} / {itemsInCat.length}
                    </span>
                    {isNft && nftCoin && (
                      <span className="text-indigo-500 tabular-nums">
                        {nftCoin.ownedAmount.toLocaleString()} {nftCoin.symbol}
                      </span>
                    )}
                  </div>
                  <ProgressBar
                    progress={ownedList.length / Math.max(1, itemsInCat.length)}
                    colorClass={isNft ? 'bg-indigo-500' : 'bg-violet-500'}
                  />
                  {isNft && (
                    <p className="text-[11px] text-slate-500">
                      {lang === 'ru'
                        ? 'NFT покупаются за Ethereum (ETH) с криптобиржи и продаются обратно без дисконта (100%).'
                        : 'NFTs are bought with Ethereum (ETH) from Crypto Exchange and resell with 0% discount.'}
                    </p>
                  )}
                </div>

                {itemsInCat.map((spec) => {
                  const ownedItem = ownedList.find((o) => o.catalogId === spec.catalogId);
                  const canAfford = isNft
                    ? Boolean(nftCoin && spec.etrPrice && nftCoin.ownedAmount >= spec.etrPrice)
                    : Money.gte(state.cash, spec.priceUsd);

                  const approxNftUsd =
                    isNft && nftCoin && spec.etrPrice
                      ? Money.mulRatio(nftCoin.currentPrice, spec.etrPrice)
                      : Money.zero;

                  return (
                    <div
                      key={spec.catalogId}
                      className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                        ownedItem
                          ? 'bg-violet-500/10 border-violet-500/35'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <AssetImage
                          src={spec.imageUrl}
                          fallbackSrc={spec.fallbackImageUrl}
                          alt={spec.nameRu}
                          className="w-16 h-16 rounded-2xl shrink-0 border border-slate-200 dark:border-slate-700 shadow-sm"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold flex items-center gap-1">
                            {isNft && <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
                            <span className="truncate">
                              {lang === 'ru' ? spec.nameRu : spec.nameEn}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {spec.eraOrSeries}
                          </div>
                          {isNft && spec.etrPrice && (
                            <div className="text-[10px] text-indigo-500 font-medium">
                              ~<MoneyText value={approxNftUsd} />
                            </div>
                          )}
                        </div>
                      </div>

                      {ownedItem ? (
                        <button
                          type="button"
                          onClick={() => {
                            state.sellCollectionItem(activeCollection, ownedItem.id);
                            void triggerHaptic(haptics, 'light');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-500 text-[11px] font-bold shrink-0"
                        >
                          {isNft
                            ? `${lang === 'ru' ? 'Продать' : 'Sell'} 100%`
                            : `${lang === 'ru' ? 'Продать' : 'Sell'} 75%`}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => {
                            if (state.buyCollectionItem(spec.catalogId)) {
                              void triggerHaptic(haptics, 'success');
                            }
                          }}
                          className={`px-3 py-2 rounded-xl text-white text-xs font-bold disabled:opacity-35 shrink-0 ${
                            isNft ? 'bg-indigo-600' : 'bg-emerald-600'
                          }`}
                        >
                          {isNft ? (
                            <span className="tabular-nums">{spec.etrPrice?.toLocaleString()} ETH</span>
                          ) : (
                            <MoneyText value={spec.priceUsd} />
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* 6. РЕЗИДЕНЦИЯ */}
      {section === 'residence' && expandedOn && (
        <div className="space-y-3">
          {!state.expanded.residence.owned ? (
            <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-amber-500/35">
              <div className="relative h-40 w-full">
                <AssetImage src={PHOTO_ASSETS.re_beverly.src} fallbackSrc={PHOTO_ASSETS.re_beverly.fallback} alt="Residence" className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold">
                    <Crown className="w-4 h-4" /> Expanded Edition
                  </div>
                  <h3 className="text-lg font-extrabold">
                    {lang === 'ru' ? 'Загородная Резиденция' : 'Private Residence'}
                  </h3>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <p className="text-xs text-slate-500">
                  {lang === 'ru'
                    ? 'Открывает 3 защищённых хранилища для торговли Серебром, Золотом и Алмазами с квестами разблокировки.'
                    : 'Unlocks 3 vaults for Silver, Gold and Diamonds with milestone quests.'}
                </p>
                <button
                  type="button"
                  disabled={Money.lt(state.cash, RESIDENCE_PURCHASE_COST)}
                  onClick={() => {
                    if (state.buyResidence()) void triggerHaptic(haptics, 'success');
                  }}
                  className="w-full py-3 rounded-2xl bg-amber-500 disabled:opacity-40 text-slate-950 font-bold text-sm"
                >
                  {lang === 'ru' ? 'Купить Резиденцию за ' : 'Buy Residence for '}
                  <MoneyText value={RESIDENCE_PURCHASE_COST} />
                </button>
              </div>
            </div>
          ) : (
            (
              [
                { key: 'silver', nameRu: 'Хранилище Серебра', nameEn: 'Silver Vault', questRu: 'Квест: собрать 5 автомобилей в гараже', questEn: 'Quest: own 5 cars in garage' },
                { key: 'gold', nameRu: 'Хранилище Золота', nameEn: 'Gold Vault', questRu: 'Квест: выиграть Мировую Суперлигу в Футбольном клубе', questEn: 'Quest: win World Super League in Football Club' },
                { key: 'diamonds', nameRu: 'Хранилище Алмазов', nameEn: 'Diamonds Vault', questRu: 'Квест: развить Нефтегазовую компанию до 63 стадии', questEn: 'Quest: max Oil & Gas to stage 63' },
              ] as const
            ).map((meta) => {
              const v = state.expanded.residence[meta.key];
              return (
                <div
                  key={meta.key}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold">
                      {lang === 'ru' ? meta.nameRu : meta.nameEn}
                    </div>
                    <MoneyText value={v.currentPricePerKg} suffix="/кг" className="text-xs font-bold text-amber-500" />
                  </div>

                  {!v.unlocked ? (
                    <div className="space-y-2">
                      <p className="text-[11px] text-slate-500">
                        {lang === 'ru' ? meta.questRu : meta.questEn}
                      </p>
                      <button
                        type="button"
                        onClick={() => state.unlockResidenceVault(meta.key)}
                        className="w-full py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-600 dark:text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        {lang === 'ru' ? 'Проверить и открыть хранилище' : 'Verify & Unlock Vault'}
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-[11px] text-slate-500 tabular-nums">
                        {lang === 'ru' ? 'Заполнено:' : 'Stored:'} <b>{v.storedKg} / {v.capacityKg} кг</b>
                      </div>
                      <ProgressBar progress={v.storedKg / v.capacityKg} colorClass="bg-amber-500" heightClass="h-1.5" />
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => state.tradeResidenceVault(meta.key, 'buy', 10)}
                          className="py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                        >
                          {lang === 'ru' ? 'Купить 10 кг' : 'Buy 10 kg'}
                        </button>
                        <button
                          type="button"
                          onClick={() => state.tradeResidenceVault(meta.key, 'sell', 10)}
                          className="py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
                        >
                          {lang === 'ru' ? 'Продать 10 кг' : 'Sell 10 kg'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      <SheetModal
        open={dockIsland !== null}
        title={dockIsland ? `${lang === 'ru' ? 'Причал:' : 'Dock:'} ${dockIsland.name}` : ''}
        onClose={() => setDockIslandId(null)}
      >
        {dockIsland && (
          <div className="space-y-3">
            <div className="text-xs text-slate-500">
              {lang === 'ru' ? 'Занято мест:' : 'Occupied docks:'}{' '}
              <b>
                {dockIsland.dockedYachtIds.length} / {dockIsland.maxYachtSlots}
              </b>
            </div>

            {state.items.yachts.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                {lang === 'ru' ? 'Сначала купите яхту в разделе «Яхты».' : 'Buy a yacht first.'}
              </p>
            ) : (
              state.items.yachts.map((y) => {
                const isHere = dockIsland.dockedYachtIds.includes(y.id);
                return (
                  <div
                    key={y.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between"
                  >
                    <span className="text-xs font-bold">{y.name}</span>
                    {isHere ? (
                      <button
                        type="button"
                        onClick={() => state.undockYachtFromIsland(dockIsland.id, y.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-500 text-[11px] font-bold"
                      >
                        {lang === 'ru' ? 'Отшвартовать' : 'Undock'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={dockIsland.dockedYachtIds.length >= dockIsland.maxYachtSlots}
                        onClick={() => state.dockYachtAtIsland(dockIsland.id, y.id)}
                        className="px-3 py-1.5 rounded-xl bg-cyan-600 disabled:opacity-40 text-white text-[11px] font-bold"
                      >
                        {lang === 'ru' ? 'Пришвартовать' : 'Dock Here'}
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </SheetModal>
    </div>
  );
};
