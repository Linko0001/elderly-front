import { Base } from "types";

export interface Notification extends Base {
  //   attachment_id: number;
  //   attachment?: FileInterface;
  //   thumbnail_id: number;
  //   thumbnail?: FileInterface;
  //   title: string;
  //   property_type: string;
  care_center_id: number;
  is_seen: boolean;
  notification_id: number;
}
