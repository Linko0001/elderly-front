import { ProFormInstance } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import { useRef } from "react";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";
import workers from "service/workers";
import dayjs from "dayjs";
import { WorkerList } from "service/workers/type";

export const CreateService = ({
  ...rest
}: ActionComponentProps<WorkerList>) => {
  const formRef = useRef<ProFormInstance>();

  return (
    <IModalForm
      open={rest.open}
      title="Ажилтан нэмэх"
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
        return workers.create({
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
