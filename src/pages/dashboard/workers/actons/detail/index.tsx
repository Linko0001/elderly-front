import { ProFormInstance } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import { useEffect, useRef } from "react";
import { ActionComponentProps } from "types";
import workers from "service/workers";
import dayjs from "dayjs";
import { WorkerList } from "service/workers/type";
import { Info } from "../parts/info";
import LeftDetail from "./components/leftDetail";
import RightDetail from "./components/rightDetail";

export const DetailService = ({
  ...rest
}: ActionComponentProps<WorkerList>) => {
  const formRef = useRef<ProFormInstance>();
  console.log(rest.detail, "detail");
  useEffect(() => {
    if (rest.open) {
      formRef.current?.setFieldsValue({
        ...rest.detail,
        birth_date: rest.detail?.birth_date ?? undefined,
        email: rest.detail?.email ?? undefined,
        family_name: rest.detail?.family_name ?? undefined,
        first_name: rest.detail?.first_name ?? undefined,
        gender: rest.detail?.gender ?? undefined,
        is_disability: rest.detail?.is_disability,
        last_name: rest.detail?.last_name,
        phone: rest.detail?.phone,
        position: rest.detail?.position,
        salary: rest.detail?.salary,
        rd: rest.detail?.rd,
      });
    }
  }, [open]);
  return (
    <IModalForm
      open={rest.open}
      title="Ажилтны дэлгэрэнгүй мэдээлэл"
      submitter={false}
      width={1100}
      scrollToFirstError={true}
      modalProps={{
        onCancel: rest.onCancel,
      }}
    >
      <div className="w-full grid grid-cols-3">
        <div className="col-span-1">
          <LeftDetail data={rest.detail ?? {}} />
        </div>
        <div className="col-span-2">
          <RightDetail />
        </div>
      </div>
    </IModalForm>
  );
};
