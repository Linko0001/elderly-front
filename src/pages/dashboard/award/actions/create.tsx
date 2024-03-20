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
import {
  MerchantService,
  ServiceStatusType,
} from "service/merchantService/type";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";
import workers from "service/workers";
import fileService from "service/file";
import award from "service/award";

export const CreateService = ({
  ...rest
}: ActionComponentProps<MerchantService>) => {
  const formRef = useRef<ProFormInstance>();
  const list = useRequest(() => workers.getWorkers({}), {
    onSuccess: (hello) => {
      console.log(hello, "hello");
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
    ready: rest.open,
  });

  const data = list.data?.items.map((el) => {
    return {
      label: `${el.last_name.substring(0, 1)}.${el.first_name}`,
      value: el.id,
    };
  });

  const upload = useRequest(fileService.upload, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });
  return (
    <IModalForm
      open={rest.open}
      title="Шагналын мэдээлэл"
      formRef={formRef}
      onOpenChange={() => {
        formRef.current?.resetFields();
      }}
      width={700}
      scrollToFirstError={true}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      cancelText={"Буцах"}
      okText={"Нэмэх"}
      onRequest={async (values) => {
        if (values.attachmentImages && !values.attachmentImages[0]?.isBefore) {
          values.attachmentImages = await upload
            .runAsync({
              file: values.attachmentImages[0].originFileObj,
            })
            .then((el: any) =>
              award.create({
                ...values,
                attachment_id: el[0].id,
                is_attachment: values.is_attachment ? true : false,
                date: dayjs(values.date).toDate(),
              })
            );
        }
      }}
      onSuccess={rest.onFinish}
    >
      <Info data={data || []} />
    </IModalForm>
  );
};
