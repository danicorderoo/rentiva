import { months } from "./const";

const getMonthName = (monthNumber: number): string => {
  return months[monthNumber - 1] || "";
};

export default getMonthName;
