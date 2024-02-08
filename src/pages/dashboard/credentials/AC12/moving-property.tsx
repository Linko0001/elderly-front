import { Card } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormInstance,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { SectionTwoField } from "components/modal/section";

const MovingProperty: React.FC = () => {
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
          label="Машин, тээврийн хэрэгсэл, тоног төхөөрөмж"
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
          label="Тавилга, эд хогшил"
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
          label="Ор"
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
          label="Ширээ"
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
          label="Сандал"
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
          label="Мал, амьтад"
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

export default MovingProperty;
