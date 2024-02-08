export enum FilterFeedbackline {
  Come = "Come",
  Send = "Send",
}

export interface FilterBeedbackButton {
  value: FilterFeedbackline;
  label: string;
}
