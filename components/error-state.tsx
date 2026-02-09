"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  onRetry: () => void;
}

export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="max-w-sm border border-border bg-card shadow-sm">
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
            <AlertCircle className="h-6 w-6 text-red-500" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">
              Ошибка загрузки
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              Не удалось получить данные. Проверьте подключение и попробуйте
              снова.
            </p>
          </div>
          <Button
            onClick={onRetry}
            size="sm"
            className="gap-2 bg-primary text-primary-foreground shadow-sm"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Повторить
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
