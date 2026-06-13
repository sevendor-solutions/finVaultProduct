export interface UserSession {
  id: string;
  email: string;
  fullName: string;
  accountType: string;
}

export interface CreditCard {
  id: string;
  provider: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  isFrozen: boolean;
}

export interface Transaction {
  id: string;
  title: string;
  merchantName: string;
  category: string;
  type: 'Income' | 'Expense';
  amount: string;
  date: string;
  status: 'Success' | 'Pending' | 'Failed';
}

export interface SecuritySettings {
  freezeCard: boolean;
  allowInternational: boolean;
  dailyAtmLimit: number;
}

export interface SummaryMetric {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendLabel: string;
  accent: string;
}

export interface BudgetCategory {
  id: string;
  title: string;
  spent: number;
  limit: number;
}

export interface SavingsVault {
  id: string;
  title: string;
  current: number;
  goal: number;
}

export interface ActionItem {
  id: string;
  label: string;
  icon: string;
}
