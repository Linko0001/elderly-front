import React, { FC } from "react";
import { Cascader, Select } from "antd";
import { CustomButton } from "pages/government/components/button";
import CheckIcon from "assets/icons/check.svg";
import { ProFormSelect } from "@ant-design/pro-form";
import { DeleteButton, DetailButton, EditButton } from "components/index";

const RightContent: FC<any> = ({ state, date }) => {
  const onChange = (value: any) => {
    console.log(`selected ${value}`);
  };
  const onSearch = (value: any) => {
    console.log("search:", value);
  };
  const filterOption = (input: any, option: any) =>
    (option?.label ?? "").toLowerCase().includes(input.toLowerCase());
  return (
    <div className="flex gap-7">
      <Select
        showSearch
        placeholder="Сонгох"
        optionFilterProp="children"
        onChange={onChange}
        onSearch={onSearch}
        filterOption={filterOption}
        options={[
          {
            value: "jack",
            label: "Jack",
          },
          {
            value: "lucy",
            label: "Lucy",
          },
          {
            value: "tom",
            label: "Tom",
          },
        ]}
        size="small"
        className="bg-[#F2F4F7] rounded mt-1"
      />
      <div className="gap-2 flex items-center justify-center">
        <DetailButton
          style={{
            opacity: 1,
            cursor: "pointer",
          }}
          onClick={() => {
            setDetail(record);
          }}
        />
        <EditButton
          style={{
            opacity: 1,
            cursor: "pointer",
          }}
          onClick={() => {
            setUpdate(record);
          }}
        />
        <DeleteButton
          onClick={() => {
            setRemove(record);
          }}
        />
      </div>
    </div>
  );
};

export default RightContent;
