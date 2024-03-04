import { Card, Col, Row } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormDatePicker,
  ProFormInstance,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { SectionField } from "components/index";

import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  RESPONSIBILITY_TYPE,
} from "config";
import { SectionThreeField, SectionTwoField } from "components/modal/section";
import {
  FilterPropertyFormButton,
  FilterPropertyFormLine,
  // FilterRegistrationRoomButton,
  // FilterRegistrationRoomline,
} from "service/registration-form/types";

const BuildingsFacilities = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  // const [propertyForm, setPropertyForm] = useState<any>(
  //   FilterPropertyFormLine.state
  // );
  // const [ownershipForm, setOwnershipForm] = useState<any>(
  //   FilterPropertyFormLine.state
  // );
  // const [roomNumber, setRoomNumber] = useState<any>(
  //   FilterPropertyFormLine.state
  // );
  // const [sourceWater, setSourceWater] = useState<any>(
  //   FilterPropertyFormLine.state
  // );

  // const [disablityFromRoom, setDisablityFromRoom] = useState<any>(
  //   FilterPropertyFormLine.state
  // );

  // const [maintenanceDone, setMaintenanceDone] = useState<any>(
  //   FilterPropertyFormLine.state
  // );

  // const [operationsPossible, setOperationsPossible] = useState<any>(
  //   FilterPropertyFormLine.state
  // );

  // const propertyFormButtons: FilterPropertyFormButton[] = [
  //   {
  //     value: FilterPropertyFormLine.state,
  //     label: "Төрийн",
  //   },
  //   {
  //     value: FilterPropertyFormLine.locally,
  //     label: "Орон нутгийн",
  //   },
  //   {
  //     value: FilterPropertyFormLine.personal,
  //     label: "Хувийн",
  //   },
  // ];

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
    <Card title={"Барилга, байгууламжийн үзүүлэлт"} className="bg-[#F5F8F8]">
      <div className="bg-[#E7EDEE] rounded m-2 p-8">
        <h1 className="text-[#1D2939] text-xl ml-1">Барилга байгууламж</h1>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormDatePicker
              label={"Барилга ашиглалтанд орсон огноо"}
              name={"start_date"}
              rules={FORM_ITEM_RULE()}
              placeholder={"Огноо сонгох"}
            />
          </Col>
          <Col span={12}>
            <ProFormSelect
              label="Халуун усны хангамж"
              name={"responsibility_type"}
              options={RESPONSIBILITY_TYPE.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
            />
          </Col>
        </Row>
        <div className="mb-2 w-full">
          <label className="text-gray-700 text-sm font-medium ">
            Барилгын нийт талбайн хэмжээ
          </label>
        </div>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Нийт",
              }}
            />
          </Col>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Сууц",
              }}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Үйлчилгээ",
              }}
            />
          </Col>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Бусад",
              }}
            />
          </Col>
        </Row>
        <div className="mb-2 w-full">
          <label className="text-gray-700 text-sm font-medium ">
            Өмчийн хэлбэр
          </label>
        </div>
        {/* <ProFormRadio.Group
          name={"moneyline"}
          radioType="button"
          fieldProps={{
            size: "large",
            value: propertyForm,
            onChange: (e) => {
              setPropertyForm(e.target.value);
            },
          }}
          options={propertyFormButtons?.map((el) => ({
            ...el,
            onChange: (e) => {
              setPropertyForm(e);
            },
          }))}
        /> */}
        <h1 className="text-[#1D2939] text-xl ml-1">Бие засах газрын төрөл</h1>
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
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Битүү тунгаагуур руу урсдаг",
                }}
              />
              <ProFormText
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Нүхэн жорлон руу урсдаг",
                }}
              />
            </>
          }
        />
        <div className="mb-2 w-full">
          <label className="text-gray-700 text-sm font-medium ">
            Нүхэн жорлон
          </label>
        </div>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Сайжруулсан",
              }}
            />
          </Col>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Энгийн",
              }}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Задгай нүх",
              }}
            />
          </Col>
          <Col span={12}>
            <ProFormText
              name={"description"}
              placeholder={"Тоо хэмжээ"}
              fieldProps={{
                addonBefore: "Био жорлон",
              }}
            />
          </Col>
        </Row>
        <div className="mb-2 w-full">
          <label className="text-gray-700 text-sm font-medium ">
            Хөгжлийн бэрхшээлтэй иргэнд тусгайлан тохижуулсан (налуу зам,
            цахилгаан шат) ариун цэврийн байгууламж
          </label>
        </div>

        {/* <ProFormRadio.Group
          name={"moneyline"}
          radioType="button"
          fieldProps={{
            size: "large",
            value: disablityFromRoom,
            onChange: (e) => {
              setDisablityFromRoom(e.target.value);
            },
          }}
          options={Roombuttons?.map((el) => ({
            ...el,
            onChange: (e) => {
              setDisablityFromRoom(e);
            },
          }))}
          initialValue={FilterRegistrationRoomline.have}
        /> */}
        <h1 className="text-[#1D2939] text-xl ml-1">
          Засвар үйлчилгээний мэдээлэл
        </h1>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormDatePicker
              label={"Барилга ашиглалтанд орсон огноо"}
              name={"start_date"}
              rules={FORM_ITEM_RULE()}
              placeholder={"Огноо сонгох"}
            />
          </Col>
          <Col span={12}>
            <ProFormText
              label="Мөнгөн дүн"
              name={"description"}
              placeholder={"1'000'000"}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormDatePicker
              label={"Барилга ашиглалтанд орсон огноо"}
              name={"start_date"}
              rules={FORM_ITEM_RULE()}
              placeholder={"Огноо сонгох"}
            />
          </Col>
          <Col span={12}>
            <ProFormText
              label="Мөнгөн дүн"
              name={"description"}
              placeholder={"1'000'000"}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          </Col>
        </Row>
        {/* <SectionThreeField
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
        )} */}
      </div>
    </Card>
  );
};

export default BuildingsFacilities;
