"use client";

import { useState, useEffect } from "react";
import { RefreshCw, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import type { DailyTrend, DailyTrendStatus } from "@/hooks/use-daily-trend";

interface DailyTrendCardProps {
  trend: DailyTrend | null;
  status: DailyTrendStatus;
  error: string | null;
  onForceRefresh: () => void;
  isLoading: boolean;
  scanningPhase: string | null;
  scanProgress: number;
}

export function DailyTrendCard({
  trend,
  status,
  error,
  onForceRefresh,
  isLoading,
  scanningPhase,
  scanProgress,
}: DailyTrendCardProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Loading / scanning state (no cached data yet, or refreshing)
  if (status === "loading" && !trend) {
    return (
      <Card className="overflow-hidden border border-border bg-card shadow-sm">
        <CardContent className="p-0">
          <div className="bg-primary px-6 py-3">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-primary-foreground/90">
              Сканирование трендов
            </span>
          </div>
          <div className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-[13px] font-medium text-foreground">
                {scanningPhase || "Запуск сканирования..."}
              </span>
            </div>
            <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              Анализ 200+ источников... {scanProgress}%
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Error state (no cached data to fall back to)
  if (status === "error" && !trend) {
    return (
      <Card className="border border-border bg-card shadow-sm">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
            <AlertCircle className="h-5 w-5 text-red-500" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">
              Ошибка генерации
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
              {error || "Не удалось сгенерировать тренд."}
            </p>
          </div>
          <Button
            onClick={onForceRefresh}
            variant="outline"
            size="sm"
            className="gap-1.5 text-[13px] bg-transparent"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Повторить
          </Button>
        </CardContent>
      </Card>
    );
  }

  // No trend at all
  if (!trend) return null;

  return (
    <Card className="overflow-hidden border border-border bg-card shadow-sm">
      <CardContent className="p-0">
        {/* Header strip */}
        <div className="flex items-center justify-between bg-primary px-6 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-primary-foreground/90">
            Тренд дня
          </span>
          <button
            onClick={onForceRefresh}
            disabled={isLoading}
            className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-primary-foreground/70 disabled:opacity-50"
            title="Сгенерировать заново"
          >
            <RefreshCw
              className="h-3 w-3"
            />
            {isLoading && scanningPhase && (
              <span className="text-primary-foreground/70 max-w-[200px] truncate">{scanningPhase}</span>
            )}
          </button>
        </div>

        <div className="p-6">
          {/* Title + Score */}
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-extrabold leading-snug text-foreground">
              {trend.title}
            </h3>
            <div className="flex shrink-0 flex-col items-center">
              <span className="text-2xl font-extrabold text-foreground">
                {trend.virality_score}
              </span>
              <span className="text-[10px] font-medium text-muted-foreground">
                /10
              </span>
            </div>
          </div>

          {/* Virality bar */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{
                width: `${(trend.virality_score / 10) * 100}%`,
              }}
            />
          </div>

          {/* Why it works */}
          <div className="mt-4">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Почему это работает
            </p>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              {trend.why_it_works}
            </p>
          </div>

          {/* Script Accordion -- deferred to avoid Radix hydration mismatch */}
          {mounted ? (
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="script" className="border-0">
                <AccordionTrigger className="rounded-lg border border-border px-4 py-2.5 text-[13px] font-medium text-foreground hover:bg-muted/50 hover:no-underline">
                  Сценарий на 30 секунд
                </AccordionTrigger>
                <AccordionContent className="px-4 pt-3">
                  <p className="whitespace-pre-line text-[13px] leading-relaxed text-muted-foreground">
                    {trend.video_script_30s}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ) : (
            <div className="mt-4">
              <div className="rounded-lg border border-border px-4 py-2.5 text-[13px] font-medium text-foreground">
                Сценарий на 30 секунд
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
