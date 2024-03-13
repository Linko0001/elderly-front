import { Divider, Image, Tag } from "antd";
import { IfCondition } from "components/condition";
import {
  ITag,
  ImageList,
  RenderBank,
  RenderServiceSchedule,
  RenderServiceStatus,
  SectionContainer,
} from "components/index";
import LeafletMap from "components/map";
import { IModalForm } from "components/modal";
import { ServiceTab } from "pages/dashboard/merchant/service/modals/parts/tab";
import { Fragment } from "react";
import file from "service/file";
import {
  MerchantService,
  ServiceStatusType,
} from "service/merchantService/type";
import { Transictionstypelist } from "service/transictions/types";
import { ActionComponentProps } from "types";

export const DetailService = ({
  onCancel,
  detail,
  open,
}: ActionComponentProps<Transictionstypelist>) => {
  return (
    <IModalForm
      title="Асруулагчийн дэлгэрэнгүй мэдээлэл"
      submitter={false}
      open={open}
      modalProps={{ onCancel }}
    >
      <div> ym</div>
    </IModalForm>
  );
};
