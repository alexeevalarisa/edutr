"use client";

import { useState, useEffect } from "react";
import { Sparkles, Quote, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import type { ContentPlan } from "@/lib/types";

interface ContentPlanTabProps {
  data: ContentPlan[] | undefined;
  isLoading: boolean;
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    easy: { label: "Легко", cls: "bg-emerald-50 text-emerald-700" },
    medium: { label: "Средне", cls: "bg-amber-50 text-amber-700" },
    hard: { label: "Сложно", cls: "bg-red-50 text-red-600" },
  };
  const d = map[difficulty] || map.easy;
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${d.cls}`}>
      {d.label}
    </span>
  );
}

export function ContentPlanTab({ data, isLoading }: ContentPlanTabProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  if (isLoading || !data) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="border border-border bg-card shadow-sm">
            <CardHeader>
              <Skeleton className="h-5 w-48" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-10 w-32" />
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
          <p className="text-sm text-muted-foreground">Нет контент-планов</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {data.map((plan, index) => (
        <Card
          key={index}
          className="border border-border bg-card shadow-sm"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-[15px] font-bold leading-snug text-foreground">
                {plan.title}
              </CardTitle>
              <span className="shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                #{index + 1}
              </span>
            </div>
            {/* Meta row: platform, difficulty, views */}
            <div className="flex flex-wrap items-center gap-2 pt-2">

              {plan.difficulty && <DifficultyBadge difficulty={plan.difficulty} />}
              {plan.estimated_views && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                  <Eye className="h-2.5 w-2.5" />
                  {plan.estimated_views} просмотров
                </span>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Hook Script */}
            <div className="rounded-lg border border-border bg-muted/40 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Хук-скрипт
                </span>
              </div>
              <p className="text-[13px] font-medium leading-relaxed text-foreground">
                {plan.hook_script}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Призыв к действию
                </span>
                <p className="mt-1 text-[13px] font-medium italic text-foreground">
                  {plan.cta}
                </p>
              </div>
            </div>

            {/* Script Outline Accordion */}
            {plan.script_outline && mounted ? (
              <Accordion type="single" collapsible>
                <AccordionItem value="outline" className="border-0">
                  <AccordionTrigger className="rounded-lg border border-border px-4 py-2.5 text-[13px] font-medium text-foreground hover:bg-muted/50 hover:no-underline">
                    Подробный сценарий
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pt-3">
                    <p className="whitespace-pre-line text-[13px] leading-relaxed text-muted-foreground">
                      {plan.script_outline}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : plan.script_outline ? (
              <div className="rounded-lg border border-border px-4 py-2.5 text-[13px] font-medium text-foreground">
                Подробный сценарий
              </div>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
