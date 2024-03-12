import { ProFormDigit } from "@ant-design/pro-form";
import { Card, Col, Row } from "antd";

import { FORM_ITEM_RULE } from "config";
import { moneyFormat } from "utils/index";

const RealState = () => {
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
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["real_estate", "non_residential"]}
            placeholder={"Үнийн дүн"}
            label="Орон сууцны бус барилга"
            rules={FORM_ITEM_RULE()}
            convertValue={(value) => moneyFormat(value)}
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
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            name={["real_estate", "equipment"]}
            placeholder={"Үнийн дүн"}
            convertValue={(value) => moneyFormat(value)}
            label="Тоног төхөөрөмж"
            rules={FORM_ITEM_RULE()}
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
            convertValue={(value) => moneyFormat(value)}
          />
        </Col>
        <Col span={12}>
          <ProFormDigit
            placeholder={"Үнийн дүн"}
            convertValue={(value) => moneyFormat(value)}
            label="Нийт"
            disabled
          />
        </Col>
      </Row>
    </Card>
  );
};

export default RealState;
