import { ProFormInstance, StepsForm } from "@ant-design/pro-form";
import checkSvg from "assets/icons/check1.svg";
import finishCircle from "assets/icons/finish-circle.svg";
import React, { useRef, useState } from "react";
import AddressOfEnterprise from "./address-enterprise";
import ContactPerson from "./contact-person";
import ResponsibilityType from "./responsibility-type";
import { useRequest } from "ahooks";
import { notification } from "antd";
import register_form from "service/registration-form";
import dayjs from "dayjs";
import { AC11A } from "service/registration-form/types";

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
      <StepsForm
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
      </StepsForm>
    </div>
  );
};

export default AC11A;
