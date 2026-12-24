// src/features/business/BusinessSharedUi.tsx
import React, { useState } from 'react';
import { Check, FastForward, Flame, Pencil, Trash2 } from 'lucide-react';
import { Money } from '../../core/bigMoney';
import { calculateBusinessHourlyNet } from '../../core/engine';
import { triggerHaptic } from '../../core/haptics';
import { useGameStore } from '../../store/gameStore';
import type { BusinessEntity } from '../../types/game';
import { BUSINESS_MEDIA } from '../../data/media';
import { AssetImage } from '../../components/ui/AssetImage';
import { MoneyText } from '../../components/ui/MoneyText';

export function formatCountdown(endsAt: number, nowMs: number): string {
  const sec = Math.max(0, Math.ceil((endsAt - nowMs) / 1000));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}ч ${String(m).padStart(2, '0')}м`;
  if (m > 0) return `${m}м ${String(s).padStart(2, '0')}с`;
  return `${s}с`;
}

interface BusinessManageHeaderProps {
  business: BusinessEntity;
  nowMs: number;
  hasActiveTimer: boolean;
  onSold: () => void;
}

export const BusinessManageHeader: React.FC<BusinessManageHeaderProps> = ({
  business,
  nowMs,
  hasActiveTimer,
  onSold,
}) => {
  const state = useGameStore();
  const lang = state.settings.language;
  const haptics = state.settings.hapticsEnabled;

  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(business.name);
  const [confirmSell, setConfirmSell] = useState(false);

  const hourlyNet = calculateBusinessHourlyNet(business, nowMs);
  const isBoosted = business.incomeBoostUntil > nowMs;
  const sellRefund = Money.pct(business.totalInvested, 60);
  const heroMedia = BUSINESS_MEDIA[business.type];

  return (
    <div className="space-y-3 pb-3 border-b border-slate-200 dark:border-slate-800">
      <div className="relative h-28 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
        <AssetImage
          src={heroMedia?.src}
          fallbackSrc={heroMedia?.fallback}
          alt={business.name}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-wider opacity-80">
              {lang === 'ru' ? 'Всего заработано' : 'Total earned'}
            </div>
            <MoneyText value={business.totalEarned} className="text-sm font-extrabold" />
          </div>
          <div className="text-right shrink-0 bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-xl">
            <MoneyText value={hourlyNet} showSign colorBySign suffix="/ч" className="text-xs font-extrabold" />
          </div>
        </div>
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                maxLength={32}
                autoFocus
                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => {
                  state.renameBusiness(business.id, nameDraft);
                  setEditing(false);
                }}
                className="p-1.5 rounded-xl bg-emerald-600 text-white"
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setNameDraft(business.name);
                setEditing(true);
              }}
              className="inline-flex items-center gap-1.5 text-left group"
            >
              <span className="text-base font-bold truncate">{business.name}</span>
              <Pencil className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 shrink-0" />
            </button>
          )}
          <div className="text-[11px] text-slate-500 mt-0.5">
            {lang === 'ru' ? 'Всего заработано: ' : 'Total earned: '}
            <MoneyText value={business.totalEarned} className="font-semibold text-slate-700 dark:text-slate-300" />
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-[10px] uppercase text-slate-400">
            {lang === 'ru' ? 'Поток/ч' : 'Hourly'}
          </div>
          <MoneyText value={hourlyNet} showSign colorBySign suffix="/ч" className="text-sm font-extrabold" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {Money.gt(hourlyNet, Money.zero) && (
          <button
            type="button"
            disabled={isBoosted}
            onClick={() => {
              state.boostBusinessIncome(business.id, 1.5, 1800);
              void triggerHaptic(haptics, 'success');
            }}
            className="flex-1 py-2 px-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold flex items-center justify-center gap-1.5 disabled:opacity-65"
          >
            <Flame className="w-3.5 h-3.5" />
            {isBoosted
              ? `x${business.incomeBoostMultiplier} (${formatCountdown(business.incomeBoostUntil, nowMs)})`
              : lang === 'ru'
                ? 'Буст x1.5 (30 мин)'
                : 'Boost x1.5 (30m)'}
          </button>
        )}

        {hasActiveTimer && (
          <button
            type="button"
            onClick={() => {
              state.accelerateBusinessTimers(business.id, 0.35);
              void triggerHaptic(haptics, 'medium');
            }}
            className="flex-1 py-2 px-3 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold flex items-center justify-center gap-1.5 active:scale-95"
          >
            <FastForward className="w-3.5 h-3.5" />
            {lang === 'ru' ? 'Ускорить -35%' : 'Speed Up -35%'}
          </button>
        )}

        {!confirmSell ? (
          <button
            type="button"
            onClick={() => setConfirmSell(true)}
            className="py-2 px-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-500 text-[11px] font-bold flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {lang === 'ru' ? 'Продать' : 'Sell'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (state.sellBusiness(business.id)) {
                void triggerHaptic(haptics, 'medium');
                onSold();
              }
            }}
            className="py-2 px-3 rounded-xl bg-rose-600 text-white text-[11px] font-bold"
          >
            {lang === 'ru' ? 'Точно? +' : 'Confirm? +'}
            <MoneyText value={sellRefund} />
          </button>
        )}
      </div>
    </div>
  );
};
