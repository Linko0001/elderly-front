export enum FilterIncomeline {
  Income = "Income", // AC-1.3
  Donation = "Donation", // AC-1.4",
}

export interface FilterIncomeButton {
  value: FilterIncomeline;
  label: string;
}

export enum FilterMoneyline {
  Money = "Money", // AC-1.3
  Other = "Other", // AC-1.4",
}

export interface FilterMoneyButton {
  value: FilterMoneyline;
  label: string;
}
