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
// import {
//   FilterRegistrationRoomButton,
//   FilterRegistrationRoomline,
//   FilterRegistrationWaterButton,
//   FilterRegistrationWaterline,
// } from "service/registration-form/types";
import { SectionTwoField } from "components/modal/section";

const AddInformation: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());
  // const [waterTab, setWaterTab] = useState<any>(
  //   FilterRegistrationWaterline.con
  // );

  // const Waterbuttons: FilterRegistrationWaterButton[] = [
  //   {
  //     value: FilterRegistrationWaterline.con,
  //     label: "Төвлөрсөн",
  //   },
  //   {
  //     value: FilterRegistrationWaterline.dec,
  //     label: "Төвлөрсөн бус",
  //   },
  // ];

  // const [RoomTab, setRoomTab] = useState<any>(FilterRegistrationRoomline.have);

  // const Roombuttons: FilterRegistrationRoomButton[] = [
  //   {
  //     value: FilterRegistrationRoomline.have,
  //     label: "Байгаа",
  //   },
  //   {
  //     value: FilterRegistrationRoomline.none,
  //     label: "Байхгүй",
  //   },
  // ];
  return (
    <Card className="bg-[#F5F8F8] justify-center flex ">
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
        {/* <SectionField
          label="Ундны усны эх үүсвэр"
          children={
            // <ProFormRadio.Group
            //   name={"moneyline"}
            //   radioType="button"
            //   fieldProps={{
            //     size: "large",
            //     value: waterTab,
            //     onChange: (e) => {
            //       setWaterTab(e.target.value);
            //     },
            //   }}
            //   options={Waterbuttons?.map((el) => ({
            //     ...el,
            //     onChange: (e) => {
            //       setWaterTab(e);
            //     },
            //   }))}
            //   initialValue={FilterRegistrationWaterline.con}
            // />
          }
        /> */}
        <SectionField
          label="Халуун усны хангамж"
          children={
            <>
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Төвлөрсөн",
                }}
                width={700}
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Бие даасан /бойлер/",
                }}
                width={700}
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Халуун усгүй",
                }}
                width={700}
              />
            </>
          }
        />
        <div className="text-base font-semibold mb-4">
          Бие засах газрын төрөл
        </div>
        <SectionField
          label="Ус татуургын бие засах газар"
          children={
            <>
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Төвлөрсөн системд холбогдсон",
                }}
                width={700}
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Битүү тунгаагуур руу урсдаг",
                }}
                width={700}
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Нүхэн жорлон руу урсдаг",
                }}
                width={700}
              />
            </>
          }
        />
        <SectionTwoField
          label="Нүхэн жорлон"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              width={300}
              fieldProps={{
                addonBefore: "Сайжруулсан",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              width={300}
              fieldProps={{
                addonBefore: "Энгийн",
              }}
            />
          }
        />
        <SectionTwoField
          children={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              width={300}
              fieldProps={{
                addonBefore: "Задгай нүх",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              width={300}
              fieldProps={{
                addonBefore: "Био жорлон",
              }}
            />
          }
        />
        {/* <SectionField
          label="Хөгжлийн бэрхшээлтэй иргэнд тусгайлан тохижуулсан (налуу зам, цахилгаан шат) ариун цэврийн байгууламж"
          children={
            <ProFormRadio.Group
              name={"moneyline"}
              radioType="button"
              fieldProps={{
                size: "large",
                value: RoomTab,
                onChange: (e) => {
                  setRoomTab(e.target.value);
                },
              }}
              options={Roombuttons?.map((el) => ({
                ...el,
                onChange: (e) => {
                  setRoomTab(e);
                },
              }))}
              initialValue={FilterRegistrationRoomline.have}
            />
          }
        /> */}
      </ProForm>
    </Card>
  );
};

export default AddInformation;
