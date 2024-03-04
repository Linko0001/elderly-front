import { ProFormDigit, ProFormInstance } from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import { FORM_ITEM_RULE } from "config";
import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";

const MovingProperty = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <Card
      title="Хөдлөх хөрөнгө (Төгрөгөөр)"
      className="bg-[#F5F8F8] justify-center"
    >
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            label="Машин, тээврийн хэрэгсэл, тоног төхөөрөмж"
            name={["movable_assets", "vehicles_equipment"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            label="Хангамжийн материал"
            name={["movable_assets", "supply_materials"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["movable_assets", "bed"]}
            label="Ор"
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            label="Ширээ"
            name={["movable_assets", "table"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            label="Сандал"
            name={["movable_assets", "chair"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            label="Мал, амьтад"
            name={["movable_assets", "animal"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <div className="flex gap-2 justify-end">
        <Button
          type="default"
          onClick={() => setCurrent(2)}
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

export default MovingProperty;
