export enum FilterTransictionsline {
  OwnRequest = "OwnRequest", // AC-1.3
  Moving = "Moving", // AC-1.4",
  Force = "Force", // AC-1.4",
  Died = "Died", // AC-1.4",
}

export interface FilterTransictionsButton {
  value: FilterTransictionsline;
  label: string;
}
