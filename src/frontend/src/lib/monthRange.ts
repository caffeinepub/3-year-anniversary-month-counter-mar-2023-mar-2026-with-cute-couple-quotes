export interface MonthInfo {
  key: string;
  year: number;
  month: number;
  label: string;
  date: Date;
}

export interface MonthRangeStatus {
  totalMonths: number;
  currentMonthIndex: number | null;
  status: 'not-started' | 'in-range' | 'complete';
  currentMonth: MonthInfo | null;
}

const START_YEAR = 2023;
const START_MONTH = 3; // March
const END_YEAR = 2026;
const END_MONTH = 3; // March

/**
 * Generate all months from March 2023 through March 2026 (inclusive)
 */
export function generateMonthRange(): MonthInfo[] {
  const months: MonthInfo[] = [];
  let year = START_YEAR;
  let month = START_MONTH;

  while (year < END_YEAR || (year === END_YEAR && month <= END_MONTH)) {
    const date = new Date(year, month - 1, 1);
    months.push({
      key: `${year}-${String(month).padStart(2, '0')}`,
      year,
      month,
      label: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      date
    });

    month++;
    if (month > 12) {
      month = 1;
      year++;
    }
  }

  return months;
}

/**
 * Compute the current month status based on local date
 */
export function getMonthRangeStatus(months: MonthInfo[]): MonthRangeStatus {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 0-indexed to 1-indexed

  const totalMonths = months.length;

  // Find current month in range
  const currentIndex = months.findIndex(
    m => m.year === currentYear && m.month === currentMonth
  );

  if (currentIndex === -1) {
    // Not in range - determine if before or after
    const firstMonth = months[0];
    const lastMonth = months[months.length - 1];
    
    const nowTime = now.getTime();
    const startTime = firstMonth.date.getTime();
    const endTime = new Date(lastMonth.year, lastMonth.month, 0).getTime(); // Last day of end month

    if (nowTime < startTime) {
      return {
        totalMonths,
        currentMonthIndex: null,
        status: 'not-started',
        currentMonth: null
      };
    } else {
      return {
        totalMonths,
        currentMonthIndex: null,
        status: 'complete',
        currentMonth: null
      };
    }
  }

  return {
    totalMonths,
    currentMonthIndex: currentIndex,
    status: 'in-range',
    currentMonth: months[currentIndex]
  };
}

export function getStartMonth(): MonthInfo {
  return {
    key: `${START_YEAR}-${String(START_MONTH).padStart(2, '0')}`,
    year: START_YEAR,
    month: START_MONTH,
    label: new Date(START_YEAR, START_MONTH - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    date: new Date(START_YEAR, START_MONTH - 1, 1)
  };
}

export function getEndMonth(): MonthInfo {
  return {
    key: `${END_YEAR}-${String(END_MONTH).padStart(2, '0')}`,
    year: END_YEAR,
    month: END_MONTH,
    label: new Date(END_YEAR, END_MONTH - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    date: new Date(END_YEAR, END_MONTH - 1, 1)
  };
}
