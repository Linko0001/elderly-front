import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { IModalForm } from "components/modal";
import moment from "moment";
import { useRef } from "react";
import finance from "service/finance";
import { CashDonationType } from "service/finance/type";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";

export const CreateService = ({
  ...rest
}: ActionComponentProps<CashDonationType>) => {
  const formRef = useRef<ProFormInstance>();

  const CreateDonationMoney = useRequest(finance.CreateDonationMoney, {
    onSuccess: () => {
      notification.success({
        message: "Амжилттай",
      });
    },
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
      title="Хандив бүртгэх"
      width={800}
      scrollToFirstError={true}
      onOpenChange={() => formRef.current?.resetFields()}
      cancelText={"Буцах"}
      okText={"Нэмэх"}
      className="px-1"
      onRequest={async (values) => {
        if (!!values) {
          if (
            await CreateDonationMoney.runAsync({
              ...values,
              date: moment(values.date).toDate(),
            })
          ) {
            return true;
          }
        }
      }}
      onSuccess={rest.onFinish}
    >
      <div className="bg-white rounded my-3">
        <Info donation_type={0} />
      </div>
    </IModalForm>
  );
};
