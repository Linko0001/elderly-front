import { Button, Card, Checkbox, Col, Row } from "antd";
import React, { useRef, useState } from "react";
import ProForm, {
  ProFormCheckbox,
  ProFormInstance,
} from "@ant-design/pro-form";
import type { CheckboxProps } from "antd";

const Registration: React.FC = () => {
  const plainOptions = [
    "Аж ахуйн нэгж, байгууллагын хаяг",
    "Хариуцлагын хэлбэр",
    "Холбоо барих хүний талаарх мэдээлэл",
  ];

  const formRef = useRef<ProFormInstance>();

  const [checkedList, setCheckedList] = useState<any>([]);

  const onChange = (list: any) => {
    setCheckedList(list);
  };

  const onCheckAllChange: CheckboxProps["onChange"] = (e) => {
    setCheckedList(e.target.checked ? plainOptions : []);
  };

  const checkAll = plainOptions.length === checkedList.length;

  const gloabalCss = "text-base  font-normal";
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
        <div className="flex justify-between mb-3 items-center">
          <Checkbox
            onChange={onCheckAllChange}
            checked={checkAll}
            className={`${gloabalCss}`}
          >
            <div className="text-[#475467]">
              Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
              байгууллагын мэдээ
            </div>
          </Checkbox>
          <div className={`text-[#144E5A] ${gloabalCss}`}>Шинэчлэх</div>
        </div>
        <Checkbox.Group style={{ width: "100%" }} onChange={onChange}>
          <ProFormCheckbox.Group
            fieldProps={{
              options: plainOptions,
              value: checkedList,
              onChange: onChange,
              className:
                "flex flex-col space-y-3 px-5 text-base text-[#475467] font-normal w-full",
            }}
          />
        </Checkbox.Group>
      </ProForm>
    </Card>
  );
};

export default Registration;
