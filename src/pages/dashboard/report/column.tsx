import { ProColumns } from "@ant-design/pro-table";
import Badge from "components/badge";
import { IProgress, ITag, RenderProductStatus } from "components/index";
import dayjs from "dayjs";
import { Product } from "service/product/type";
import {
  capitalizate,
  diffDates,
  isValidDate,
  moneyFormat,
  tableCellFixed,
} from "utils/index";
import { Avatar } from "antd";

export const FamilyName: ProColumns<any> = {
  ...tableCellFixed(100),
  dataIndex: "title",
  title: "Ургийн овог",
  align: "left",
  width: 100,
  // render: (_, record) => (
  //   <div className="flex gap-2">
  //     <Avatar
  //       shape="circle"
  //       style={{ backgroundColor: "" }}
  //       size={25}
  //       src={record.images[0]}
  //     >
  //       {/* {record.images[0]} */}
  //     </Avatar>
  //     <span className="">{record.brand}</span>
  //   </div>
  // ),
};

export const LastName: ProColumns<any> = {
  ...tableCellFixed(80),
  dataIndex: "last_name",
  title: "Овог",
  render: (_, record) => record.last_name,
};

export const FirstName: ProColumns<any> = {
  ...tableCellFixed(80),
  dataIndex: "first_name",
  title: "Нэр",
  render: (_, record) => <span className="">{record.first_name}</span>,
};

export const RegisterID: ProColumns<any> = {
  ...tableCellFixed(120),
  dataIndex: "rd",
  align: "center",
  title: "Регистрийн дугаар",
  render: (_, record) => <span className="ml-2">{record.rd}</span>,
};

export const Gender: ProColumns<any> = {
  ...tableCellFixed(100),
  dataIndex: "service",
  title: "Хүйс",
  render: (_, record) => `${record.discountPercentage || "-"}`,
};

export const ProductColumnLimitation: ProColumns<any> = {
  ...tableCellFixed(150),
  dataIndex: "has_limit",
  title: "Limitation",
  render: (_, record) => (
    <ITag value={record.has_limit ? "Limited" : "Unlimited"} />
  ),
};
