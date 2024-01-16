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

export enum FilterRegistrationRoomline {
  have = "have", // AC-1.3
  none = "none", // AC-1.4",
}

export interface FilterRegistrationRoomButton {
  value: FilterRegistrationRoomline;
  label: string;
}

export enum FilterRegistrationWaterline {
  dec = "dec", // AC-1.3
  con = "con", // AC-1.4",
}

export interface FilterRegistrationWaterButton {
  value: FilterRegistrationWaterline;
  label: string;
}

export enum FilterRegistrationWorkingline {
  yes = "yes", // AC-1.3
  no = "no", // AC-1.4",
}

export interface FilterRegistrationWorkingButton {
  value: FilterRegistrationWorkingline;
  label: string;
}
