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
import { SectionThreeField, SectionTwoField } from "components/modal/section";
import {
  FilterRegistrationRoomButton,
  FilterRegistrationRoomline,
} from "service/registration-form/types";

const BuildingsFacilities: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());
  const [RoomTab, setRoomTab] = useState<any>(FilterRegistrationRoomline.have);

  const Roombuttons: FilterRegistrationRoomButton[] = [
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
    <Card title={"Аж ахуйн нэгж, байгууллагын хаяг"} className="bg-[#F5F8F8]">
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
          label={"Барилга ашиглалтанд орсон огноо"}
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
        <SectionThreeField
          label="Өмчийн хэлбэр"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Дүн"}
              fieldProps={{
                addonBefore: "Төрийн",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Дүн"}
              fieldProps={{
                addonBefore: "Орон нутгийн",
              }}
            />
          }
          children3={
            <ProFormText
              name={"description"}
              placeholder={"Дүн"}
              fieldProps={{
                addonBefore: "Хувийн",
              }}
            />
          }
        />
        <SectionThreeField
          label="Эзэмшлийн хэлбэр"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Дүн"}
              fieldProps={{
                addonBefore: "Өөрийн",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Дүн"}
              fieldProps={{
                addonBefore: "Түрээсийн",
              }}
            />
          }
          children3={
            <ProFormText
              name={"description"}
              placeholder={"Дүн"}
              fieldProps={{
                addonBefore: "Хөлсгүй түрээсийн",
              }}
            />
          }
        />
        <SectionThreeField
          label="Өрөөний тоо"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "1-3",
              }}
            />
          }
          children2={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "4-5",
              }}
            />
          }
          children3={
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "6-с дээш",
              }}
            />
          }
        />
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
        {RoomTab === "have" && (
          <>
            <SectionTwoField
              label="Барилгын нийт талбайн хэмжээ"
              children={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Нийт",
                  }}
                />
              }
              children2={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Сууц",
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
                    addonBefore: "Үйлчилгээ (захиргаа)",
                  }}
                />
              }
              children2={
                <ProFormText
                  name={"description"}
                  placeholder={"Тоо хэмжээ"}
                  fieldProps={{
                    addonBefore: "Бусад",
                  }}
                />
              }
            />
          </>
        )}
      </ProForm>
    </Card>
  );
};

export default BuildingsFacilities;
