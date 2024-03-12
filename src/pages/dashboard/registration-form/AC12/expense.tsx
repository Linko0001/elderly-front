import { ProFormDigit } from "@ant-design/pro-form";
import { Card, Col, Row } from "antd";
import { FORM_ITEM_RULE } from "config";
import { moneyFormat } from "utils/index";

const Expense = () => {
  return (
    <Card title="Зардал" className="bg-[#F5F8F8] justify-center">
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "raw_materials"]}
            placeholder={"Үнийн дүн"}
            label="Түүхий эд, материалын зардал"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "goods_purchased_for_sale"]}
            placeholder={"Үнийн дүн"}
            label="Дахин борлуулахаар худалдан авсан барааны өртөг"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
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
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "salary"]}
            placeholder={"Үнийн дүн"}
            label="Нийт цалин хөлс"
            convertValue={(value) => moneyFormat(value)}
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
            convertValue={(value) => moneyFormat(value)}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "taxes_and_fees"]}
            placeholder={"Үнийн дүн"}
            label="Татвар, хураамж"
            convertValue={(value) => moneyFormat(value)}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "total"]}
            placeholder={"Үнийн дүн"}
            convertValue={(value) => moneyFormat(value)}
            label="Нийт зардал"
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["expenses", "profit_and_loss"]}
            placeholder={"Үнийн дүн"}
            label="Ашиг/ алдагдал"
            convertValue={(value) => moneyFormat(value)}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default Expense;
