import { ProFormInstance } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import { useRef } from "react";
import { TransictiontypeList } from "service/transictions/types";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";
import { useRequest } from "ahooks";
import file from "service/file";
import { notification } from "antd";
import { UploadFile } from "antd/lib";
import transictions from "service/transictions";
import dayjs from "dayjs";
import moment from "moment";

export const CreateService = ({
  ...rest
}: ActionComponentProps<TransictiontypeList>) => {
  const formRef = useRef<ProFormInstance>();
  const uploadMulti = useRequest(file.uploads, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const CreateTransictions = useRequest(transictions.CreateTransictions, {
    manual: true,
    onError: (err) => {
      notification.error({
        message: err.message,
      });
    },
  });

  return (
    <IModalForm
      open={rest.open}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      formRef={formRef}
      title="Шилжилт хөдөлгөөн бүртгэх"
      width={1000}
      scrollToFirstError={true}
      onOpenChange={() => formRef.current?.resetFields()}
      cancelText={"Болих"}
      okText={"Бүртгэх"}
      className="px-3"
      onRequest={async (values) => {
        if (!!values) {
          console.log(values, "valuessd");
          if (values.protocols && values.protocols.length > 0) {
            values.protocols = await uploadMulti
              .runAsync({
                names: values.protocols?.map((el: UploadFile) => el?.name),
                files: values.protocols,
              })
              .then((el: any) => el.map((el: any) => el.id));
          }
          if (
            await CreateTransictions.runAsync({
              ...values,
              protocols: values.protocols,
              out_date: moment(values.date).toDate(),
              // out_date: dayjs(values.out_date).format("YYYY-MM-DD"),
            })
          ) {
            return true;
          }
        }
      }}
      onSuccess={rest.onFinish}
    >
      <div className="bg-white rounded my-3">
        <Info />
      </div>
    </IModalForm>
  );
};
