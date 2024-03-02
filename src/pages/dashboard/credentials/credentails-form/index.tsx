import {
  ProFormCheckbox,
  ProFormInstance,
  ProFormSelect,
  StepsForm,
} from "@ant-design/pro-form";
import { Button } from "antd";
import checkSvg from "assets/icons/check1.svg";
import finishCircle from "assets/icons/finish-circle.svg";
import React, { useRef, useState } from "react";
import Registration from "./registration";
import RequestForm from "./request-form";

const CredentailsForm: React.FC<any> = () => {
  const formRef = useRef<ProFormInstance>();
  const [current, setCurrent] = useState<number>(0);
  return (
    <>
      <StepsForm<{
        name: string;
      }>
        formRef={formRef}
        onFinish={async (value: any) => {
          console.log(formRef.current?.getFieldsValue());
          // await waitTime(1000);
          // message.success('提交成功');
        }}
        formProps={{
          validateMessages: {
            required: "Заавал бөглөх хэрэгтэй",
          },
        }}
        onCurrentChange={(current: number) => {
          setCurrent(current);
        }}
        // submitter={{
        //   render(props, dom) {
        //     return (
        //       <div className=" flex items-center justify-end w-1/2 px-10 py-5">
        //         <div className="flex items-center gap-2 ">
        //           <Button type="primary" onClick={props?.onSubmit}>
        //             Быө
        //           </Button>
        //           {props?.step === 0 && (
        //             <Button type="default" onClick={props?.onPre}>
        //               Буцах
        //             </Button>
        //           )}
        //         </div>
        //       </div>
        //     );
        //   },
        // }}
        stepsFormRender={(form) => {
          return <>{form}</>;
        }}
        stepsProps={{
          direction: "vertical",
          responsive: true,
          className: "tailCss pt-10",
          style: {
            blockSize: 300,
            width: "1200px",
          },
          progressDot: (icon, { index, status }) => {
            switch (status) {
              case "finish":
                return (
                  <div className="bg-[#144E5A] rounded-full w-14 h-14 p-1">
                    <img src={checkSvg} alt="check" />
                  </div>
                );
              case "wait":
                return (
                  <div className="bg-[#fff] rounded-full p-1 w-14 h-14">
                    <div className="bg-[#fff] rounded-full w-full h-full">
                      <img src={finishCircle} alt="finishCircle" />
                    </div>
                  </div>
                );
              case "process":
                return (
                  <div className="bg-gray-400 rounded-full p-1 w-14 h-14">
                    <div className="bg-[#fff] rounded-full w-full h-full">
                      <img src={finishCircle} alt="finishCircle" />
                    </div>
                  </div>
                );
            }
          },
        }}
      >
        <StepsForm.StepForm<{
          name: string;
        }>
          name="base"
          onFinish={async () => {
            console.log(formRef.current?.getFieldsValue());
            return true;
          }}
          stepProps={{
            description: (
              <div
                className={`mt-4 ${
                  current === 0
                    ? "text-[#144E5A] text-base font-semibold"
                    : "text-[#1D2939] text-xs"
                }`}
              >
                Бүртгэлийн маягт
              </div>
            ),
          }}
        >
          <Registration formRef={formRef} />
        </StepsForm.StepForm>
        <StepsForm.StepForm<{
          checkbox: string;
        }>
          name="checkbox"
          stepProps={{
            description: (
              <div
                className={`mt-4 ${
                  current === 1
                    ? "text-[#144E5A] text-base font-semibold"
                    : "text-[#1D2939] text-xs"
                }`}
              >
                Магадлан итгэмжлэх хүсэлтийн маягт
              </div>
            ),
          }}
          onFinish={async () => {
            console.log(formRef.current?.getFieldsValue());
            return true;
          }}
        >
          <RequestForm formRef={formRef} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="time"
          title="发布实验"
          // stepProps={{
          //   description: "这里填入发布判断",
          // }}
        >
          <ProFormCheckbox.Group
            name="checkbox"
            label="部署单元"
            rules={[
              {
                required: true,
              },
            ]}
            options={["部署单元1", "部署单元2", "部署单元3"]}
          />
          <ProFormSelect
            label="部署分组策略"
            name="remark"
            rules={[
              {
                required: true,
              },
            ]}
            initialValue="1"
            options={[
              {
                value: "1",
                label: "策略一",
              },
              { value: "2", label: "策略二" },
            ]}
          />
          <ProFormSelect
            label="Pod 调度策略"
            name="remark2"
            initialValue="2"
            options={[
              {
                value: "1",
                label: "策略一",
              },
              { value: "2", label: "策略二" },
            ]}
          />
        </StepsForm.StepForm>
      </StepsForm>

      {/* <IfCondition condition={current === 0} whenTrue={<Registration />} /> */}
      {/* <IfCondition
        condition={current === 1}
        whenTrue={<ResponsibilityType />}
      />
      <IfCondition condition={current === 2} whenTrue={<ContactPerson />} /> */}
    </>
  );
};

export default CredentailsForm;
