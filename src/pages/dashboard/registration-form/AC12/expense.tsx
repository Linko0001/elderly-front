import { ProFormDigit, ProFormInstance } from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import React from "react";

import { FORM_ITEM_RULE } from "config";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Expense = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <Card title="Зардал" className="bg-[#F5F8F8] justify-center">
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "raw_materials"]}
            placeholder={"Үнийн дүн"}
            label="Түүхий эд, материалын зардал"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "goods_purchased_for_sale"]}
            placeholder={"Үнийн дүн"}
            label="Дахин борлуулахаар худалдан авсан барааны өртөг"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "service"]}
            placeholder={"Үнийн дүн"}
            label="Үйлчилгээний зардал"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "salary"]}
            placeholder={"Үнийн дүн"}
            label="Нийт цалин хөлс"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "other"]}
            placeholder={"Үнийн дүн"}
            label="Бусад зардал"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "taxes_and_fees"]}
            placeholder={"Үнийн дүн"}
            label="Татвар, хураамж"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "total"]}
            placeholder={"Үнийн дүн"}
            label="Нийт зардал"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "profit_and_loss"]}
            placeholder={"Үнийн дүн"}
            label="Ашиг/ алдагдал"
            rules={FORM_ITEM_RULE()}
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
          Үргэжлүүлэх
          <FaArrowRight />
        </Button>
      </div>
    </Card>
  );
};

export default Expense;
