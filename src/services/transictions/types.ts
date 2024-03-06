export enum FilterTransictionsline {
  All = "All",
  OwnRequest = "OwnRequest",
  Moving = "Moving",
  Force = "Force",
  Died = "Died",
}

export interface FilterTransictionsButton {
  value: FilterTransictionsline;
  label: string;
}
