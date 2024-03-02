import { Button, Card, Checkbox, Col, Row } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormCheckbox,
  ProFormInstance,
} from "@ant-design/pro-form";
import type { CheckboxProps } from "antd";
import { FaArrowRight } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";

interface CheckboxGroupProps {
  options: string[];
  title: string;
}

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ options, title }) => {
  const [checkedList, setCheckedList] = useState<string[]>([]);
  const checkAll = options.length === checkedList.length;

  const onChange = (list: any[]) => {
    setCheckedList(list);
  };

  const onCheckAllChange: CheckboxProps["onChange"] = (e) => {
    setCheckedList(e.target.checked ? options : []);
  };

  return (
    <div>
      <div className="flex justify-between mb-3 items-center">
        <Checkbox onChange={onCheckAllChange} checked={checkAll}>
          <div className="text-[#475467]">{title}</div>
        </Checkbox>
        <Button
          type="link"
          className="text-[#144E5A]"
          onClick={() => setCheckedList([])}
        >
          Шинэчлэх
        </Button>
      </div>
      <Checkbox.Group style={{ width: "100%" }} onChange={onChange}>
        <ProFormCheckbox.Group
          fieldProps={{
            options,
            value: checkedList,
            onChange,
            className:
              "flex flex-col space-y-3 px-5 text-base text-[#475467] font-normal w-full",
          }}
        />
      </Checkbox.Group>
    </div>
  );
};
const Registration = ({
  formRef,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
}) => {
  const plainOptions = [
    "Аж ахуйн нэгж, байгууллагын хаяг",
    "Хариуцлагын хэлбэр",
    "Холбоо барих хүний талаарх мэдээлэл",
  ];
  const BuildingsOptions = [
    "Үндсэн мэдээлэл",
    "Бие засах газрын төрөл",
    "Засвар үйлчилгээ хийсэн эсэх",
  ];
  const IncomeOptions = [
    "Орлого",
    "Зардал",
    "Үл хөдлөх хөрөнгө",
    "Хөдлөх хөрөнгө",
  ];

  // const submit = current + 1;
  return (
    <Card
      title={"Бүртгэлийн маягт"}
      className="bg-[#F5F8F8] p-3 w-[100%] mt-2 rounded-md shadow-sm ml-10"
    >
      <CheckboxGroup
        options={plainOptions}
        title="Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж, байгууллагын мэдээ"
      />
      <CheckboxGroup
        options={BuildingsOptions}
        title="Барилга байгууламжийн мэдээлэл"
      />
      <CheckboxGroup
        options={IncomeOptions}
        title="Орлого, зарлага, хөрөнгийн мэдээ"
      />

      <Row gutter={[16, 16]}>
        <Col span={12}></Col>
        <Col span={12} className="flex justify-end">
          <Button
            type="primary"
            onClick={() => formRef.current?.submit()}
            className="flex justify-center items-center gap-2"
          >
            Үргэжлүүлэх
            <FaArrowRight />
          </Button>
        </Col>
      </Row>
    </Card>
  );
};
export default Registration;
