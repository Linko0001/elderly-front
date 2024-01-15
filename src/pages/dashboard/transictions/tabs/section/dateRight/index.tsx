import React, { FC } from "react";
import { Cascader, Select, Tag } from "antd";
import { CustomButton } from "pages/government/components/button";
import CheckIcon from "assets/icons/check.svg";
import { ProFormSelect } from "@ant-design/pro-form";
import { DeleteButton, DetailButton, EditButton } from "components/index";

const DateRight: FC<any> = ({ state, date }) => {
  return (
    <div className="text-sm font-medium mr-2 text-[#475467]">2022/01/02</div>
  );
};

export default DateRight;
