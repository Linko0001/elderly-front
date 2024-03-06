import { ProFormSelect, ProFormTextArea } from "@ant-design/pro-form";
import { IModalForm } from "components/modal";
import { DevelopmentPlanOption } from "config";
import developerPlan from "service/developer-plan";
import { PlanList } from "service/developer-plan/type";
import { ActionComponentProps } from "types";

export const CreateForm: React.FC<ActionComponentProps<PlanList>> = ({
  ...rest
}) => {
  return (
    <IModalForm
      width={1064}
      onRequest={async (values) => {
        return developerPlan.create(values);
      }}
      open={rest.open}
      title="Хөгжлийн төлөвлөгөө нэмэх"
      okText="Бүртгэх"
      cancelText="Болих"
      modalProps={{ onCancel: rest?.onCancel }}
      onSuccess={rest?.onFinish}
    >
      <div className="pt-6">
        <ProFormTextArea
          name="structure"
          placeholder={"Дэлгэрэнгүй оруулна уу"}
          label="Бүтэц"
          rules={[
            {
              required: true,
              message: "Энэ талбарийг оруулах шаардлагатай!",
            },
          ]}
        />
        <ProFormTextArea
          name="purpose"
          placeholder={"Дэлгэрэнгүй оруулна уу"}
          label="Зорилт"
          rules={[
            {
              required: true,
              message: "Энэ талбарийг оруулах шаардлагатай!",
            },
          ]}
        />
        <ProFormTextArea
          name="activity"
          placeholder={"Дэлгэрэнгүй оруулна уу"}
          label="Үйл ажиллагаа"
          rules={[
            {
              required: true,
              message: "Энэ талбарийг оруулах шаардлагатай!",
            },
          ]}
        />
        <ProFormSelect
          name="duration"
          placeholder={"Дэлгэрэнгүй оруулна уу"}
          label="Хугацаа"
          options={DevelopmentPlanOption?.map((el) => ({ ...el }))}
          rules={[
            {
              required: true,
              message: "Энэ талбарийг оруулах шаардлагатай!",
            },
          ]}
        />
      </div>
    </IModalForm>
  );
};
