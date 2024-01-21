import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { UploadFile } from "antd/es/upload";
import { IModalForm } from "components/modal";
import { BUCKET_NAMES } from "config";
import dayjs from "dayjs";
import { ServiceTab } from "pages/dashboard/merchant/service/modals/parts/tab";
import { useRef } from "react";
import file from "service/file";
import merchantService from "service/merchantService";
import {
  MerchantService,
  ServiceStatusRequestType,
  ServiceStatusType,
} from "service/merchantService/type";
import { ActionComponentProps } from "types";
import { formatTimeToDate } from "utils/index";
import { Details } from "../../products/modal/parts/details";
import { Contact } from "pages/dashboard/merchant/service/modals/parts/contact";
import { Location } from "../../products/modal/parts/location";
import { TimeTable } from "pages/dashboard/merchant/service/modals/parts/timeTable";
import { Images } from "../../products/modal/parts/images";
import { Settings } from "pages/dashboard/merchant/service/modals/parts/settings";
import { Info } from "./parts/info";
import { TrainingList } from "service/training/type";
import training from "service/training";
// import { Contact } from "./parts/contact";
// import { Details } from "./parts/details";
// import { Images } from "./parts/images";
// import { Info } from "./parts/info";
// import { Location } from "./parts/location";
// import { Settings } from "./parts/settings";
// import { ServiceTab } from "./parts/tab";
// import { TimeTable } from "./parts/timeTable";

export const CreateService = ({
  ...rest
}: ActionComponentProps<TrainingList>) => {
  const formRef = useRef<ProFormInstance>();

  return (
    <IModalForm
      open={rest.open}
      title="Сургалтын мэдээлэл"
      formRef={formRef}
      onOpenChange={() => {
        formRef.current?.resetFields();
      }}
      width={700}
      scrollToFirstError={true}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      cancelText={"Болих"}
      okText={"Нэмэх"}
      onRequest={async (values) => {
        return training.create({
          ...values,
          birth_date: dayjs(values.birth_date).toDate(),
        });
      }}
      onSuccess={rest.onFinish}
    >
      <Info />
    </IModalForm>
  );
};
