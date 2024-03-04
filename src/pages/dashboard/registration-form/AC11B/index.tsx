import { Card, Steps, notification } from "antd";
import React, { useRef, useState } from "react";
import { ProFormInstance, StepsForm } from "@ant-design/pro-form";
import { IfCondition } from "components/index";
import finishCircle from "assets/icons/finish-circle.svg";
import checkSvg from "assets/icons/check1.svg";
import BuildingsFacilities from "./buildings-facilities";
import AddInformation from "./add-information";
import Maintenance from "./is-maintenance";
import { useRequest } from "ahooks";
import register_form from "service/registration-form";
import dayjs from "dayjs";

const AC11B: React.FC<any> = () => {
  const formRef = useRef<ProFormInstance>();
  const [current, setCurrent] = useState(0);

  const createAC11A = useRequest(register_form.documentAC11A, {
    manual: true,
    onSuccess() {
      notification.success({
        message: "Амжилттай",
      });
    },
    onError() {
      notification.success({
        message: "Алдаа гарлаа",
      });
    },
  });

  return (
    <div className="custom-antd-step-form w-full">
      <StepsForm<{
        name: string;
      }>
        formRef={formRef}
        onFinish={async (value: any) => {
          createAC11A.runAsync({
            ...value,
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
            blockSize: 250,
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
                Барилга байгууламжийн үзүүлэлт
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <BuildingsFacilities formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Тоног төхөөрөмж
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <Maintenance formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
      </StepsForm>
    </div>
  );
};

export default AC11B;
