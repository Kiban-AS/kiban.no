import { format } from "date-fns";
import { nb } from "date-fns/locale";

// "15. september 2026"
const dateFormat = (
  date: Date | string,
  pattern: string = "d. MMMM yyyy",
): string => format(new Date(date), pattern, { locale: nb });

export default dateFormat;
