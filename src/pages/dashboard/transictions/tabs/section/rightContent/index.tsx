import React, { FC } from "react";
import { Cascader, Select, Tag } from "antd";
import { CustomButton } from "pages/government/components/button";
import CheckIcon from "assets/icons/check.svg";
import { ProFormSelect } from "@ant-design/pro-form";
import { DeleteButton, DetailButton, EditButton } from "components/index";

const RightContent: FC<any> = ({ state, date }) => {
  return (
    <div>
      <Tag className=" bg-success-50 text-success-700">Илгээсэн</Tag>
    </div>
  );
};

export default RightContent;
