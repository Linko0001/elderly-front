import { ProFormInstance, StepsForm } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, notification } from "antd";
import React, { useRef, useState } from "react";
import register_form from "service/registration-form";
import Expense from "./expense";
import Income from "./income";
import MovingProperty from "./moving-property";
import RealState from "./real-state";
import checkSvg from "assets/icons/check1.svg";
import finishCircle from "assets/icons/finish-circle.svg";
import waitCircle from "assets/icons/wait-circle.svg";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";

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
        submitter={{
          submitButtonProps: {
            className: "flex justify-end items-center gap-2 w-full",
          },
          render: ({ step, onSubmit, onPre }) => {
            return (
              <div className="flex justify-end mt-3 gap-2 text-end">
                {step === 0 && (
                  <div className="flex justify-end">
                    <Button
                      type="primary"
                      onClick={() => {
                        if (onSubmit) {
                          onSubmit();
                        }
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      Үргэжлүүлэх
                      <FaArrowRight />
                    </Button>
                  </div>
                )}
                {step === 1 && (
                  <div className="flex justify-end gap-2">
                    <Button
                      type="default"
                      onClick={() => {
                        onPre();
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      <FaArrowLeft />
                      Буцах
                    </Button>
                    <Button
                      type="primary"
                      onClick={() => {
                        if (onSubmit) {
                          onSubmit();
                        }
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      Үргэжлүүлэх
                      <FaArrowRight />
                    </Button>
                  </div>
                )}
                {step === 2 && (
                  <div className="flex justify-end gap-2">
                    <Button
                      type="default"
                      onClick={() => {
                        onPre();
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      <FaArrowLeft />
                      Буцах
                    </Button>
                    <Button
                      type="primary"
                      onClick={() => {
                        if (onSubmit) {
                          onSubmit();
                        }
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      Үргэжлүүлэх
                      <FaArrowRight />
                    </Button>
                  </div>
                )}
                {step === 3 && (
                  <div className="flex justify-end gap-2">
                    <Button
                      type="default"
                      onClick={() => {
                        onPre();
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      <FaArrowLeft />
                      Буцах
                    </Button>
                    <Button
                      type="primary"
                      onClick={() => {
                        if (onSubmit) {
                          onSubmit();
                        }
                      }}
                      className="flex justify-center items-center gap-2"
                    >
                      <IoIosSave />
                      Хадгалах
                    </Button>
                  </div>
                )}
              </div>
            );
          },
        }}
        stepsProps={{
          progressDot: (icon, { index, status }) => {
            switch (status) {
              case "finish":
                return (
                  <div className="bg-[#F5F8F8] rounded-full w-6 h-6 ">
                    <img src={checkSvg} alt="check" />
                  </div>
                );
              case "wait":
                return (
                  <div className="bg-[#F9FAFB] rounded-full w-6 h-6">
                    <div className="bg-[#F9FAFB] rounded-full w-full h-full">
                      <img src={waitCircle} alt="finishCircle" />
                    </div>
                  </div>
                );
              case "process":
                return (
                  <div className="bg-[#F5F8F8] rounded-full w-6 h-6">
                    <div className="bg-[#F5F8F8] rounded-full w-full h-full">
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
              <div className="mt-2 ml-8 text-base font-semibold ">Орлого</div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <Income />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="expenses"
          stepProps={{
            description: (
              <div className="mt-2 ml-7 text-base font-semibold">Зарлага</div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <Expense />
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
          <RealState />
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
          <MovingProperty />
        </StepsForm.StepForm>
      </StepsForm>
    </div>
  );
};

export default AC12;
