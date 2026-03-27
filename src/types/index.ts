export type Category =
  | 'execution'
  | 'development'
  | 'ai_learning'
  | 'portfolio'
  | 'marketing'
  | 'outreach'
  | 'productivity'
  | 'content'
  | 'weekly'
  | 'master'
  | 'revenue'
  | 'general';

export interface Activity {
  id: string;
  user_id: string;
  date: string;
  category: Category;
  type: string;
  value: number;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface ActivityInput {
  date: string;
  category: Category;
  type: string;
  value: number;
  notes?: string;
}

export interface WeeklySchedule {
  id: string;
  user_id: string;
  day_of_week: number;
  day_name: string;
  focus_domain: string;
  intensity: number;
  intensity_label: string;
  deep_work_blocks: string;
  deliverable: string;
  output_metric: string;
  tools: string;
  tags: string[];
  objective: string;
  color: string;
}

export interface DailyBlock {
  id: string;
  user_id: string;
  start_time: string;
  activity: string;
  intensity: string;
  width_pct: number;
  gradient: string;
  sort_order: number;
}

export interface RoadmapPhase {
  id: string;
  user_id: string;
  phase_number: number;
  title: string;
  day_range: string;
  domain: string;
  milestones: string[];
  color: string;
}

export interface KpiTarget {
  id: string;
  user_id: string;
  domain: string;
  metric_name: string;
  weekly_target: string;
  ninety_day_goal: string;
  current_value: number;
  target_value: number;
  unit: string;
}

export interface ProductRule {
  id: string;
  user_id: string;
  rule_code: string;
  title: string;
  description: string;
  sort_order: number;
}

export interface WeeklyReview {
  id: string;
  user_id: string;
  week_start: string;
  what_built: string;
  what_learned: string;
  what_posted: string;
  what_improved: string;
  kpi_snapshot: Record<string, unknown>;
  next_week_focus: string;
}

export interface DashboardMetrics {
  totalFeatures: number;
  totalVideos: number;
  totalPosts: number;
  totalAiTopics: number;
  deepWorkHours: number;
  bugsFixed: number;
  leadsGenerated: number;
  aiExperiments: number;
  revenue: number;
  betaUsers: number;
  commits: number;
  learningMins: number;
  streak: number;
  // Dynamic Scores
  executionScore: number;
  growthScore: number;
  masterScore: number;
  weeklyVelocity: number;
  // Trends
  weeklyTrends: {
    features: number;
    videos: number;
    posts: number;
    aiTopics: number;
  };
}

export interface WeeklyData {
  day: string;
  dayName: string;
  count: number;
  date: string;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  color: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

export const CATEGORY_CONFIG: Record<Category, { color: string; icon: string; label: string }> = {
  execution: { color: '#4F8FFF', icon: '⚡', label: 'Execution' },
  development: { color: '#00E5FF', icon: '💻', label: 'Development' },
  ai_learning: { color: '#F59E0B', icon: '🤖', label: 'AI Learning' },
  portfolio: { color: '#7C3AED', icon: '🎬', label: 'Portfolio' },
  marketing: { color: '#10B981', icon: '📣', label: 'Marketing' },
  outreach: { color: '#EC4899', icon: '🚀', label: 'Outreach' },
  productivity: { color: '#6366F1', icon: '🧩', label: 'Productivity' },
  content: { color: '#F472B6', icon: '🎥', label: 'Content' },
  weekly: { color: '#2dd4bf', icon: '📈', label: 'Weekly' },
  master: { color: '#fbbf24', icon: '🏆', label: 'Master' },
  revenue: { color: '#EF4444', icon: '💰', label: 'Revenue' },
  general: { color: '#06B6D4', icon: '🛡️', label: 'Strategic' },
};

export const TYPE_LABELS: Record<string, Record<string, string>> = {
  execution: {
    deep_work: 'Deep Work Hrs',
    tasks: 'Tasks Done',
    planning: 'Daily Planning',
    no_distraction: 'No Distraction',
    shutdown: 'Shutdown Routine'
  },
  development: {
    feature: 'Feature Built',
    ui_screen: 'UI Screen',
    bug: 'Bug Fixed',
    module: 'System Module',
    commit: 'Dev Session/Commit'
  },
  ai_learning: {
    topic: 'AI Topic Learned',
    experiment: 'RAG Experiment',
    automation: 'Automation Built',
    learning_hrs: 'Learning Hrs',
    notes: 'Notes Written'
  },
  portfolio: {
    video: 'Portfolio Video',
    showreel: 'Showreel Update',
    practice: 'Practice Hrs',
    case_study: 'Case Study',
    samples: 'Samples Created'
  },
  marketing: {
    post: 'Post Published',
    dev_post: 'Dev Progress Post',
    edu_post: 'Educational Post',
    founder_post: 'Founder Post',
    replies: 'Engagement Replies'
  },
  outreach: {
    dm: 'DMs Sent',
    email: 'Emails Sent',
    chat: 'Convo Started',
    lead: 'Lead Generated',
    ident: 'Potential Client'
  },
  productivity: {
    sessions: 'Deep Work Sessions',
    switches: 'Context Switches',
    focus_score: 'Focus Score',
    routine: 'Routine %',
    review: 'Weekly Review'
  },
  content: {
    short: 'Short Video',
    explainer: 'SaaS Explainer',
    showcase: 'Editing Showcase',
    ai_content: 'AI Content',
    bip_update: 'BIP Update'
  },
  revenue: {
    waitlist: 'Waitlist',
    beta: 'Beta User',
    customer: 'Customer',
    mrr: 'MRR',
    feedback: 'Feedback'
  },
};

export function getTypeLabel(category: Category, type: string): string {
  return TYPE_LABELS[category]?.[type] ?? type;
}
