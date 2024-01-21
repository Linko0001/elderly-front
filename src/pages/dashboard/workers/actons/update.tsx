import { ProFormInstance, ProFormText } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";
import merchantService from "service/merchantService";
import { ActionComponentProps } from "types";
import { convertFileToUploadFile } from "utils/index";
import { WorkerList } from "service/workers/type";
import { Info } from "./parts/info";
import workers from "service/workers";

export const UpdateService = ({
  onCancel,
  onFinish,
  open,
  detail,
}: ActionComponentProps<WorkerList>) => {
  const formRef = useRef<ProFormInstance>();

  useEffect(() => {
    if (open) {
      formRef.current?.setFieldsValue({
        ...detail,
        birth_date: detail?.birth_date ?? undefined,
        email: detail?.email ?? undefined,
        family_name: detail?.family_name ?? undefined,
        first_name: detail?.first_name ?? undefined,
        gender: detail?.gender ?? undefined,
        is_disability: detail?.is_disability,
        last_name: detail?.last_name,
        phone: detail?.phone,
        position: detail?.position,
        salary: detail?.salary,
        rd: detail?.rd,
      });
    }
  }, [open]);

  return (
    <IModalForm
      open={open}
      title="Засах"
      formRef={formRef}
      cancelText={"Болих"}
      okText={"Засах"}
      modalProps={{
        onCancel,
      }}
      onRequest={async (values) => {
        return workers.updateWorkers(
          {
            ...values,
            birth_date: dayjs(values.birth_date).toDate(),
          },
          detail?.id || 0
        );
        // return workers.updateWorkers({});
      }}
      onSuccess={onFinish}
    >
      <Info />
    </IModalForm>
  );
};
