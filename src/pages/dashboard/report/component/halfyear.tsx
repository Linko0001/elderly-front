import { CheckCircleTwoTone, MinusCircleTwoTone } from "@ant-design/icons";
import { ProColumns } from "@ant-design/pro-table";
import { Card, Tag } from "antd";
import { ExportButton, ITable } from "components/index";
import SymbolInformation from "components/symbol-information";
import InitTableHeader from "components/table-header";
import { exportFromTable } from "utils/export";
import StatusRender from "./status-render";

export interface DataInterface {
  title: string
  type: string
  hugatsaa: string
  "half_year": number,
  "end_year": number,
}

const columns: ProColumns<DataInterface>[] = [
  {
    title: "Нэр",
    dataIndex: "title",
  },
  {
    title: "Төрөл",
    dataIndex: "type",
    width: 100,
    render: (value) => <Tag style={{ color: "#027A48", background: "#ECFDF3" }} bordered={false}>{value}</Tag>
  },
  {
    title: "Мэдээлэл оруулах хугацаа",
    dataIndex: "hugatsaa",
    width: 200,
  },
  {
    title: "Хагас жил",
    dataIndex: "half_year",
    width: 100,
    align: "center",
    render: (value, record) => StatusRender(record["half_year"] || 1)
  },
  {
    title: "Жилийн эцэс",
    dataIndex: "end_year",
    width: 100,
    align: "center",
    render: (value, record) => StatusRender(record["end_year"])
  },
];

const data = [
  {
    title: "Худалдан авах ажиллагааны төлөвлөгөө",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "half_year": 1,
    "end_year": 1,
  },
  {
    title: "Дараа жилийн төсвийн төсөл",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "half_year": 2,
    "end_year": 1,
  },
  {
    title: "Батлагдсан төсөв",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "half_year": 2,
    "end_year": 1,
  },
  {
    title: "Санхүүгийн тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "half_year": 1,
    "end_year": 2,
  },
  {
    title: "Үйл ажиллагааны тайлан",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "half_year": 2,
    "end_year": 3,
  },
  {
    title: " Байгууллагын үйл ажиллагааны мэдээ",
    type: "Гүйцэтгэл",
    hugatsaa: "Сар бүрийн 15-ны дотор",
    "half_year": 1,
    "end_year": 4,
  }
];

const HalfYear: React.FC = () => {
  return (
    <Card bodyStyle={{ padding: 0 }} className="mt-4 p-2 ">
      <div style={{ borderBottom: "1px solid #EAECF0" }} className="mt-3 mx-5">
        <InitTableHeader
          search=""
          customHeaderTitle="Хагас жил бүр"
          hideCreate
          toolbarItems={
            <div className="flex gap-2">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Ажилчдын жагсаалт"],
                    window.document.getElementById(
                      "main-table"
                    ) as HTMLElement,
                    window
                  );
                }}
              />
              <SymbolInformation />
            </div>
          }
        />
      </div>

      <ITable
        create={false}
        columns={columns}
        hidePagination
        pagination={false}
        loading={false}
        dataSource={data}
        hideAction
      />
    </Card>
  );
};

export default HalfYear
