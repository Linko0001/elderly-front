import {
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import { DevelopmentPlanOption } from "config";
import { useRef } from "react";
import charityOrganization from "service/charity-organization";
import { CharityOrganizationList } from "service/charity-organization/type";
import developerPlan from "service/developer-plan";
import { PlanList } from "service/developer-plan/type";
import { ActionComponentProps } from "types";

export const CreateForm: React.FC<
  ActionComponentProps<CharityOrganizationList>
> = ({ ...rest }) => {
  const formRef = useRef<ProFormInstance>();

  return (
    <IModalForm
      formRef={formRef}
      width={800}
      onOpenChange={() => formRef.current?.resetFields()}
      onRequest={async (values) => {
        return charityOrganization.create(values);
      }}
      open={rest.open}
      title="Буяны байгууллага бүртгэх"
      okText="Бүртгэх"
      cancelText="Болих"
      modalProps={{ maskClosable: false, onCancel: rest?.onCancel }}
      onSuccess={rest?.onFinish}
      initialValues={{
        duration: 1,
      }}
    >
      <ProFormText
        name="company_name"
        placeholder={"Заавал оруулна уу"}
        label="Байгууллагын нэр"
        rules={[
          {
            required: true,
            message: "Энэ талбарийг оруулах шаардлагатай!",
          },
        ]}
      />
      <ProFormSelect
        name="phone_numbers"
        fieldProps={{
          mode: "tags",
        }}
        placeholder={"Дугаар нэмэх"}
        label="Утасны дугаар"
        extra="Утасны дугаараа оруулаад “Enter” дарна уу"
        rules={[
          {
            required: true,
            message: "Энэ талбарийг оруулах шаардлагатай!",
          },
        ]}
      />
      <ProFormTextArea
        name="Address"
        placeholder={"Дэлгэрэнгүй хаяг"}
        label="Хаяг"
        rules={[
          {
            required: true,
            message: "Энэ талбарийг оруулах шаардлагатай!",
          },
        ]}
      />
    </IModalForm>
  );
};
