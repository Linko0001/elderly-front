import { PlusOutlined } from "@ant-design/icons";
import {
  FormListActionType,
  ProFormItem,
  ProFormList,
  ProFormSelect,
  ProFormText,
  ProFormTimePicker,
} from "@ant-design/pro-form";
import { Button, Divider, FormListOperation } from "antd";
import { DeleteButton, SectionContainer, SectionField } from "components/index";
import { FieldRequireMessage, WEEK_DAY_ARRAY } from "config";
import { useRef } from "react";

export const AddOther = () => {
  const actionRef = useRef<FormListActionType<any>>();
  const toggleWeekDay = (
    action: FormListOperation & {
      getCurrentRowData: () => any;
      setCurrentRowData: (data: any) => void;
    },
    rowData: any,
    value: string
  ) => {
    if (rowData?.week_days?.includes(value)) {
      let index = rowData?.week_days?.findIndex((el: string) => el === value);
      rowData?.week_days.splice(index, 1);
    } else {
      rowData.week_days = [...(rowData?.week_days || []), value];
    }
    action.setCurrentRowData({ ...rowData });
  };

  return (
    <>
      <ProFormList
        name={"timeTable"}
        creatorButtonProps={{
          className: " hidden",
        }}
        actionRef={actionRef}
        actionRender={() => []}
      >
        {(_fields, _index, action, _count) => {
          let rowData = action.getCurrentRowData();
          return (
            <div className={`${_index > 0 && "mt-3"}`}>
              <div className="flex items-center gap-2">
                <>
                  <SectionField
                    label="Хандивласан бараа"
                    children={
                      <ProFormText
                        name={"product"}
                        placeholder={"Бараа"}
                        width={250}
                      />
                    }
                  />
                  <SectionField
                    label="Хүйс"
                    children={
                      <ProFormSelect
                        name={"category"}
                        // options={PRODUCT_CATEGORY_ARRAY.map((el) => ({
                        //   ...el,
                        // }))}
                        // rules={FORM_ITEM_RULE()}
                        width={120}
                      />
                    }
                  />
                </>
                <DeleteButton
                  onClick={() => actionRef?.current?.remove(_index)}
                />
              </div>
            </div>
          );
        }}
      </ProFormList>
      <Button
        icon={<PlusOutlined rev={undefined} />}
        type="primary"
        ghost
        className="mb-3 border-0  font-medium"
        onClick={() => actionRef.current?.add({})}
      >
        Нэмэх
      </Button>
    </>
  );
};
