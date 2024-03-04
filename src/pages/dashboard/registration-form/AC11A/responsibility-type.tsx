import {
  ProFormDatePicker,
  ProFormDigit,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { Button, Card, Col, Form, Row } from "antd";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  PROPERTY_TYPE,
  RESPONSIBILITY_TYPE,
} from "config";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ResponsibilityType = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <div>
      <Card title={"Хариуцлагын хэлбэр"} className="bg-[#F5F8F8] ">
        <ProFormDatePicker
          label={"Асрамжид ирсэн огноо"}
          name={"start_date"}
          rules={FORM_ITEM_RULE()}
          placeholder={"Огноо сонгох"}
        />
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormSelect
              label="Хариуцлагын хэлбэр"
              name={"responsibility_type"}
              options={RESPONSIBILITY_TYPE.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormSelect
              label="Өмчийн хэлбэр"
              name={"property_type"}
              options={PROPERTY_TYPE.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
            />
          </Col>
        </Row>
        <div className="text-base font-semibold mb-4">
          Хүчин чадлын үзүүлэлт
        </div>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormDigit
              label="Хүлээн авах боломжтой хүний тоо"
              name={"possible_peaople_number"}
              placeholder={"Тоо хэмжээ"}
              rules={FORM_ITEM_RULE()}
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormDigit
              name={"bed_count"}
              placeholder={"Тоо хэмжээ"}
              label="Орны тоо"
              rules={FORM_ITEM_RULE()}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormDigit
              name={"table_count"}
              placeholder={"Тоо хэмжээ"}
              rules={FORM_ITEM_RULE()}
              label="Ширээ"
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormDigit
              name={"chair_count"}
              placeholder={"Тоо хэмжээ"}
              rules={FORM_ITEM_RULE()}
              label="Сандал"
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
    </div>
  );
};

export default ResponsibilityType;
