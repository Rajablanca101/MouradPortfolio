// chartData.js - Centralized Chart Data
export const chartData = {
  attentionSpan: [
    {
      timeRange: "0-8s",
      percentage: 55,
      description: "Users decide if they stay",
    },
    {
      timeRange: "8-15s",
      percentage: 35,
      description: "Active engagement window",
    },
    {
      timeRange: "15-30s",
      percentage: 25,
      description: "Deep engagement begins",
    },
    { timeRange: "30s+", percentage: 15, description: "Committed users" },
  ],

  deviceUsage: [
    { year: "2020", desktop: 48.7, mobile: 48.8, tablet: 2.5 },
    { year: "2021", desktop: 45.9, mobile: 51.2, tablet: 2.9 },
    { year: "2022", desktop: 41.5, mobile: 55.7, tablet: 2.8 },
    { year: "2023", desktop: 40.1, mobile: 57.8, tablet: 2.1 },
    { year: "2024", desktop: 37.9, mobile: 59.9, tablet: 2.2 },
  ],

  accessibility: [
    { issue: "Cognition", affected: 13.9, fill: "#34D399" },
    { issue: "Mobility", affected: 12.2, fill: "#F472B6" },
    { issue: "Independent Living", affected: 7.7, fill: "#A78BFA" },
    { issue: "Hearing", affected: 6.2, fill: "#FBBF24" },
  ],
  conversion: [
    { page: "Food", rate: 5.8 },
    { page: "Fashion", rate: 2.2 },
    { page: "Electronics", rate: 1.1 },
    { page: "Luxury", rate: 1.2 },
    { page: "Desktop", rate: 5.1 },
    { page: "Mobile", rate: 2.5 },
    // { page: "Landing Pages", rate: 18.2 },
  ],

  taskCompletion: [
    { name: "Completed", value: 78, color: "#8B5CF6" },
    { name: "Abandoned", value: 22, color: "#F472B6" },
  ],

  engagement: [
    { hour: "9AM", engagement: 72 },
    { hour: "12PM", engagement: 85 },
    { hour: "3PM", engagement: 76 },
    { hour: "6PM", engagement: 92 },
    { hour: "9PM", engagement: 89 },
    { hour: "12AM", engagement: 12 },
  ],
};

export const insightsData = {
  keyInsights: [
    {
      value: "8s",
      label: "Average time to decide to stay",
      icon: "Clock",
      color: "purple-pink",
    },
    {
      value: "60%",
      label: "Mobile traffic in 2024",
      icon: "Smartphone",
      color: "blue-cyan",
    },
    {
      value: "41%",
      label: "Users with accessibility needs",
      icon: "Eye",
      color: "emerald-teal",
    },
  ],

  attentionFindings: [
    {
      text: "0-8 seconds: Critical decision window - 55% of users determine if they will stay",
      bullet: "pink",
    },
    {
      text: "8-15 seconds: Active engagement phase - 35% continue exploring",
      bullet: "emerald",
    },
    {
      text: "15-30 seconds: Deep engagement begins - 25% show sustained interest",
      bullet: "yellow",
    },
    {
      text: "30+ seconds: Committed users - 15% demonstrate high intent",
      bullet: "purple",
    },
  ],

  advancedInsights: [
    {
      text: "A/B Testing: Variant A shows 51% improvement over control",
      bullet: "indigo",
    },
    {
      text: "Search Quality: 22% of searches return no results - needs improvement",
      bullet: "red",
    },
    {
      text: "Peak Engagement: User activity peaks at 6PM with 92% engagement rate",
      bullet: "emerald",
    },
    {
      text: "Accessibility Focus: 41% of users have accessibility needs requiring design consideration",
      bullet: "purple",
    },
  ],
};
