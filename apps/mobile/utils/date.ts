import dayjs from "dayjs";

export type DateFormat = "numeric" | "text" | "monthYear" | "monthKey";

const dateFormats: Record<DateFormat, string> = {
  numeric: "MM/DD/YYYY",
  text: "MMMM D, YYYY",
  monthYear: "MMMM YYYY",
  monthKey: "YYYY-MM",
};

export function formatDate(format: DateFormat, date = new Date()): string {
  return dayjs(date).format(dateFormats[format]);
}
