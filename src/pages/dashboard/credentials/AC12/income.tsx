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

const Income: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());

  return (
    <Card title="Орлого" className="bg-[#F5F8F8] justify-center">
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
          label="Борлуулалтын орлого"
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
          label="Улсын төсвөөс авсан татаас"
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
          label="Үндсэн бус үйл ажиллагааны орлого"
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
          label="Бусад орлого (Тодорхойлж бичих)"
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
          label="Нийт орлого"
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

export default Income;
