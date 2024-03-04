import { ProFormDigit, ProFormInstance } from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import React from "react";

import { FORM_ITEM_RULE } from "config";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const RealState = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <Card title="Үл хөдлөх хөрөнгө" className="bg-[#F5F8F8] justify-center">
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["real_estate", "residential"]}
            placeholder={"Үнийн дүн"}
            label="Орон сууцны барилга"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["real_estate", "non_residential"]}
            placeholder={"Үнийн дүн"}
            label="Орон сууцны бус барилга"
            rules={FORM_ITEM_RULE()}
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
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["real_estate", "equipment"]}
            placeholder={"Үнийн дүн"}
            label="Тоног төхөөрөмж"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <div className="flex gap-2 justify-end">
        <Button
          type="default"
          onClick={() => setCurrent(1)}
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
          Үргэжлүүлэх
          <FaArrowRight />
        </Button>
      </div>
    </Card>
  );
};

export default RealState;
