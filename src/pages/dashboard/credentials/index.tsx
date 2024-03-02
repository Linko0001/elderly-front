import { ProFormDateRangePicker, ProFormRadio } from "@ant-design/pro-form";
import { SendButton } from "components/button/action";
import { FilterForm } from "components/filter";
import { ExportButton } from "components/index";
import React, { useState } from "react";
import { exportFromTable } from "utils/export";
import {
  FilterCredentialsYearButton,
  FilterCredentialsYearline,
} from "service/credentials/types";
import { FiCalendar } from "react-icons/fi";
import CredentailsForm from "./credentails-form";

const RegistrationForm: React.FC = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });
  const [tab, setTab] = useState<any>(FilterCredentialsYearline.A2021);
  const [isSelectedDate, setIsSelectedDate] = useState(false);
  const buttons: FilterCredentialsYearButton[] = [
    {
      value: FilterCredentialsYearline.A2021,
      label: "2021",
      onChange: () => setIsSelectedDate(false),
    },
    {
      value: FilterCredentialsYearline.A2022,
      label: "2022",
      onChange: () => setIsSelectedDate(false),
    },
    {
      value: FilterCredentialsYearline.A2023,
      label: "2023",
      onChange: () => setIsSelectedDate(false),
    },
    {
      value: FilterCredentialsYearline.All,
      label: "Сонгох",
      onChange: () => setIsSelectedDate(true),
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
          others={
            <div className="gap-2 custom-ant-radio-button relative">
              <ProFormRadio.Group
                name={"typeline"}
                radioType="button"
                fieldProps={{
                  size: "large",
                  value: tab,
                  onChange: (e) => {
                    console.log(e.target.value, "e.target.value");
                    setTab(e.target.value);
                  },
                }}
                options={buttons?.map((el) => ({
                  ...el,
                  onChange: (e) => {
                    console.log(e.target.value, "e.target.value");
                    setTab(e);
                  },
                }))}
                initialValue={FilterCredentialsYearline.A2021}
              />
              <div
                className={`absolute ${
                  isSelectedDate ? "-right-[223px]" : "right-0"
                } top-[1px] z-10 cursor-pointer h-10`}
              >
                <div
                  className={`custom-ant-date-range-picker ${
                    isSelectedDate
                      ? "w-80 opacity-100 -mt-[1px] -mr-4 md:mr-0 animate-scaleX"
                      : "opacity-0 ml-0 mr-0 w-24"
                  } `}
                >
                  <ProFormDateRangePicker
                    name="full_date"
                    className="text-gray-700 cursor-pointer m-0  ant-layot-picker"
                    allowClear={false}
                    fieldProps={{
                      size: "large",
                      className: "text-sm m-0",
                      suffixIcon: (
                        <FiCalendar className="text-gray-700 text-xl" />
                      ),
                      onChange(_, formatString) {
                        if (formatString.length === 2) {
                          setIsSelectedDate(true);
                        }
                      },
                    }}
                  />
                </div>
              </div>
            </div>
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
              <SendButton disabled={!isSelectedDate} />
            </div>
          }
        />
        <div className="flex w-full justify-between">
          <CredentailsForm />
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
