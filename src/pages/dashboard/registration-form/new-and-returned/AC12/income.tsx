import { ProFormDigit } from "@ant-design/pro-form";
import { Card, Col, Row } from "antd";
import { FORM_ITEM_RULE } from "config";
import { moneyFormat } from "utils/index";

const Income = () => {
  return (
    <Card title="Орлого (Төгрөгөөр)" className="bg-[#F5F8F8] justify-center">
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["income", "sales_revenue"]}
            label="Борлуулалтын орлого"
            placeholder={"Үнийн дүн"}
            convertValue={(value) => moneyFormat(value)}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            label="Улсын төсвөөс авсан татаас"
            name={["income", "subsidy_from_government"]}
            placeholder={"Үнийн дүн"}
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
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
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["income", "other"]}
            placeholder={"Үнийн дүн"}
            label="Бусад орлого (Тодорхойлж бичих)"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDigit
            name={["income", "total"]}
            label="Нийт орлого"
            rules={FORM_ITEM_RULE()}
            placeholder={"Үнийн дүн"}
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default Income;
