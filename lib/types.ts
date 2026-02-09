export interface MarketAnalysis {
  topic: string;
  virality_score: number;
  audience_pain: string;
  trend_status: string;
  target_audience: string;
  platform: string;
  engagement_tip: string;
}

export interface KillerHook {
  phrase: string;
  category: string;
}

export interface ContentPlan {
  title: string;
  hook_script: string;
  script_outline: string;
  cta: string;
  video_url?: string;
  platform: string;
  difficulty: "easy" | "medium" | "hard";
  estimated_views: string;
}

export interface TrendData {
  deep_market_analysis: MarketAnalysis[];
  killer_hooks_analytics: KillerHook[];
  actionable_content_plan: ContentPlan[];
}
