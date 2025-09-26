export const DIMENSIONS = {
  FiscalYear: 'Date[FiscalYear]',
  MonthName: 'Date[MonthName]',
  BusinessUnit: 'BUSINESS_UNIT[BusinessUnit_Name]',
  Portfolio: 'PORTFOLIO[Portfolio_Name]',
  Program: 'PROGRAM[Program_Name]',
} as const;

export type DimKey = keyof typeof DIMENSIONS;


