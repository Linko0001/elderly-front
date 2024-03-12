import { ProFormInstance, ProFormText } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";
import { ActionComponentProps } from "types";
import { WorkerList } from "service/workers/type";
import { Info } from "./parts/info";
import workers from "service/workers";
import file from "service/file";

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
        family_name: detail?.family_name ?? undefined,
        first_name: detail?.first_name ?? undefined,
        last_name: detail?.last_name,
        rd: detail?.rd,
        birth_date: detail?.birth_date ?? undefined,
        gender: detail?.gender ?? undefined,
        email: detail?.email ?? undefined,
        phone: detail?.phone,
        is_disability: detail?.is_disability,
        position: detail?.position,
        total_worked_year: detail?.total_worked_year,
        worker_year: detail?.worker_year,
        salary: detail?.salary,
        profile_id: [
          {
            url: file.fileToUrl(detail?.profile.physical_path as string),
            name: detail?.profile.original_name,
          },
        ],
      });
    }
  }, [open]);

  return (
    <IModalForm
      open={open}
      title="Засах"
      formRef={formRef}
      cancelText={"Болих"}
      width={1000}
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
      }}
      onSuccess={onFinish}
    >
      <Info />
    </IModalForm>
  );
};
