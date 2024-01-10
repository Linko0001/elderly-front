export interface CareListProps {
  image: any[];
  name: string;
  brand: string;
}

export enum FilterCrudline {
  Pension = "pension", // AC-1.3
  Paid = "paid", // AC-1.4",
}

export interface FilterCrudButton {
  value: FilterCrudline;
  label: string;
}
