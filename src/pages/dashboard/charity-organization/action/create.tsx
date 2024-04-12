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
      modalProps={{ onCancel: rest?.onCancel }}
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
        // initialValue={["999", "37274747"]}
        rules={[
          {
            required: true,
            message: "Энэ талбарийг оруулах шаардлагатай!",
          },
        ]}
      />
      <div className="text-gray-600">
        Утасны дугаараа оруулаад “Enter” дарна уу
      </div>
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
