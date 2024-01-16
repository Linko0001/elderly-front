import { Card, Steps } from "antd";
import React, { useRef, useState } from "react";
import { ProFormInstance } from "@ant-design/pro-form";
import { IfCondition } from "components/index";
import finishCircle from "assets/icons/finish-circle.svg";
import checkSvg from "assets/icons/check1.svg";
import BuildingsFacilities from "./buildings-facilities";
import AddInformation from "./add-information";
import Maintenance from "./is-maintenance";

const AC11B: React.FC<any> = () => {
  const formRef = useRef<ProFormInstance>();
  console.log("hello", formRef.current?.getFieldsValue());
  const [current, setCurrent] = useState(0);
  console.log(current, "sdaym");
  const onChange = (value: number) => {
    console.log("onChange:", value);
    setCurrent(value);
  };
  return (
    <>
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
            title: "Барилга байгууламжийн үзүүлэлт",
            className: `${
              current === 1 || current === 2 ? "font-semibold" : ""
            }`,
          },
          {
            title: "Нэмэлт мэдээлэл",
            className: `${current === 2 ? "font-semibold" : ""}`,
          },
          {
            title: "Засвар үйлчилгээ",
          },
        ]}
      />
      <IfCondition
        condition={current === 0}
        whenTrue={<BuildingsFacilities />}
      />
      <IfCondition condition={current === 1} whenTrue={<AddInformation />} />
      <IfCondition condition={current === 2} whenTrue={<Maintenance />} />
    </>
  );
};

export default AC11B;
