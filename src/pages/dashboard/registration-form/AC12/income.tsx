import { ProFormInstance, ProFormDigit } from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import React from "react";

import { FORM_ITEM_RULE } from "config";
import { FaArrowRight } from "react-icons/fa";

const Income = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <Card title="Орлого (Төгрөгөөр)" className="bg-[#F5F8F8] justify-center">
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["income", "sales_revenue"]}
            label="Борлуулалтын орлого"
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            label="Улсын төсвөөс авсан татаас"
            name={["income", "subsidy_from_government"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["income", "non_core"]}
            label="Үндсэн бус үйл ажиллагааны орлого"
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["income", "other"]}
            placeholder={"Үнийн дүн"}
            label="Бусад орлого (Тодорхойлж бичих)"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            label="Нийт орлого"
            name={["income", "total"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <div className="flex justify-end ">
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

export default Income;
