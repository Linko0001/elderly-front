import { Card } from "antd";
import React, { useRef } from "react";
import ProForm, {
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { SectionField } from "components/index";

import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import { SectionTwoField } from "components/modal/section";

const RequestForm = ({
  formRef,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
}) => {
  console.log("hello", formRef.current?.getFieldsValue());

  return (
    <Card
      title={"Холбоо барих хүний талаарх мэдээлэл"}
      className="bg-[#F5F8F8] w-[100%]"
    >
      <ProForm
        formRef={formRef}
        initialValues={{
          firstName: "Test",
        }}
        onFinish={(formData: any) => {
          console.log("e", formData);
          return Promise.resolve(true);
        }}
      >
        <div className="flex flex-row gap-2">
          <SectionField
            label="Овог"
            children={
              <ProFormText
                name={"description"}
                placeholder={"Овог"}
                // width={300}
              />
            }
          />
          <SectionField
            label="Нэр"
            children={
              <ProFormText
                name={"description"}
                placeholder={"Нэр"}
                // width={300}
              />
            }
          />
          <SectionField
            label="Албан тушаал"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                // width={300}
              />
            }
          />
        </div>

        <div className="flex gap-2">
          <SectionField
            label="Утас"
            children={
              <ProFormText
                name={"firstname"}
                placeholder={"Утас"}
                fieldProps={{
                  addonBefore: "+976",
                }}
                // width={270}
              />
            }
          />
          <SectionField
            label="Цахим шуудан"
            children={
              <ProFormText
                name={"firstname"}
                placeholder={"sample@example.domain"}
              />
            }
          />
        </div>
      </ProForm>
    </Card>
  );
};

export default RequestForm;
