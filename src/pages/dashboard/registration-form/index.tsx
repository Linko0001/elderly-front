import { ProFormRadio } from "@ant-design/pro-form";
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
import AC11A from "./AC11A";
import AC11B from "./AC11B";
import AC12 from "./AC12";

const RegistrationForm: React.FC = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });
  const [tab, setTab] = useState<any>(FilterRegistrationline.AC11A);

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
          hideFilters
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
            else setFilter({ ...filter, ...curr });
          }}
          others={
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
          {tab === FilterRegistrationline.AC11A
            ? "Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж, байгууллагын мэдээ"
            : tab === FilterRegistrationline.AC11B
            ? "Барилга байгууламжийн мэдээлэл"
            : "Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж, байгууллагын орлого, зарлага, хөрөнгийн мэдээ"}
        </div>

        <div className="flex w-full">
          <IfCondition
            condition={tab === FilterRegistrationline.AC11A}
            whenTrue={<AC11A />}
          />
          <IfCondition
            condition={tab === FilterRegistrationline.AC11B}
            whenTrue={<AC11B />}
          />
          <IfCondition
            condition={tab === FilterRegistrationline.AC12}
            whenTrue={<AC12 />}
          />
        </div>
        {/* <IfCondition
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
