import { Card } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormDatePicker,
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
  FilterRegistrationWorkingButton,
  FilterRegistrationWorkingline,
} from "service/registration-form/types";
import { SectionThreeField, SectionTwoField } from "components/modal/section";

const Maintenance: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());
  const [workingTab, setWorkingTab] = useState<any>(
    FilterRegistrationWorkingline.yes
  );

  const Workingbuttons: FilterRegistrationWorkingButton[] = [
    {
      value: FilterRegistrationWorkingline.no,
      label: "Төвлөрсөн",
    },
    {
      value: FilterRegistrationWorkingline.no,
      label: "Төвлөрсөн бус",
    },
  ];

  const [carTab, setCarTab] = useState<any>(FilterRegistrationRoomline.have);

  const carButtons: FilterRegistrationRoomButton[] = [
    {
      value: FilterRegistrationRoomline.have,
      label: "Байгаа",
    },
    {
      value: FilterRegistrationRoomline.none,
      label: "Байхгүй",
    },
  ];
  return (
    <Card title={"Засвар үйлчилгээ хийсэн эсэх"} className="bg-[#F5F8F8]">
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
        <div className="flex gap-2">
          <SectionField
            label={"Их засвар хийсэн огноо"}
            children={
              <>
                <ProFormDatePicker
                  name={"start_date"}
                  rules={FORM_ITEM_RULE()}
                  placeholder={"Огноо сонгох"}
                />
              </>
            }
          />
          <SectionField
            label="Мөнгөн дүн"
            children={
              <ProFormText
                name={"giving_all_money"}
                placeholder={"Мөнгөн дүн"}
                fieldProps={{
                  addonAfter: "₮",
                }}
              />
            }
          />
          <SectionField
            label={"Урсгал засвар хийсэн огноо"}
            children={
              <>
                <ProFormDatePicker
                  name={"s_date"}
                  rules={FORM_ITEM_RULE()}
                  placeholder={"Огноо сонгох"}
                />
              </>
            }
          />
          <SectionField
            label="Мөнгөн дүн"
            children={
              <ProFormText
                name={"giving_all_money"}
                placeholder={"Мөнгөн дүн"}
                fieldProps={{
                  addonAfter: "₮",
                }}
              />
            }
          />
        </div>
        <SectionField
          label="Цаашид үйл ажиллагаа явуулах боломжтой эсэх"
          children={
            <ProFormRadio.Group
              name={"workingine"}
              radioType="button"
              fieldProps={{
                size: "large",
                value: workingTab,
                onChange: (e) => {
                  setWorkingTab(e.target.value);
                },
              }}
              options={Workingbuttons?.map((el) => ({
                ...el,
                onChange: (e) => {
                  setWorkingTab(e);
                },
              }))}
              initialValue={FilterRegistrationWorkingline.yes}
            />
          }
        />
        <SectionField
          label="Машин, тээврийн хэрэгсэл"
          children={
            <ProFormRadio.Group
              name={"moneyline"}
              radioType="button"
              fieldProps={{
                size: "large",
                value: carTab,
                onChange: (e) => {
                  setCarTab(e.target.value);
                },
              }}
              options={carButtons?.map((el) => ({
                ...el,
                onChange: (e) => {
                  setCarTab(e);
                },
              }))}
              initialValue={FilterRegistrationRoomline.have}
            />
          }
        />
        {carTab === "have" && (
          <>
            <SectionTwoField
              children={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Суудлын",
                  }}
                />
              }
              children2={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Ачааны",
                  }}
                />
              }
            />
            <SectionTwoField
              children={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Автобус",
                  }}
                />
              }
              children2={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Мотоцикл",
                  }}
                />
              }
            />
            <SectionField
              children={
                <>
                  <ProFormText
                    name={"firstname"}
                    placeholder={"Тоо хэмжээ"}
                    fieldProps={{
                      addonBefore: "Тусгай зориулалтын",
                    }}
                    // width={700}
                  />
                  <ProFormText
                    name={"firstname"}
                    placeholder={"Тоо хэмжээ"}
                    fieldProps={{
                      addonBefore: "Байгууллагын эзэмшлийн",
                    }}
                  />
                  <ProFormText
                    name={"firstname"}
                    placeholder={"Тоо хэмжээ"}
                    fieldProps={{
                      addonBefore: "Бусдын эзэмшлийн",
                    }}
                  />
                </>
              }
            />
          </>
        )}
        <SectionThreeField
          label="Бусад"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Ор",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Ширээ",
              }}
            />
          }
          children3={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Сандал",
              }}
            />
          }
        />
        <SectionField
          children={
            <>
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Компьютер, тоног төхөөрөмж",
                }}
                // width={700}
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Мал, амьтад",
                }}
              />
            </>
          }
        />
      </ProForm>
    </Card>
  );
};

export default Maintenance;
