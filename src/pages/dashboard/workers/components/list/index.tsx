import { Avatar, Badge } from "antd";
import React from "react";
import { ListProps } from "service/workers";
import GovBadge from "components/badge/workers";
import RightContent from "../rightContent/index";
import { Link } from "react-router-dom";
import Phone from "assets/icons/phone.svg";
import Email from "assets/icons/email.svg";
import CustomPagination from "components/pagination";
const color = "#144E5A";

const List: React.FC<ListProps> = ({
  image,
  name,
  surname,
  registrationNumber,
  state,
  date,
  email,
  phone,
  id,
}) => {
  return (
    <div
      className="bg-white w-full"
      style={{
        borderTop: "1px solid #EAECF0",
      }}
    >
      <div className="w-full flex items-center p-4 justify-between">
        <div className="flex items-center gap-4">
          <Avatar size={36} style={{ background: color }} shape="circle">
            {image}
          </Avatar>
          <div className="font-bold uppercase">
            <Link className="text-gray-900" to={`${id}`}>
              {name}
            </Link>
          </div>
          <div>{surname}</div>
          <GovBadge status={state} />
          <Badge status="default" size="small" />
          <div className="text-[#475467]">{registrationNumber}</div>
          <Badge status="default" size="small" />
          <div className="flex gap-1 pt-1">
            <div className="text-[#475467]">
              <img src={Phone} alt="phone" className="pt-1" />
            </div>
            <div className="text-[#475467]">{phone}</div>
          </div>
          <Badge status="default" size="small" />
          <div className="flex gap-1 pt-1">
            <div className="text-[#475467]">
              <img src={Email} alt="email" className="pt-1" />
            </div>
            <div className="text-[#475467]">{email}</div>
          </div>
        </div>
        <div>
          <RightContent />
        </div>
      </div>
    </div>
  );
};

export default List;
