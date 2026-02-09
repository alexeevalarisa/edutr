"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { MarketAnalysis } from "@/lib/types";

interface ViralityChartProps {
  data: MarketAnalysis[] | undefined;
  isLoading: boolean;
}

function getBarColor(score: number): string {
  if (score >= 9) return "hsl(345, 82%, 55%)";
  if (score >= 7) return "hsl(280, 65%, 58%)";
  if (score >= 5) return "hsl(210, 70%, 55%)";
  return "hsl(220, 14%, 70%)";
}

export function ViralityChart({ data, isLoading }: ViralityChartProps) {
  if (isLoading || !data || data.length === 0) {
    return (
      <Card className="border border-border bg-card shadow-sm">
        <CardContent className="p-6">
          <Skeleton className="h-5 w-48 mb-4" />
          <Skeleton className="h-[220px] w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  const chartData = data
    .map((item) => ({
      name: item.topic.length > 28 ? `${item.topic.slice(0, 28)}...` : item.topic,
      fullName: item.topic,
      score: item.virality_score,
      status: item.trend_status,
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <Card className="border border-border bg-card shadow-sm">
      <CardContent className="p-6">
        <h3 className="mb-1 text-[15px] font-bold text-foreground">
          Рейтинг виральности
        </h3>
        <p className="mb-5 text-[12px] text-muted-foreground">
          Сравнение потенциала виральности всех трендов
        </p>
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 12, bottom: 0, left: 4 }}
              barSize={20}
            >
              <CartesianGrid
                horizontal={false}
                strokeDasharray="3 3"
                stroke="hsl(220, 13%, 91%)"
              />
              <XAxis
                type="number"
                domain={[0, 10]}
                tickCount={6}
                tick={{ fontSize: 11, fill: "hsl(220, 9%, 46%)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={160}
                tick={{ fontSize: 11, fill: "hsl(220, 9%, 46%)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "hsla(220, 14%, 96%, 0.5)" }}
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px hsla(0,0%,0%,0.08)",
                  fontSize: 12,
                  padding: "8px 12px",
                }}
                formatter={(value: number) => [`${value}/10`, "Виральность"]}
                labelFormatter={(label: string, payload) => {
                  if (payload?.[0]?.payload?.fullName) {
                    return payload[0].payload.fullName;
                  }
                  return label;
                }}
              />
              <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={getBarColor(entry.score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
