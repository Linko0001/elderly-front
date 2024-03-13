import { Collapse } from "antd";
import { CollapseProps } from "antd/lib";
import React from "react";
import AC11A from "./AC11A";
import AC12 from "./AC12";
import AC11B from "./AC11B";

const RegistrationForm: React.FC = () => {
  const [current, setCurrent] = React.useState("1");
  const items: CollapseProps["items"] = [
    {
      key: "1",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 1 - Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
          байгууллагын мэдээ
        </div>
      ),
      children: <AC11A setCurrentAdd={setCurrent} />,
    },
    {
      key: "2",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 2 - Барилга байгууламжийн мэдээлэл
        </div>
      ),
      children: <AC11B setCurrentAdd={setCurrent} />,
    },
    {
      key: "3",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 3 - Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
          байгууллагын орлого, зарлага, хөрөнгийн мэдээ,
        </div>
      ),
      children: <AC12 />,
    },
  ];

  return (
    <div>
      <Collapse
        items={items}
        activeKey={current}
        onChange={(key) => {
          setCurrent(key as string);
        }}
        expandIconPosition="end"
        style={{ background: "red !important" }}
      />
    </div>
  );
};

export default RegistrationForm;
