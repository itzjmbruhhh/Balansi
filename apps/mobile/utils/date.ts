import dayjs from "dayjs";

export type DateFormat = "numeric" | "text" | "monthYear";

const dateFormats: Record<DateFormat, string> = {
  numeric: "MM/DD/YYYY",
  text: "MMMM D, YYYY",
  monthYear: "MMMM YYYY",
};

export function formatDate(format: DateFormat, date = new Date()): string {
  return dayjs(date).format(dateFormats[format]);
}
