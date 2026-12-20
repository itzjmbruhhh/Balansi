import { mockDashboardData as mockFilledDashboardData } from "./mockFilled";

export const mockDashboardData = {
  accounts: [],
  actual_transactions: [],
} as const;

export const mockEmptyDashboardData = mockDashboardData;

export const mockDashboardDataWithoutTransactions = {
  accounts: mockFilledDashboardData.accounts,
  actual_transactions: [],
} as const;
