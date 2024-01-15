export enum FilterRegistrationline {
  AC11A = "AC11A", // AC-1.3
  AC11B = "AC11B", // AC-1.4",
  AC12 = "AC12", // "AC-1.5",
  //   A16 = "A16", // "AC-1.6",
}

export interface FilterRegistrationButton {
  value: FilterRegistrationline;
  label: string;
}
