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
import { Offer } from "service/report/types";

export const FamilyName: ProColumns<Offer, any> = {
  ...tableCellFixed(150),

  dataIndex: "title",
  title: "Ургийн овог",
  align: "left",
  render: (_, record) => (
    <div className="flex gap-2">
      <Avatar
        shape="circle"
        style={{ backgroundColor: "" }}
        size={25}
        src={record.images[0]}
      >
        {/* {record.images[0]} */}
      </Avatar>
      <span className="">{record.brand}</span>
    </div>
  ),
};

export const LastName: ProColumns<Offer, any> = {
  ...tableCellFixed(100),
  dataIndex: "price",
  title: "Овог",
  render: (_, record) => record.price,
};

export const FirstName: ProColumns<Offer, any> = {
  ...tableCellFixed(150),
  dataIndex: "title",
  title: "Нэр",
  render: (_, record) => <span className="">{record.title}</span>,
};

export const RegisterID: ProColumns<Offer, any> = {
  ...tableCellFixed(150),
  dataIndex: "stock",
  align: "center",
  title: "Регистрийн дугаар",
  render: (_, record) => <span className="">{record.stock}</span>,
};

export const Gender: ProColumns<Offer, any> = {
  ...tableCellFixed(100),
  dataIndex: "service",
  title: "Хүйс",
  render: (_, record) => `${record.discountPercentage || "-"}`,
};

export const ProductColumnLimitation: ProColumns<Offer, any> = {
  ...tableCellFixed(150),
  dataIndex: "has_limit",
  title: "Limitation",
  render: (_, record) => (
    <ITag value={record.has_limit ? "Limited" : "Unlimited"} />
  ),
};
