import { ProColumns } from "@ant-design/pro-table";
import { Card, Tag } from "antd";
import { ExportButton, ITable } from "components/index";
import SymbolInformation from "components/symbol-information";
import InitTableHeader from "components/table-header";
import { exportFromTable } from "utils/export";
import StatusRender from "./status-render";
import { useNavigate } from "react-router-dom";

export interface DataInterface {
  title: string;
  type: string;
  hugatsaa: string;
  "1sar": number;
  "2sar": number;
  "3sar": number;
  "4sar": number;
  "5sar": number;
  "6sar": number;
  "7sar": number;
  "8sar": number;
  "9sar": number;
  "10sar": number;
  "11sar": number;
  "12sar": number;
}

// const columns: ProColumns<DataInterface>[] =

const data = [
  {
    title:
      "Үйлчлүүлэгчдийн тэтгэвэр, тэтгэмжийн 30 хувийн бүрдүүлэлтийн тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "1sar": 1,
    "2sar": 1,
    "3sar": 1,
    "4sar": 1,
    "5sar": 1,
    "6sar": 1,
    "7sar": 1,
    "8sar": 1,
    "9sar": 1,
    "10sar": 1,
    "11sar": 1,
    "12sar": 1,
  },
  {
    title: "Үйлчлүүлэгчдийн тэтгэвэр, тэтгэмжийн 30 хувийн зарцуулалтын тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "1sar": 2,
    "2sar": 2,
    "3sar": 2,
    "4sar": 2,
    "5sar": 2,
    "6sar": 2,
    "7sar": 2,
    "8sar": 2,
    "9sar": 2,
    "10sar": 2,
    "11sar": 2,
    "12sar": 2,
  },
  {
    title: "Хандив тусламжийн бүрдүүлэлтийн тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "1sar": 3,
    "2sar": 3,
    "3sar": 3,
    "4sar": 3,
    "5sar": 3,
    "6sar": 3,
    "7sar": 3,
    "8sar": 3,
    "9sar": 3,
    "10sar": 3,
    "11sar": 3,
    "12sar": 3,
  },
  {
    title: "Хандив тусламжийн зарцуулалтын тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "1sar": 4,
    "2sar": 4,
    "3sar": 4,
    "4sar": 4,
    "5sar": 4,
    "6sar": 4,
    "7sar": 4,
    "8sar": 4,
    "9sar": 4,
    "10sar": 4,
    "11sar": 4,
    "12sar": 4,
  },
  {
    title: "Норматив зардлын тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "1sar": 0,
    "2sar": 0,
    "3sar": 0,
    "4sar": 0,
    "5sar": 0,
    "6sar": 0,
    "7sar": 0,
    "8sar": 0,
    "9sar": 0,
    "10sar": 0,
    "11sar": 0,
    "12sar": 0,
  },
];

const Monthly: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card bodyStyle={{ padding: 0 }} className="mt-4">
      <div style={{ borderBottom: "1px solid #EAECF0" }} className="mt-3 mx-5">
        <InitTableHeader
          customHeaderTitle="Сар бүр"
          hideCreate
          toolbarItems={
            <div className="flex gap-2">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Ажилчдын жагсаалт"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
              <SymbolInformation />
            </div>
          }
          search={""}
        />
      </div>

      <ITable
        create={false}
        columns={[
          {
            title: "Нэр",
            dataIndex: "title",
          },
          {
            title: "Төрөл",
            dataIndex: "type",
            width: 100,
            render: (value) => (
              <Tag
                style={{ color: "#027A48", background: "#ECFDF3" }}
                bordered={false}
              >
                {value}
              </Tag>
            ),
          },
          {
            title: "Мэдээлэл оруулах хугацаа",
            dataIndex: "hugatsaa",
            width: 200,
          },
          {
            title: "1 сар",
            dataIndex: "1sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["1sar"], navigate),
          },
          {
            title: "2 сар",
            dataIndex: "2sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["2sar"]),
          },
          {
            title: "3 сар",
            dataIndex: "3sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["3sar"]),
          },
          {
            title: "4 сар",
            dataIndex: "4sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["4sar"]),
          },
          {
            title: "5 сар",
            dataIndex: "5sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["5sar"]),
          },
          {
            title: "6 сар",
            dataIndex: "6sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["6sar"]),
          },
          {
            title: "7 сар",
            dataIndex: "7sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["7sar"]),
          },
          {
            title: "8 сар",
            dataIndex: "8sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["8sar"]),
          },
          {
            title: "9 сар",
            dataIndex: "9sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["9sar"]),
          },
          {
            title: "10 сар",
            dataIndex: "10sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["10sar"]),
          },
          {
            title: "11 сар",
            dataIndex: "11sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["11sar"]),
          },
          {
            title: "12 сар",
            dataIndex: "12sar",
            width: 50,
            align: "center",
            render: (value, record) => StatusRender(record["12sar"]),
          },
        ]}
        loading={false}
        pagination={false}
        hidePagination
        dataSource={data}
        hideAction
      />
    </Card>
  );
};

export default Monthly;
