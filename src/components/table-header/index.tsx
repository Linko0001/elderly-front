import { FilterOutlined, ReloadOutlined } from "@ant-design/icons";
import { ProFormInstance, ProFormText } from "@ant-design/pro-form";
import { Button } from "antd"; // Import your component library
import React, { useRef } from "react";
import { BiSearch } from "react-icons/bi";
import { CreateButton } from "..";

interface TableHeaderProps {
  customHeaderTitle: string;
  hideToggle?: boolean;
  hideFilter?: boolean;
  selectedToggle?: string;
  addButtonName?: string;
  searchPlaceHolder?: string;
  handleToggle?: Function;
  hideSearch?: boolean;
  hideCreate?: boolean;
  hideFormFilter?: boolean;
  refresh?: () => void;
  toolbarItems?: React.ReactNode;
  setCreate?: (value: boolean) => void;
  search: string;
  setSearch?: (value: string) => void;
  actions?: React.ReactNode;
}

const InitTableHeader: React.FC<TableHeaderProps> = ({
  customHeaderTitle,
  addButtonName,
  searchPlaceHolder,
  hideSearch,
  hideFormFilter: hideFormFilter = false,
  hideCreate,
  refresh,
  toolbarItems,
  setCreate,
  search,
  setSearch,
  actions,
}) => {
  const form = useRef<ProFormInstance>();

  const checkIfChanged = () => {
    const { deadline, full_date, ...rest } =
      form.current?.getFieldsValue() || {};
    const arr = Object.values(rest || {});
    return arr.some((el: any) => (el?.length || 0) > 0 && el);
  };

  return (
    <div className="flex justify-between pt-2 pb-0">
      <>
        <div className="flex space-x-2 py-1.5">
          <span className="text-gray-900 text-lg font-medium ">
            {customHeaderTitle}
          </span>
        </div>
      </>
      <div className="flex gap-2 flex-wrap">
        {!hideFormFilter ? (
          <Button size="large" icon={<FilterOutlined rev />}>
            {checkIfChanged() && (
              <div className="absolute -top-1 -right-1 w-2 z-[10] h-2 bg-red-500 rounded-full"></div>
            )}
          </Button>
        ) : (
          ""
        )}
        <ProFormText
          name={"text"}
          placeholder={searchPlaceHolder || "Хайх"}
          hidden={hideSearch}
          fieldProps={{
            size: "large",
            prefix: <BiSearch color="#66708066" size={20} />, // Add the icon as a prefix here
            value: search,
            onChange: (e) => setSearch && setSearch(e.target.value),
          }}
        />
        {/* <div className="">
          <img src={refreshIcon} alt="refresh" onClick={() => refresh?.()} />
        </div> */}
        <Button icon={<ReloadOutlined rev />} onClick={refresh} size="large" />

        {toolbarItems}
        {!hideCreate ? (
          <CreateButton
            size="large"
            onClick={() => setCreate?.(true)}
            addButtonName={addButtonName}
          />
        ) : (
          ""
        )}
        {actions}
      </div>
    </div>
  );
};

export default InitTableHeader;
