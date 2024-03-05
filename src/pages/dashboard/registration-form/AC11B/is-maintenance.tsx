import {
  ProFormDigit,
  ProFormInstance,
  ProFormRadio,
} from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import { SectionField } from "components/index";
import React, { useState } from "react";

import { FORM_ITEM_RULE } from "config";

import { FaArrowLeft } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";
import {
  FilterDisablityFromRoomButton,
  FilterDisablityFromRoomLine,
} from "service/registration-form/types";

const Maintenance = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  const [carTab, setCarTab] = useState<any>(FilterDisablityFromRoomLine.have);

  const carButtons: FilterDisablityFromRoomButton[] = [
    {
      value: FilterDisablityFromRoomLine.have,
      label: "Байгаа",
    },
    {
      value: FilterDisablityFromRoomLine.none,
      label: "Байхгүй",
    },
  ];

  return (
    <Card title={"Тоног төхөөрөмжийн мэдээлэл"} className="bg-[#F5F8F8]">
      <SectionField
        label="Машин, тээврийн хэрэгсэл"
        children={
          <ProFormRadio.Group
            name={["equipment", "moneyline"]}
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
            initialValue={FilterDisablityFromRoomLine.have}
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
