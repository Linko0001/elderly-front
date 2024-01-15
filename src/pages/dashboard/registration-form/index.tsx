import { ProFormRadio } from "@ant-design/pro-form";
import { Steps } from "antd";
import { SendButton } from "components/button/action";
import { FilterForm } from "components/filter";
import { ExportButton, IfCondition } from "components/index";
import React, { useState } from "react";
import {
  FilterRegistrationButton,
  FilterRegistrationline,
} from "service/registration-form/types";
import { exportFromTable } from "utils/export";
import { calculateDeadlineDate } from "utils/index";
import AddressOfEnterprise from "./AC11A";
import styles from "./style.module.less";
import finishCircle from "assets/icons/finish-circle.svg";
import checkSvg from "assets/icons/check1.svg";
import { FaCheck } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";

const RegistrationForm: React.FC = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });
  const [tab, setTab] = useState<any>(FilterRegistrationline.AC11A);
  const [current, setCurrent] = useState(0);
  console.log(current, "sdaym");
  const onChange = (value: number) => {
    console.log("onChange:", value);
    setCurrent(value);
  };
  const description = "This is a description.";

  const buttons: FilterRegistrationButton[] = [
    {
      value: FilterRegistrationline.AC11A,
      label: "Б-АС-1.1А",
    },
    {
      value: FilterRegistrationline.AC11B,
      label: "Б-АС-1.1Б",
    },
    {
      value: FilterRegistrationline.AC12,
      label: "Б-АС-1.2",
    },
  ];

  return (
    <div>
      <div className="space-y-3">
        <FilterForm
          initialValues={{
            ...filter,
          }}
          onValuesChange={(curr) => {
            if (curr.full_date) {
              curr.deadline = undefined;
            }
            if (curr.deadline >= 0) {
              curr.full_date = calculateDeadlineDate(curr.deadline)?.map((el) =>
                el.format("YYYY/MM/DD")
              );
            }
            if (!curr.full_date) curr.full_date = undefined;
            // if (curr.search || !curr.search)
            //   debounceSet.run({ ...filter, ...curr });
            else setFilter({ ...filter, ...curr });
          }}
          customHeadFilters={
            <ProFormRadio.Group
              name={"typeline"}
              radioType="button"
              fieldProps={{
                size: "large",
                value: tab,
                onChange: (e) => {
                  setTab(e.target.value);
                },
              }}
              options={buttons?.map((el) => ({
                ...el,
                onChange: (e) => {
                  setTab(e);
                },
              }))}
              initialValue={FilterRegistrationline.AC11A}
            />
          }
          customState={
            <div className="flex gap-2">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Асруулагчдын дэлгэрэнгүй мэдээлэл"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
              <SendButton />
            </div>
          }
        />
        <div className="text-lg font-semibold mt-10 mb-10 pb-5 pt-5">
          Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж, байгууллагын
          мэдээ
        </div>
        <div className="flex w-full">
          <Steps
            current={current}
            onChange={onChange}
            direction="vertical"
            className={"tailCss pt-10"}
            style={{
              blockSize: 300,
              width: "30%",
            }}
            progressDot={(icon, { index, status }) => {
              console.log(status, "sda");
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
            }}
            items={[
              {
                title: "Аж ахуйн нэгж, байгууллагын хаяг",
              },
              {
                title: "Хариуцлагын хэлбэр",
              },
              {
                title: "Холбоо барих хүний талаарх мэдээлэл",
              },
            ]}
          />

          <IfCondition
            condition={tab === FilterRegistrationline.AC11A && current === 0}
            whenTrue={<AddressOfEnterprise />}
          />
        </div>
        {/* <IfCondition
        condition={tab === FilterTypeline.A14}
        whenTrue={<ReportOfCaregivers />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A15}
        whenTrue={<MovingInformation />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A16}
        whenTrue={<DieInformation />}
      /> */}
      </div>
    </div>
  );
};

export default RegistrationForm;
