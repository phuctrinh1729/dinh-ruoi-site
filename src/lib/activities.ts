import y2024 from "../../content/activities/2024.json";
import y2025 from "../../content/activities/2025.json";

export type Activity = {
  date: string;
  title: { vi: string; en: string };
  description: { vi: string; en: string };
  sources: string[];
  status: string;
};

export const activityYears = [y2025, y2024].map((y) => ({
  year: y.year,
  items: y.items as Activity[],
}));
