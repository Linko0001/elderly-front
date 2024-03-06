import {
  ProFormCheckbox,
  ProFormInstance,
  ProFormSelect,
  StepsForm,
} from "@ant-design/pro-form";
import checkSvg from "assets/icons/check1.svg";
import finishCircle from "assets/icons/finish-circle.svg";
import React, { useRef, useState } from "react";
import Registration from "./registration";
import RequestForm from "./request-form";
import ResponsibilityType from "./responsibility-type";
import { useRequest } from "ahooks";
import file from "service/file";
import { notification } from "antd";
import register_form from "service/registration-form";
import credentials from "service/credentials";
import { UploadFile } from "antd/lib";

const CredentailsForm: React.FC<any> = () => {
  const formRef = useRef<ProFormInstance>();
  const [current, setCurrent] = useState(0);
  const uploadMulti = useRequest(file.uploads, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const createAC11A = useRequest(credentials.get_credentials, {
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
        onFinish={async (values: any) => {
          if (!!values) {
            if (values.activity_report && values.activity_report.length > 0) {
              console.log("sda1");
              values.activity_report = await uploadMulti
                .runAsync({
                  names: values.activity_report?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.activity_report,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.company_certificate &&
              values.company_certificate.length > 0
            ) {
              console.log("sda2");
              values.company_certificate = await uploadMulti
                .runAsync({
                  names: values.company_certificate?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.company_certificate,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (values.company_profile && values.company_profile.length > 0) {
              console.log("sda3");
              values.company_profile = await uploadMulti
                .runAsync({
                  names: values.company_profile?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.company_profile,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.conclusion_of_security &&
              values.conclusion_of_security.length > 0
            ) {
              console.log("sda4");
              values.conclusion_of_security = await uploadMulti
                .runAsync({
                  names: values.conclusion_of_security?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.conclusion_of_security,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.financial_statement &&
              values.financial_statement.length > 0
            ) {
              console.log("sda5");
              values.financial_statement = await uploadMulti
                .runAsync({
                  names: values.financial_statement?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.financial_statement,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.further_improvement_plan &&
              values.further_improvement_plan.length > 0
            ) {
              console.log("sda6");
              values.further_improvement_plan = await uploadMulti
                .runAsync({
                  names: values.further_improvement_plan?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.further_improvement_plan,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.letter_of_request &&
              values.letter_of_request.length > 0
            ) {
              console.log("sda7");
              values.letter_of_request = await uploadMulti
                .runAsync({
                  names: values.letter_of_request?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.letter_of_request,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.resumes_of_employees &&
              values.resumes_of_employees.length > 0
            ) {
              console.log("sda8");
              values.resumes_of_employees = await uploadMulti
                .runAsync({
                  names: values.resumes_of_employees?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.resumes_of_employees,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            if (
              values.standardized_report &&
              values.standardized_report.length > 0
            ) {
              console.log("sda9");
              values.standardized_report = await uploadMulti
                .runAsync({
                  names: values.standardized_report?.map(
                    (el: UploadFile) => el?.name
                  ),
                  files: values.standardized_report,
                })
                .then((el: any) => el.map((el: any) => el.id));
            }
            console.log(values.activity_report, "sdava");
            await createAC11A.runAsync({
              activity_report: values.activity_report,
              company_certificate: values.company_certificate,
              company_profile: values.company_profile,
              conclusion_of_security: values.conclusion_of_security,
              financial_statement: values.financial_statement,
              further_improvement_plan: values.further_improvement_plan,
              letter_of_request: values.letter_of_request,
              resumes_of_employees: values.resumes_of_employees,
              standardized_report: values.standardized_report,
            });
          }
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
        stepsFormRender={(form) => {
          return <>{form}</>;
        }}
        stepsProps={{
          direction: "vertical",
          responsive: true,
          className: "tailCss pt-10",
          style: {
            blockSize: 300,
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
        {/* <StepsForm.StepForm<{
          name: string;
        }>
          name="1"
          onFinish={async () => {
            console.log(formRef.current?.getFieldsValue());
            return true;
          }}
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Бүртгэлийн маягт
              </div>
            ),
          }}
        >
          <Registration formRef={formRef} />
        </StepsForm.StepForm> */}
        <StepsForm.StepForm<{
          name: string;
        }>
          name="2"
          stepProps={{
            description: (
              <div className="mt-2 text-base font-semibold">
                Магадлан итгэмжлэх хүсэлтийн маягт
              </div>
            ),
          }}
          onFinish={async (values) => {
            return true;
          }}
        >
          <RequestForm formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
        <StepsForm.StepForm<{
          name: string;
        }>
          name="3"
          stepProps={{
            description: (
              <div className="mt-4 text-base font-semibold">Тайлан</div>
            ),
          }}
        >
          <ResponsibilityType formRef={formRef} setCurrent={setCurrent} />
        </StepsForm.StepForm>
      </StepsForm>
    </div>
  );
};

export default CredentailsForm;
