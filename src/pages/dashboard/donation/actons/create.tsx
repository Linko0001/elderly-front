import { ProFormInstance } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import { useRef } from "react";
import donation from "service/donation";
import { DonationListType } from "service/donation/types";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";

export const CreateService = ({
  ...rest
}: ActionComponentProps<DonationListType>) => {
  const formRef = useRef<ProFormInstance>();

  return (
    <IModalForm
      open={rest.open}
      title="Хандив нэмэх"
      formRef={formRef}
      onOpenChange={() => {
        formRef.current?.resetFields();
      }}
      width={800}
      scrollToFirstError={true}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      cancelText={"Болих"}
      okText={"Бүртгэх"}
      onRequest={async (values) => {
        return donation.createDonation({
          ...values,
        });
      }}
      initialValues={{
        goods: [{}],
      }}
      onSuccess={rest.onFinish}
    >
      <Info />
    </IModalForm>
  );
};
