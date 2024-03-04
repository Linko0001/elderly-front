import { ProFormInstance, StepsForm } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import checkSvg from "assets/icons/check1.svg";
import finishCircle from "assets/icons/finish-circle.svg";
import React, { useRef, useState } from "react";
import register_form from "service/registration-form";
import Expense from "./expense";
import Income from "./income";
import MovingProperty from "./moving-property";
import RealState from "./real-state";

const AC12: React.FC<any> = () => {
  const formRef = useRef<ProFormInstance>();
  const [current, setCurrent] = useState(0);
  const createAC12 = useRequest(register_form.documentAC12, {
    manual: true,
    onSuccess() {
      notification.success({
        message: "Амжилттай",
      });
    },
    onError(err) {
      notification.error({
        message: err.message,
      });
    },
  });
  return (
    <div className="custom-antd-step-form w-full">
      <StepsForm<{
        name: string;
      }>
        formRef={formRef}
        onFinish={async (values) => {
          createAC12.runAsync({
            ...values,
          });
        }}
        formProps={{
          validateMessages: {
            required: "Заавал бөглөх хэрэгтэй",
          },
        }}
        current={current}
        onCurrentChange={(current: number) => {
          setCurrent(current);
        }}
        submitter={false}
        stepsProps={{
          direction: "vertical",
          responsive: true,
          className: "tailCss pt-10",
          style: {
            blockSize: 400,
            width: "300px",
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
        <StepsForm.StepForm
          name="income"
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">Орлого</div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <Income formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="expenses"
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">Зарлага</div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <Expense formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="real_estate"
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Үл хөдлөх хөрөнгө
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <RealState formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="movable_assets"
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">Хөдлөх хөрөнгө</div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <MovingProperty formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
      </StepsForm>
    </div>
  );
};

export default AC12;
