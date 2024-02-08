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

const ResponsibilityType: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());

  return (
    <Card title={"Хариуцлагын хэлбэр"} className="bg-[#F5F8F8]">
      <ProForm
        formRef={formRef}
        initialValues={{
          firstName: "Test",
        }}
        onFinish={(formData: any) => {
          console.log("e", formData);
          return Promise.resolve(true);
        }}
        // submitter={}
      >
        <SectionField
          label={"Асрамжид ирсэн огноо"}
          children={
            <>
              <ProFormDatePicker
                name={"start_date"}
                rules={FORM_ITEM_RULE()}
                width={300}
                placeholder={"Огноо сонгох"}
              />
            </>
          }
        />
        <div className="flex flex-row gap-2">
          <SectionField
            label="Хариуцлагын хэлбэр"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={300}
              />
            }
          />
          <SectionField
            label="Өмчийн хэлбэр"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={300}
              />
            }
          />
        </div>
        <div className="text-base font-semibold mb-4">
          Хүчин чадлын үзүүлэлт
        </div>
        <div className="flex flex-row gap-2">
          <SectionTwoField
            label="Хүлээн авах боломжтой хүний тоо"
            children={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эхэнд",
                }}
              />
            }
            children2={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эцэст",
                }}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionTwoField
            label="Орны тоо"
            children={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эхэнд",
                }}
              />
            }
            children2={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эцэст",
                }}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionTwoField
            label="Ширээ"
            children={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эхэнд",
                }}
              />
            }
            children2={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эцэст",
                }}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionTwoField
            label="Сандал"
            children={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эхэнд",
                }}
              />
            }
            children2={
              <ProFormText
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                width={300}
                fieldProps={{
                  addonBefore: "Оны эцэст",
                }}
              />
            }
          />
        </div>
      </ProForm>
    </Card>
  );
};

export default ResponsibilityType;
