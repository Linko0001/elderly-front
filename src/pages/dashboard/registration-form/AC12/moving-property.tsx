import { ProFormDigit } from "@ant-design/pro-form";
import { Card, Col, Row } from "antd";
import { FORM_ITEM_RULE } from "config";
import { useState } from "react";
import { moneyFormat } from "utils/index";

const MovingProperty = () => {
  const [total, setTotal] = useState([0, 0, 0, 0, 0]);
  const add = moneyFormat(total.reduce((a, b) => a + b, 0));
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
            convertValue={(value) => moneyFormat(value)}
            rules={FORM_ITEM_RULE()}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
                  // Add or update the value at index 0
                  const newTotal = [...prevTotal];
                  newTotal[0] = newValue;
                  return newTotal;
                });
              },
            }}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            label="Хангамжийн материал"
            convertValue={(value) => moneyFormat(value)}
            name={["movable_assets", "supply_materials"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
                  // Add or update the value at index 0
                  const newTotal = [...prevTotal];
                  newTotal[1] = newValue;
                  return newTotal;
                });
              },
            }}
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            convertValue={(value) => moneyFormat(value)}
            name={["movable_assets", "bed"]}
            label="Ор"
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
                  // Add or update the value at index 0
                  const newTotal = [...prevTotal];
                  newTotal[2] = newValue;
                  return newTotal;
                });
              },
            }}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            convertValue={(value) => moneyFormat(value)}
            label="Ширээ"
            name={["movable_assets", "table"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
                  // Add or update the value at index 0
                  const newTotal = [...prevTotal];
                  newTotal[3] = newValue;
                  return newTotal;
                });
              },
            }}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            convertValue={(value) => moneyFormat(value)}
            label="Сандал"
            name={["movable_assets", "chair"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
                  // Add or update the value at index 0
                  const newTotal = [...prevTotal];
                  newTotal[4] = newValue;
                  return newTotal;
                });
              },
            }}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            convertValue={(value) => moneyFormat(value)}
            label="Мал, амьтад"
            name={["movable_assets", "animal"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
                  // Add or update the value at index 0
                  const newTotal = [...prevTotal];
                  newTotal[5] = newValue;
                  return newTotal;
                });
              },
            }}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            convertValue={(value) => moneyFormat(value)}
            label="Нийт"
            placeholder={"Үнийн дүн"}
            fieldProps={{
              value: add === null ? 0 : (add as any),
            }}
            disabled
          />
        </Col>
      </Row>
    </Card>
  );
};

export default MovingProperty;
