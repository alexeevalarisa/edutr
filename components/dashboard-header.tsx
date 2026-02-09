"use client";

import { useState, useEffect } from "react";
import { RefreshCw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  onRefresh: () => void;
  isLoading: boolean;
  lastUpdated: number | null;
  scanningPhase: string | null;
}

export function DashboardHeader({
  onRefresh,
  isLoading,
  lastUpdated,
  scanningPhase,
}: DashboardHeaderProps) {
  const [formattedTime, setFormattedTime] = useState("");

  useEffect(() => {
    if (!lastUpdated) {
      setFormattedTime("");
      return;
    }
    setFormattedTime(
      new Date(lastUpdated).toLocaleString("ru-RU", {
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
      }),
    );
  }, [lastUpdated]);

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl text-balance">
          EdTech Тренды
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {"Образование и технологии"}
          {formattedTime && (
            <>
              <span className="text-border">{"  /  "}</span>
              <span>{"Обновлено: "}{formattedTime}</span>
            </>
          )}
        </p>
      </div>
      <Button
        onClick={onRefresh}
        disabled={isLoading}
        size="sm"
        className="gap-2 bg-primary text-primary-foreground shadow-sm"
      >
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5" />
        ) : (
          <RefreshCw className="h-3.5 w-3.5" />
        )}
        {isLoading ? (scanningPhase ? "Сканирование..." : "Обновление...") : "Обновить"}
      </Button>
    </header>
  );
}
