import { ProFormInstance, ProFormText } from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import React from "react";

import { FORM_ITEM_RULE } from "config";
import { FaArrowLeft } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";

const ContactPerson = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <div>
      <Card
        title={"Холбоо барих хүний талаарх мэдээлэл"}
        className="bg-[#F5F8F8]"
      >
        <Row gutter={[24, 24]}>
          <Col span={8} className="w-full">
            <ProFormText
              name={"contact_last_name"}
              placeholder={"Овог"}
              label="Овог"
            />
          </Col>
          <Col span={8}>
            <ProFormText
              name={"contact_first_name"}
              placeholder={"Нэр"}
              label="Нэр"
            />
          </Col>
          <Col span={8}>
            <ProFormText
              name={"contact_position"}
              rules={FORM_ITEM_RULE()}
              label="Албан тушаал"
              placeholder="Албан тушаал"
            />
          </Col>
        </Row>

        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              label="Утас"
              name={"contact_phone_number"}
              placeholder={"Утас"}
              fieldProps={{
                addonBefore: "+976",
              }}
              rules={
                (FORM_ITEM_RULE(),
                [
                  {
                    pattern: /^[1-9]{1}[0-9]{7}$/g,
                    message: "Энэ талбар утасны дугаар байх ёстой",
                  },
                ])
              }
            />
          </Col>
          <Col span={12}>
            <ProFormText
              label="Цахим шуудан"
              name={"contact_email"}
              placeholder={"sample@example.domain"}
              rules={
                (FORM_ITEM_RULE(),
                [
                  {
                    pattern: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                    message: "Энэ талбар и-мэйл хаяг байх ёстой",
                  },
                ])
              }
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
            <IoIosSave />
            Хадгалах
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ContactPerson;
