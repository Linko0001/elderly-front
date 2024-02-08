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

const RealState: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());

  return (
    <Card title="Үл хөдлөх хөрөнгө" className="bg-[#F5F8F8] justify-center">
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
          label="Орон сууцны барилга"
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
          label="Орон сууцны бус барилга"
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
          label="Газар"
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
          label="Нийт"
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

export default RealState;
