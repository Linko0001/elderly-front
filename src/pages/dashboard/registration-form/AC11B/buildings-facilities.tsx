import { Button, Card, Col, Row } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  FormListActionType,
  ProFormDatePicker,
  ProFormInstance,
  ProFormList,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { DeleteButton, SectionField } from "components/index";

import { FORM_ITEM_RULE, RESPONSIBILITY_TYPE } from "config";
import {
  FilterDisablityFromRoomButton,
  FilterDisablityFromRoomLine,
  FilterMaintenanceDoneButton,
  FilterMaintenanceDoneLine,
  FilterOwnerShipButton,
  FilterOwnerShipFormLine,
  FilterPropertyFormButton,
  FilterPropertyFormLine,
  FilterRoomNumberButton,
  FilterRoomNumbersLine,
  FilterSourceWaterButton,
  FilterSourceWaterLine,
} from "service/registration-form/types";
import { PlusOutlined } from "@ant-design/icons";

const BuildingsFacilities = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  const actionRef = useRef<FormListActionType<any>>();
  const [propertyForm, setPropertyForm] = useState<any>(
    FilterPropertyFormLine.state
  );
  const [ownershipForm, setOwnershipForm] = useState<any>(
    FilterOwnerShipFormLine.locally
  );

  const [roomNumber, setRoomNumber] = useState<any>(
    FilterRoomNumbersLine.one_or_three
  );

  const [sourceWater, setSourceWater] = useState<any>(
    FilterSourceWaterLine.focused
  );

  const [disablityFromRoom, setDisablityFromRoom] = useState<any>(
    FilterDisablityFromRoomLine.have
  );

  const [maintenanceDone, setMaintenanceDone] = useState<any>(
    FilterMaintenanceDoneLine.yes
  );

  const [operationsPossible, setOperationsPossible] = useState<any>(
    FilterMaintenanceDoneLine.yes
  );

  const propertyFormButtons: FilterPropertyFormButton[] = [
    {
      value: FilterPropertyFormLine.state,
      label: "Төрийн",
    },
    {
      value: FilterPropertyFormLine.locally,
      label: "Орон нутгийн",
    },
    {
      value: FilterPropertyFormLine.personal,
      label: "Хувийн",
    },
  ];

  const ownershipFormButtons: FilterOwnerShipButton[] = [
    {
      value: FilterOwnerShipFormLine.locally,
      label: "Өөрийн",
    },
    {
      value: FilterOwnerShipFormLine.for_rent,
      label: "Түрээсийн",
    },
    {
      value: FilterOwnerShipFormLine.rent_without_sweat,
      label: "Хөлсгүй түрээсийн",
    },
  ];

  const roomNumberButtons: FilterRoomNumberButton[] = [
    {
      value: FilterRoomNumbersLine.one_or_three,
      label: "1-3",
    },
    {
      value: FilterRoomNumbersLine.four_or_five,
      label: "4-5",
    },
    {
      value: FilterRoomNumbersLine.up_sex,
      label: "6-с дээш",
    },
  ];
  const sourceWaterButtons: FilterSourceWaterButton[] = [
    {
      value: FilterSourceWaterLine.focused,
      label: "Төвлөрсөн",
    },
    {
      value: FilterSourceWaterLine.decentralized,
      label: "Төвлөрсөн бус",
    },
  ];

  const disablityFromRoombuttons: FilterDisablityFromRoomButton[] = [
    {
      value: FilterDisablityFromRoomLine.have,
      label: "Байгаа",
    },
    {
      value: FilterDisablityFromRoomLine.none,
      label: "Байхгүй",
    },
  ];

  const maintenanceDonebuttons: FilterMaintenanceDoneButton[] = [
    {
      value: FilterMaintenanceDoneLine.yes,
      label: "Тийм",
    },
    {
      value: FilterMaintenanceDoneLine.no,
      label: "Үгүй",
    },
  ];

  return (
    <>
      <ProFormList
        name={"timeTable"}
        creatorButtonProps={{
          className: " hidden",
        }}
        actionRef={actionRef}
        actionRender={() => []}
      >
        {(_fields, _index, action, _count) => {
          return (
            <Card
              title={"Барилга, байгууламжийн үзүүлэлт"}
              className="bg-[#F5F8F8]"
            >
              <div className="bg-[#E7EDEE] rounded m-2 p-8">
                <h1 className="text-[#1D2939] text-xl ml-1">
                  Барилга байгууламж
                </h1>
                <Row gutter={[24, 24]}>
                  <Col span={12}>
                    <ProFormDatePicker
                      label={"Барилга ашиглалтанд орсон огноо"}
                      name={"date_of_construction"}
                      rules={FORM_ITEM_RULE()}
                      placeholder={"Огноо сонгох"}
                    />
                  </Col>
                  <Col span={12}>
                    <ProFormSelect
                      label="Халуун усны хангамж"
                      name={"hot_water_supply"}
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
                      name={"total"}
                      placeholder={"Тоо хэмжээ"}
                      fieldProps={{
                        addonBefore: "Нийт",
                      }}
                    />
                  </Col>
                  <Col span={12}>
                    <ProFormText
                      name={"residential"}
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
                      name={"for_service"}
                      placeholder={"Тоо хэмжээ"}
                      fieldProps={{
                        addonBefore: "Үйлчилгээ",
                      }}
                    />
                  </Col>
                  <Col span={12}>
                    <ProFormText
                      name={"other"}
                      placeholder={"Тоо хэмжээ"}
                      fieldProps={{
                        addonBefore: "Бусад",
                      }}
                    />
                  </Col>
                </Row>
                <Row gutter={[24, 24]}>
                  <Col span={12}>
                    <div className="mb-2 w-full">
                      <label className="text-gray-700 text-sm font-medium ">
                        Өмчийн хэлбэр
                      </label>
                    </div>
                    <ProFormRadio.Group
                      name={"property_type"}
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
                    />
                  </Col>
                  <Col span={12}>
                    <div className="mb-2 w-full">
                      <label className="text-gray-700 text-sm font-medium ">
                        Эзэмшлийн хэлбэр
                      </label>
                    </div>
                    <ProFormRadio.Group
                      name={"possession_type"}
                      radioType="button"
                      fieldProps={{
                        size: "large",
                        value: ownershipForm,
                        onChange: (e) => {
                          setOwnershipForm(e.target.value);
                        },
                      }}
                      options={ownershipFormButtons?.map((el) => ({
                        ...el,
                        onChange: (e) => {
                          setOwnershipForm(e);
                        },
                      }))}
                    />
                  </Col>
                </Row>
                <Row gutter={[24, 24]}>
                  <Col span={12}>
                    <div className="mb-2 w-full">
                      <label className="text-gray-700 text-sm font-medium ">
                        Өрөөний тоо
                      </label>
                    </div>
                    <ProFormRadio.Group
                      name={"room_count_type"}
                      radioType="button"
                      fieldProps={{
                        size: "large",
                        value: roomNumber,
                        onChange: (e) => {
                          setRoomNumber(e.target.value);
                        },
                      }}
                      options={roomNumberButtons?.map((el) => ({
                        ...el,
                        onChange: (e) => {
                          setRoomNumber(e);
                        },
                      }))}
                    />
                  </Col>
                  <Col span={12}>
                    <div className="mb-2 w-full">
                      <label className="text-gray-700 text-sm font-medium ">
                        Ундны усны эх үүсвэр
                      </label>
                    </div>
                    <ProFormRadio.Group
                      name={"source_of_water"}
                      radioType="button"
                      fieldProps={{
                        size: "large",
                        value: sourceWater,
                        onChange: (e) => {
                          setSourceWater(e.target.value);
                        },
                      }}
                      options={sourceWaterButtons?.map((el) => ({
                        ...el,
                        onChange: (e) => {
                          setSourceWater(e);
                        },
                      }))}
                    />
                  </Col>
                </Row>
                <h1 className="text-[#1D2939] text-xl ml-1">
                  Бие засах газрын төрөл
                </h1>
                <SectionField
                  label="Ус татуургын бие засах газар"
                  children={
                    <>
                      <ProFormText
                        name={"is_special"}
                        placeholder={"Тоо хэмжээ"}
                        fieldProps={{
                          addonBefore: "Төвлөрсөн системд холбогдсон",
                        }}
                      />
                      <ProFormText
                        name={"drainage"}
                        placeholder={"Тоо хэмжээ"}
                        fieldProps={{
                          addonBefore: "Битүү тунгаагуур руу урсдаг",
                        }}
                      />
                      <ProFormText
                        name={"pit"}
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
                    Хөгжлийн бэрхшээлтэй иргэнд тусгайлан тохижуулсан (налуу
                    зам, цахилгаан шат) ариун цэврийн байгууламж
                  </label>
                </div>

                <ProFormRadio.Group
                  name={"hot_water_supply"}
                  radioType="button"
                  fieldProps={{
                    size: "large",
                    value: disablityFromRoom,
                    onChange: (e) => {
                      setDisablityFromRoom(e.target.value);
                    },
                  }}
                  options={disablityFromRoombuttons?.map((el) => ({
                    ...el,
                    onChange: (e) => {
                      setDisablityFromRoom(e);
                    },
                  }))}
                />

                <h1 className="text-[#1D2939] text-xl ml-1">
                  Засвар үйлчилгээний мэдээлэл
                </h1>
                <Row gutter={[24, 24]}>
                  <Col span={12}>
                    <div className="mb-2 w-full">
                      <label className="text-gray-700 text-sm font-medium ">
                        Засвар үйлчилгээ хийсэн эсэх
                      </label>
                    </div>
                    <ProFormRadio.Group
                      name={"hot_water_supply"}
                      radioType="button"
                      fieldProps={{
                        size: "large",
                        value: maintenanceDone,
                        onChange: (e) => {
                          setMaintenanceDone(e.target.value);
                        },
                      }}
                      options={maintenanceDonebuttons?.map((el) => ({
                        ...el,
                        onChange: (e) => {
                          setMaintenanceDone(e);
                        },
                      }))}
                    />
                  </Col>
                  <Col span={12}>
                    <div className="mb-2 w-full">
                      <label className="text-gray-700 text-sm font-medium ">
                        Цаашид үйл ажиллагаа явуулах боломжтой эсэх
                      </label>
                    </div>
                    <ProFormRadio.Group
                      name={"hot_water_supply"}
                      radioType="button"
                      fieldProps={{
                        size: "large",
                        value: operationsPossible,
                        onChange: (e) => {
                          setOperationsPossible(e.target.value);
                        },
                      }}
                      options={maintenanceDonebuttons?.map((el) => ({
                        ...el,
                        onChange: (e) => {
                          setOperationsPossible(e);
                        },
                      }))}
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
              </div>
            </Card>
          );
        }}
      </ProFormList>
      <Button
        icon={<PlusOutlined />}
        type="primary"
        ghost
        className="mb-3 border-0  font-medium"
        onClick={() => actionRef.current?.add({})}
      >
        Нэмэх
      </Button>
    </>
  );
};

export default BuildingsFacilities;
