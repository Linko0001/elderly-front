import { Button, Card, Checkbox, Col, Row } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormCheckbox,
  ProFormInstance,
} from "@ant-design/pro-form";
import type { CheckboxProps } from "antd";

interface CheckboxGroupProps {
  options: string[];
  title: string;
}

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ options, title }) => {
  const [checkedList, setCheckedList] = useState<string[]>([]);
  const checkAll = options.length === checkedList.length;

  console.log(checkedList, "ll");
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
        <div className="text-[#144E5A]">Шинэчлэх</div>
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
const Registration: React.FC = () => {
  const formRef = useRef<ProFormInstance>();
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

  return (
    <Card title={"Бүртгэлийн маягт"} className="bg-[#F5F8F8] p-3 w-full">
      <ProForm
        formRef={formRef}
        onFinish={(formData: any) => {
          return Promise.resolve(true);
        }}
        submitter={{
          render: ({ submit }) => {
            return (
              <div className="flex justify-end rounded-xl">
                <Button
                  type="primary"
                  // onClick={onSubmit}
                  // loading={submit.loading}
                >
                  Үргэлжүүлэх
                </Button>
              </div>
            );
          },
        }}
      >
        <>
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
        </>
      </ProForm>
    </Card>
  );
};
export default Registration;
