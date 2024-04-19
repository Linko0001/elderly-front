import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useRef, useState } from "react";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";
import { TrainingList } from "service/training/type";
import training from "service/training";
import workers from "service/workers";
import fileService from "service/file";

export const CreateService = ({
  ...rest
}: ActionComponentProps<TrainingList>) => {
  const formRef = useRef<ProFormInstance>();
  const [readonly, setReadonly] = useState(
    formRef?.current?.getFieldValue("is_certificate") || false
  );
  const changeReadonly = (value: boolean) => {
    setReadonly(value);
  }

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
      title="Сургалтын мэдээлэл"
      formRef={formRef}
      onOpenChange={() => {
        formRef.current?.resetFields();
        setReadonly(false);
      }}
      width={700}
      scrollToFirstError={true}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      cancelText={"Буцах"}
      okText={"Нэмэх"}
      onRequest={async (values) => {
        if (values.certifcateImages && !values.certifcateImages[0]?.isBefore) {
          values.certifcateImages = await upload
            .runAsync({
              file: values.certifcateImages[0].originFileObj, 
            })
            .then((el: any) =>
              training.create({
                ...values,
                certificate_id: el[0].id,
                is_certificate: values.is_certificate ? true : false,
                start_date: dayjs(values.start_date).toDate(),
                end_date: dayjs(values.end_date).toDate(),
              })
            );
        }
        // return training.create({
        //   ...values,
        //   is_certificate: values.is_certificate ? true : false,
        //   start_date: dayjs(values.start_date).toDate(),
        //   end_date: dayjs(values.end_date).toDate(),
        // });
      }}
      onSuccess={rest.onFinish}
    >
      <Info data={data || []}  readonly={readonly} changeReadonly={changeReadonly}/>
    </IModalForm>
  );
};
