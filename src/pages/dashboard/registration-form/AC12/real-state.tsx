import { ProFormDigit } from "@ant-design/pro-form";
import { Card, Col, Row } from "antd";

import { FORM_ITEM_RULE } from "config";
import { useState } from "react";
import { moneyFormat } from "utils/index";

const RealState = () => {
  const [total, setTotal] = useState([0, 0, 0, 0, 0]);
  const add = moneyFormat(total.reduce((a, b) => a + b, 0));
  console.log(total, "sda");
  return (
    <Card
      title="Үл хөдлөх хөрөнгө (Төгрөгөөр)"
      className="bg-[#F5F8F8] justify-center"
    >
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["real_estate", "residential"]}
            placeholder={"Үнийн дүн"}
            label="Орон сууцны барилга"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
            fieldProps={{
              onChange: (e) => {
                const newValue = e === null ? 0 : e;
                setTotal((prevTotal) => {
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
            name={["real_estate", "non_residential"]}
            placeholder={"Үнийн дүн"}
            label="Орон сууцны бус барилга"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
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
            name={["real_estate", "land"]}
            placeholder={"Үнийн дүн"}
            label="Газар"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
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
            name={["real_estate", "equipment"]}
            placeholder={"Үнийн дүн"}
            convertValue={(value) => moneyFormat(value)}
            label="Тоног төхөөрөмж"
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
            name={["real_estate", "furniture"]}
            placeholder={"Үнийн дүн"}
            label="Тавилга, эд хогшил"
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
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            placeholder={"Үнийн дүн"}
            shouldUpdate
            label="Нийт үнэ"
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

export default RealState;
