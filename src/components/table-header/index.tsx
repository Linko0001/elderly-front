import { FilterOutlined, ReloadOutlined } from "@ant-design/icons";
import { ProFormInstance, ProFormText } from "@ant-design/pro-form";
import { Button } from "antd"; // Import your component library
import React, { useRef } from "react";
import { BiSearch } from "react-icons/bi";
import { CreateButton, ExportButton } from "..";
import { exportFromTable } from "utils/export";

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
  fileName?: string;
  tableID?: string;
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
  fileName = undefined,
  tableID = "main-table",
}) => {
  const form = useRef<ProFormInstance>();

  const checkIfChanged = () => {
    const { deadline, full_date, ...rest } =
      form.current?.getFieldsValue() || {};
    const arr = Object.values(rest || {});
    return arr.some((el: any) => (el?.length || 0) > 0 && el);
  };

  return (
    <>
      <div className="flex justify-between pt-2 pb-4 flex-wrap px-4 ">
        <>
          <div className="flex space-x-2 py-1.5">
            <span className="text-gray-900 text-lg font-medium ">
              {customHeaderTitle}
            </span>
          </div>
        </>
        <div className="flex gap-2 flex-wrap ant-form-item-margin-remove">
          <Button
            size="large"
            className={hideFormFilter ? "hidden" : ""}
            hidden={hideFormFilter}
            icon={<FilterOutlined rev />}
          >
            {checkIfChanged() && (
              <div className="absolute -top-1 -right-1 w-2 z-[10] h-2 bg-red-500 rounded-full"></div>
            )}
          </Button>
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
          <Button
            icon={<ReloadOutlined rev />}
            onClick={refresh}
            size="large"
          />

          <ExportButton
            hidden={!fileName}
            onClick={() => {
              exportFromTable(
                [`${fileName}`],
                window.document.getElementById(`${tableID}`) as HTMLElement,
                window
              );
            }}
          />

          {toolbarItems}
          <CreateButton
            size="large"
            hidden={hideCreate}
            onClick={() => setCreate?.(true)}
            addButtonName={addButtonName}
          />
          {actions}
        </div>
      </div>
    </>
  );
};

export default InitTableHeader;
