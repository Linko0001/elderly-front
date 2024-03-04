import { Button, Card, Col, Row } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormDatePicker,
  ProFormDigit,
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
import { FaArrowLeft } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";

const Maintenance = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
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
    <Card title={"Тоног төхөөрөмжийн мэдээлэл"} className="bg-[#F5F8F8]">
      {/* <div className="flex gap-2">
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
      </div> */}
      {/* <SectionField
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
      /> */}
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
          <Row gutter={[24, 24]}>
            <Col span={12}>
              <ProFormDigit
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Суудлын",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
            <Col span={12}>
              <ProFormDigit
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Ачааны",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
          </Row>
          <Row gutter={[24, 24]}>
            <Col span={12}>
              <ProFormDigit
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Автобус",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
            <Col span={12}>
              <ProFormDigit
                name={"description"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Мотоцикл",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
          </Row>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <ProFormDigit
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Тусгай зориулалтын",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
          </Row>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <ProFormDigit
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Байгууллагын эзэмшлийн",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
          </Row>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <ProFormDigit
                name={"firstname"}
                placeholder={"Тоо хэмжээ"}
                fieldProps={{
                  addonBefore: "Бусдын эзэмшлийн",
                }}
                rules={FORM_ITEM_RULE()}
              />
            </Col>
          </Row>
        </>
      )}
      <Row gutter={[24, 24]}>
        <Col span={8}>
          <ProFormDigit
            name={"description"}
            placeholder={"Тоо хэмжээ"}
            fieldProps={{
              addonBefore: "Ор",
            }}
          />
        </Col>

        <Col span={8}>
          <ProFormDigit
            name={"description"}
            placeholder={"Тоо хэмжээ"}
            fieldProps={{
              addonBefore: "Ширээ",
            }}
          />
        </Col>

        <Col span={8}>
          <ProFormDigit
            name={"description"}
            placeholder={"Тоо хэмжээ"}
            fieldProps={{
              addonBefore: "Сандал",
            }}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <ProFormDigit
            name={"firstname"}
            placeholder={"Тоо хэмжээ"}
            fieldProps={{
              addonBefore: "Компьютер, тоног төхөөрөмж",
            }}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <ProFormDigit
            name={"firstname"}
            placeholder={"Тоо хэмжээ"}
            fieldProps={{
              addonBefore: "Мал, амьтад",
            }}
          />
        </Col>
      </Row>
      <div className="flex gap-2 justify-end">
        <Button
          type="default"
          onClick={() => setCurrent(0)}
          className="flex justify-center items-center gap-2"
        >
          <FaArrowLeft />
          Буцах
        </Button>
        <Button
          type="primary"
          onClick={() => formRef.current?.submit()}
          className="flex justify-center items-center gap-2"
        >
          <IoIosSave />
          Хадгалах
        </Button>
      </div>
    </Card>
  );
};

export default Maintenance;
