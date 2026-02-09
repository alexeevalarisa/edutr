"use client";

import { TrendingUp, Flame, Zap, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { TrendData } from "@/lib/types";

interface OverviewCardsProps {
  data: TrendData | undefined;
  isLoading: boolean;
}

export function OverviewCards({ data, isLoading }: OverviewCardsProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card p-5 sm:p-6">
            <Skeleton className="mb-4 h-4 w-20" />
            <Skeleton className="h-9 w-16" />
          </div>
        ))}
      </div>
    );
  }

  const analysis = data.deep_market_analysis || [];
  const hooks = data.killer_hooks_analytics || [];
  const plans = data.actionable_content_plan || [];

  const avgVirality =
    analysis.length > 0
      ? (
          analysis.reduce((sum, item) => sum + (item.virality_score || 0), 0) /
          analysis.length
        ).toFixed(1)
      : "0";

  const topTrend =
    analysis.length > 0
      ? analysis.reduce((best, item) =>
          (item.virality_score || 0) > (best.virality_score || 0) ? item : best,
        )
      : null;

  const cards = [
    {
      label: "Балл виральности",
      value: avgVirality,
      suffix: "/ 10",
      icon: TrendingUp,
      iconColor: "text-rose-500",
    },
    {
      label: "Топ тренд",
      value: topTrend?.topic || "\u2014",
      suffix: "",
      icon: Flame,
      iconColor: "text-sky-500",
      isText: true,
    },
    {
      label: "Цепляющих фраз",
      value: String(hooks.length),
      suffix: "",
      icon: Zap,
      iconColor: "text-amber-500",
    },
    {
      label: "Контент-идей",
      value: String(plans.length),
      suffix: "",
      icon: FileText,
      iconColor: "text-teal-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex flex-col justify-between bg-card p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center gap-2">
            <card.icon className={`h-4 w-4 ${card.iconColor}`} />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {card.label}
            </span>
          </div>
          {card.isText ? (
            <p className="text-sm font-bold leading-snug text-foreground line-clamp-2">
              {card.value}
            </p>
          ) : (
            <p className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {card.value}
              {card.suffix && (
                <span className="ml-1.5 text-sm font-medium text-muted-foreground">
                  {card.suffix}
                </span>
              )}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
