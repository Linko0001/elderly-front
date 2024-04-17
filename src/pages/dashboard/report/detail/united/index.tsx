import { SendOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Button, Card, Flex } from "antd";
import { ITable } from "components/table";
import { useAtom } from "jotai";
import { useState } from "react";
import reportDetail from "service/report-detail";
import { ReportUniteNumberInterface } from "service/report-detail/type";
import { reportDetailForm } from "../../store";

const moneyField = () => {
  return () => ({
    size: "small",
    formatter: (value: any) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
    addonBefore: "₮",
  });
};

const numberField = () => {
  return () => ({
    size: "small",
  });
};

export const UnitedList = () => {
  const [form] = useAtom(reportDetailForm);
  const [editableKeys, setEditableRowKeys] = useState<React.Key>();

  const getUniteReport = useRequest(reportDetail.getUniteReportDetail, {
    manual: true,
  });

  const [data, setData] = useState<ReportUniteNumberInterface[]>([
    {
      name: "0-4",
      service: {
        count: 12,
        count_female: 2,
        amount: 223,
        amount_female: 100,
      },
      elderly: {
        count: 12,
        count_female: 20,
        amount: 10000,
        amount_female: 2300,
      },
      disability: {
        count: 12,
        count_female: 20,
        amount: 10000,
        amount_female: 2300,
      },
    },
    {
      name: "5-9",
      service: {
        count: 12,
        count_female: 2,
        amount: 223,
        amount_female: 100,
      },
      elderly: {
        count: 12,
        count_female: 20,
        amount: 10000,
        amount_female: 2300,
      },
      disability: {
        count: 12,
        count_female: 20,
        amount: 10000,
        amount_female: 2300,
      },
    },
    {
      name: "10-14",

      service: {
        count: 12,
        count_female: 2,
        amount: 223,
        amount_female: 100,
      },
      elderly: {
        count: 12,
        count_female: 20,
        amount: 10000,
        amount_female: 2300,
      },
      disability: {
        count: 12,
        count_female: 20,
        amount: 10000,
        amount_female: 2300,
      },
    },
  ]);

  return (
    <Card
      className="mt-6"
      title={
        <div className=" font-bold text-base text-scale-700">
          {form.reportParent?.name}
        </div>
      }
      extra={
        <Flex align="center" gap={12} className="my-[20px]">
          <Button size="large">Шинэчлэх</Button>
          <Button type="primary" size="large">
            Тайлан илгээх <SendOutlined rev={undefined} />
          </Button>
        </Flex>
      }
    >
      <ITable<ReportUniteNumberInterface>
        scroll={{ x: "max-content" }}
        hideAction
        bordered
        dataSource={data || []}
        headerTitle={
          <div className="text-xs text-gray-400">Хадгалж байна...</div>
        }
        editable={{
          onValuesChange: (record) => {
            const item = data.find((item) => item.name === record.name);
            if (item) {
              const index = data.indexOf(item);
              data[index] = { ...item, ...record };
              setData([...data]);
            }
          },
          editableKeys: editableKeys ? [editableKeys] : [],
          actionRender: (row, config, defaultDom) => {
            return [defaultDom.save, defaultDom.cancel];
          },
        }}
        rowClassName={() => "editable-row"}
        onRow={(_, index) => {
          return {
            onDoubleClick: () => {
              setEditableRowKeys(index);
            },
            className: "cursor-pointer",
          };
        }}
        columns={[
          {
            title: "Төрөлжсөн асрамжийн үйлчилгээ",
            children: [
              {
                title: "Насны бүлэг",
                valueType: "text",
                dataIndex: "name",
                editable: () => false,
              },
              {
                title: "Хамрагдсан иргэн",
                dataIndex: ["service", "count"],
                valueType: "digit",
                fieldProps: numberField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["service", "count_female"],
                    valueType: "digit",
                    fieldProps: numberField(),
                  },
                ],
              },
              {
                title: "Зарцуулсан зардал мян.төг",
                dataIndex: ["service", "amount"],
                valueType: "money",
                fieldProps: moneyField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["service", "amount_female"],
                    valueType: "money",
                    fieldProps: moneyField(),
                  },
                ],
              },
            ],
          },
          {
            title: "Ахмад настан",
            dataIndex: "elderly",
            children: [
              {
                title: "Хамрагдсан иргэн",
                dataIndex: ["elderly", "count"],
                valueType: "digit",
                fieldProps: numberField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["elderly", "count_female"],
                    valueType: "digit",
                    fieldProps: numberField(),
                  },
                ],
              },
              {
                title: "Зарцуулсан зардал мян.төг",
                dataIndex: ["elderly", "amount"],
                valueType: "money",
                fieldProps: moneyField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["elderly", "amount_female"],
                    valueType: "money",

                    fieldProps: moneyField(),
                  },
                ],
              },
            ],
          },
          {
            title: "Хөгжлийн бэрхшээлтэй иргэн",
            dataIndex: "disability",
            children: [
              {
                title: "Хамрагдсан иргэн",
                dataIndex: ["disability", "count"],
                valueType: "digit",

                fieldProps: numberField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["disability", "count_female"],
                    valueType: "digit",
                    fieldProps: numberField(),
                  },
                ],
              },
              {
                title: "Зарцуулсан зардал мян.төг",
                dataIndex: ["disability", "amount"],
                valueType: "money",
                fieldProps: moneyField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["disability", "amount_female"],
                    valueType: "money",
                    fieldProps: moneyField(),
                  },
                ],
              },
            ],
          },
        ]}
      />
    </Card>
  );
};
