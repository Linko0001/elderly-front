import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";
import fileService from "service/file";
import { ActionComponentProps } from "types";
import workers from "service/workers";
import { Info } from "./parts/info";
import training from "service/training";
import file from "service/file";

export const UpdateService = ({
  onCancel,
  onFinish,
  open,
  detail,
}: // }: ActionComponentProps<TrainingList>) => {
ActionComponentProps<any>) => {
  const formRef = useRef<ProFormInstance>();
  const list = useRequest(() => workers.getWorkers({}), {
    onSuccess: (hello) => {
      console.log(hello, "hello");
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
    ready: open,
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
  useEffect(() => {
    if (open) {
      formRef.current?.setFieldsValue({
        ...detail,
        is_certificate: detail?.is_certificate ?? undefined,
        start_date: detail?.start_date ?? undefined,
        end_date: detail?.end_date ?? [],
        name: detail?.name,
        employee_id: detail.employee_id,
        certifcateImages: [
          {
            url: file.fileToUrl(detail?.certificate?.physical_path),
            name: detail?.certificate?.original_name,
            uid: detail?.certificate?.id,
            size: detail?.certifiate?.size,
          },
        ],
      });
    }
  }, [detail]);

  return (
    <IModalForm
      open={open}
      title="Засах"
      formRef={formRef}
      modalProps={{
        onCancel,
      }}
      cancelText={"Буцах"}
      okText={"Засах"}
      onRequest={async (values) => {
        if (values.certifcateImages && !values.certifcateImages[0]?.isBefore) {
          values.certifcateImages = await upload
            .runAsync({
              file: values.certifcateImages[0].originFileObj,
            })
            .then((el: any) =>
              training.updateTraining(
                {
                  ...values,
                  certificate_id: el[0].id,
                  is_certificate: values.is_certificate ? true : false,
                  start_date: dayjs(values.start_date).toDate(),
                  end_date: dayjs(values.end_date).toDate(),
                },
                detail?.id || 0
              )
            );
        }
        return training.updateTraining(
          {
            ...values,
            is_certificate: values.is_certificate ? true : false,
            start_date: dayjs(values.start_date).toDate(),
            end_date: dayjs(values.end_date).toDate(),
          },
          detail?.id || 0
        );
      }}
      onSuccess={onFinish}
    >
      <Info data={data || []} formRef={formRef.current} />
    </IModalForm>
  );
};
