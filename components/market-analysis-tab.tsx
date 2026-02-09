"use client";

import { Users, Megaphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { MarketAnalysis } from "@/lib/types";

interface MarketAnalysisTabProps {
  data: MarketAnalysis[] | undefined;
  isLoading: boolean;
}

function StatusPill({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  let classes =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold";

  if (normalized.includes("растущ") || normalized.includes("рост")) {
    classes += " bg-emerald-50 text-emerald-700";
  } else if (normalized.includes("пик") || normalized.includes("на пике")) {
    classes += " bg-amber-50 text-amber-700";
  } else if (normalized.includes("спад") || normalized.includes("убыва")) {
    classes += " bg-red-50 text-red-600";
  } else {
    classes += " bg-sky-50 text-sky-700";
  }

  return <span className={classes}>{status}</span>;
}



export function MarketAnalysisTab({
  data,
  isLoading,
}: MarketAnalysisTabProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card
            key={i}
            className="border border-border bg-card shadow-sm"
          >
            <CardHeader>
              <Skeleton className="h-5 w-40" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="border border-border bg-card shadow-sm">
        <CardContent className="flex items-center justify-center py-12">
          <p className="text-sm text-muted-foreground">
            Нет данных для отображения
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {data.map((item, index) => (
        <Card
          key={index}
          className="border border-border bg-card shadow-sm"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-[15px] font-bold leading-snug text-foreground">
                {item.topic}
              </CardTitle>
              <StatusPill status={item.trend_status} />
            </div>

          </CardHeader>
          <CardContent className="space-y-4">
            {/* Virality score with thick gradient bar */}
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Виральность
                </span>
                <span className="text-lg font-extrabold text-foreground">
                  {item.virality_score}
                  <span className="text-xs font-medium text-muted-foreground">
                    /10
                  </span>
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${(item.virality_score / 10) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Pain point */}
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                Проблема аудитории
              </p>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {item.audience_pain}
              </p>
            </div>

            {/* Target Audience */}
            {item.target_audience && (
              <div className="flex items-start gap-2 rounded-lg border border-border bg-muted/30 p-3">
                <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Целевая аудитория
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-foreground">
                    {item.target_audience}
                  </p>
                </div>
              </div>
            )}

            {/* Engagement Tip */}
            {item.engagement_tip && (
              <div className="flex items-start gap-2 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3">
                <Megaphone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-primary/70">
                    Совет для вовлечения
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-foreground">
                    {item.engagement_tip}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
