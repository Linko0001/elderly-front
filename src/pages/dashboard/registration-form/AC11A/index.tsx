import { ProFormInstance, StepsForm } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, notification } from "antd";
import checkSvg from "assets/icons/check1.svg";
import finishCircle from "assets/icons/finish-circle.svg";
import waitCircle from "assets/icons/wait-circle.svg";
import dayjs from "dayjs";
import React, { useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";
import register_form from "service/registration-form";
import { AC11A } from "service/registration-form/types";
import AddressOfEnterprise from "./address-enterprise";
import ContactPerson from "./contact-person";
import ResponsibilityType from "./responsibility-type";

const AC11A: React.FC<any> = () => {
  const formRef = useRef<ProFormInstance>();
  const [current, setCurrent] = useState(0);
  const createAC11A = useRequest(register_form.documentAC11A, {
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
      {/* <StepsForm
        formRef={formRef}
        onFinish={async (value) => {
          createAC11A.runAsync({
            ...value,
            start_date: dayjs(value?.start_date).toDate(),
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
            blockSize: 350,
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
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Аж ахуйн нэгж, байгууллагын хаяг
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <AddressOfEnterprise formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Хариуцлагын хэлбэр
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <ResponsibilityType formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Холбоо барих хүний талаарх мэдээлэл
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <ContactPerson formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
      </StepsForm> */}
      <StepsForm
        formProps={{
          validateMessages: {
            required: "Заавал бөглөх хэрэгтэй",
          },
        }}
        formRef={formRef}
        onFinish={async (value) => {
          createAC11A.runAsync({
            ...value,
            start_date: dayjs(value?.start_date).toDate(),
            latitude: value?.location[0].toString(),
            longitude: value?.location[1].toString(),
          });
        }}
        current={current}
        onCurrentChange={(current: number) => {
          setCurrent(current);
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
                        // setCurrent(1);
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
                      <IoIosSave />
                      Хадгалах
                    </Button>
                  </div>
                )}
              </div>
            );
          },
        }}
      >
        <StepsForm.StepForm
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold ">
                Аж ахуйн нэгж, байгууллагын хаяг
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <AddressOfEnterprise formRef={formRef} detail={undefined} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold ">
                Хариуцлагын хэлбэр
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <ResponsibilityType />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold ">
                Холбоо барих хүний талаарх мэдээлэл
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <ContactPerson />
        </StepsForm.StepForm>
      </StepsForm>
    </div>
  );
};

export default AC11A;
