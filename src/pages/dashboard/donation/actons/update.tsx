import { ProFormInstance } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";
import donation from "service/donation";
import { DonationListType } from "service/donation/types";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";

export const UpdateService = ({
  onCancel,
  onFinish,
  open,
  detail,
}: ActionComponentProps<DonationListType>) => {
  const formRef = useRef<ProFormInstance>();

  useEffect(() => {
    if (open) {
      formRef.current?.setFieldsValue({
        ...detail,
        first_name: detail?.first_name ?? undefined,
        goods: detail?.goods ?? undefined,
        phone_number: detail?.phone_number ?? undefined,
        description: detail?.description,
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
        return donation.updateDonation(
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
