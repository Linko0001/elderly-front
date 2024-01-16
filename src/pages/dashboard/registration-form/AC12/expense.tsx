import { Card } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormInstance,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { SectionField } from "components/index";

import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import {
  FilterRegistrationRoomButton,
  FilterRegistrationRoomline,
  FilterRegistrationWaterButton,
  FilterRegistrationWaterline,
} from "service/registration-form/types";
import { SectionTwoField } from "components/modal/section";

const Expense: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());

  return (
    <Card title="Зардал" className="bg-[#F5F8F8] justify-center">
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
        <SectionTwoField
          label="Түүхий эд, материалын зардал"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <SectionTwoField
          label="Дахин борлуулахаар худалдан авсан барааны өртөг"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <SectionTwoField
          label="Үйлчилгээний зардал"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <SectionTwoField
          label="Нийт цалин хөлс"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <SectionTwoField
          label="Бусад зардал"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <SectionTwoField
          label="Татвар, хураамж"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <SectionTwoField
          label="Нийт зардал"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
        <div className="text-base font-semibold mb-4">Ашиг/ алдагдал</div>
        <SectionTwoField
          label="Нийт зардал"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эхэнд",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Үнийн дүн"}
              width={400}
              fieldProps={{
                addonBefore: "Оны эцэст",
              }}
            />
          }
        />
      </ProForm>
    </Card>
  );
};

export default Expense;
