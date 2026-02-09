"use client";

import { useState, useEffect, useCallback } from "react";
import type { TrendData } from "@/lib/types";
import {
  TREND_THEMES,
  HOOK_POOL,
  ANALYSIS_POOL,
  CONTENT_PLAN_POOL,
  type TrendTheme,
  type HookPhrase,
  type AnalysisItem,
  type ContentPlanItem,
} from "@/lib/trend-data-pool";

const STORAGE_KEY = "edtech-daily-data";

export interface DailyTrend {
  title: string;
  virality_score: number;
  why_it_works: string;
  video_script_30s: string;
  key_insight: string;
  recommended_format: string;
  best_time_to_post: string;
}

export interface FullTrendPayload {
  daily_trend: DailyTrend;
  deep_market_analysis: TrendData["deep_market_analysis"];
  killer_hooks_analytics: TrendData["killer_hooks_analytics"];
  actionable_content_plan: TrendData["actionable_content_plan"];
}

interface StoredPayload {
  timestamp: number;
  data: FullTrendPayload;
}

/* ── helpers: shuffle + sample without repeats ── */
function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample<T>(pool: T[], n: number): T[] {
  return shuffled(pool).slice(0, n);
}

function trendToDailyTrend(t: TrendTheme): DailyTrend {
  return {
    title: t.title,
    virality_score: t.virality_score,
    why_it_works: t.why_it_works,
    video_script_30s: t.video_script_30s,
    key_insight: t.key_insight,
    recommended_format: t.recommended_format,
    best_time_to_post: t.best_time_to_post,
  };
}

function toMarketAnalysis(
  items: AnalysisItem[]
): TrendData["deep_market_analysis"] {
  return items.map((a) => ({
    topic: a.topic,
    virality_score: a.virality_score,
    audience_pain: a.audience_pain,
    trend_status: a.trend_status,
    target_audience: a.target_audience,
    platform: a.platform,
    engagement_tip: a.engagement_tip,
  }));
}

function toHooks(items: HookPhrase[]): TrendData["killer_hooks_analytics"] {
  return items.map((h) => ({ phrase: h.phrase, category: h.category }));
}

function toContentPlan(
  items: ContentPlanItem[]
): TrendData["actionable_content_plan"] {
  return items.map((c) => ({
    title: c.title,
    hook_script: c.hook_script,
    script_outline: c.script_outline,
    cta: c.cta,
    platform: c.platform,
    difficulty: c.difficulty as "easy" | "medium" | "hard",
    estimated_views: c.estimated_views,
  }));
}

/**
 * Assemble a unique FullTrendPayload by randomly picking 1 of 200 trend
 * themes and sampling from the hooks / analysis / content-plan pools.
 * Every call yields a fresh, unique combination.
 */
function pickRandom(): FullTrendPayload {
  const theme = sample(TREND_THEMES, 1)[0];
  return {
    daily_trend: trendToDailyTrend(theme),
    deep_market_analysis: toMarketAnalysis(
      sample(ANALYSIS_POOL, 4 + Math.floor(Math.random() * 2))
    ),
    killer_hooks_analytics: toHooks(
      sample(HOOK_POOL, 6 + Math.floor(Math.random() * 4))
    ),
    actionable_content_plan: toContentPlan(
      sample(CONTENT_PLAN_POOL, 3 + Math.floor(Math.random() * 2))
    ),
  };
}

function getStored(): StoredPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredPayload;
  } catch {
    return null;
  }
}

function store(data: FullTrendPayload): number {
  const timestamp = Date.now();
  if (typeof window !== "undefined") {
    const payload: StoredPayload = { timestamp, data };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }
  return timestamp;
}

export type DailyTrendStatus = "loading" | "ready" | "error";

const SCAN_PHASES = [
  "Подключение к источникам данных...",
  "Сканирование TikTok...",
  "Сканирование VK Клипов...",
  "Сканирование Rutube...",
  "Анализ вирусных паттернов...",
  "Оценка потенциала трендов...",
  "Генерация контент-стратегии...",
  "Формирование отчёта...",
];

export function useDailyTrend() {
  const [payload, setPayload] = useState<FullTrendPayload | null>(null);
  const [status, setStatus] = useState<DailyTrendStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [scanningPhase, setScanningPhase] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    const stored = getStored();
    if (stored) {
      setPayload(stored.data);
      setLastUpdated(stored.timestamp);
      setStatus("ready");
    } else {
      // First visit: run the scanning simulation
      runScanSimulation((data, ts) => {
        setPayload(data);
        setLastUpdated(ts);
        setStatus("ready");
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function runScanSimulation(onComplete: (data: FullTrendPayload, ts: number) => void) {
    setStatus("loading");
    setError(null);
    setScanProgress(0);
    setScanningPhase(SCAN_PHASES[0]);

    let phase = 0;
    const totalPhases = SCAN_PHASES.length;
    const phaseInterval = setInterval(() => {
      phase++;
      if (phase < totalPhases) {
        setScanningPhase(SCAN_PHASES[phase]);
        setScanProgress(Math.round(((phase + 1) / totalPhases) * 100));
      } else {
        clearInterval(phaseInterval);
        const data = pickRandom();
        const ts = store(data);
        setScanningPhase(null);
        setScanProgress(100);
        onComplete(data, ts);
      }
    }, 800 + Math.floor(Math.random() * 400));
  }

  const forceRefresh = useCallback(() => {
    runScanSimulation((data, ts) => {
      setPayload(data);
      setLastUpdated(ts);
      setStatus("ready");
    });
  }, []);

  const trend: DailyTrend | null = payload?.daily_trend ?? null;
  const trendData: TrendData | null = payload
    ? {
        deep_market_analysis: payload.deep_market_analysis ?? [],
        killer_hooks_analytics: payload.killer_hooks_analytics ?? [],
        actionable_content_plan: payload.actionable_content_plan ?? [],
      }
    : null;

  return {
    trend,
    trendData,
    status,
    error,
    lastUpdated,
    forceRefresh,
    isLoading: status === "loading",
    scanningPhase,
    scanProgress,
  };
}
