import { Avatar, Badge } from "antd";
import React from "react";
import { ListProps } from "service/workers";
import GovBadge from "components/badge/workers";
import RightContent from "./rightContent";
import { Link } from "react-router-dom";
import user from "assets/icons/user-square.svg";
import chatbreakeOut from "assets/icons/chart-breakout-square.svg";
import Currency from "assets/icons/currency-dollar-circle.svg";
import fileCheck from "assets/icons/file-check-02.svg";
import Certicate from "assets/icons/certificate-02.svg";
import CustomPagination from "components/pagination";
import DateRight from "./dateRight";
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
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Avatar size={50} style={{ background: color }} shape="circle">
              {image}
            </Avatar>
            <div>
              <Link className="text-gray-900 gap-2" to={`${id}`}>
                <span className="mr-2 font-bold uppercase">
                  {name} {surname}
                </span>
              </Link>
              <div className="text-sm flex gap-2 text-[#475467]">
                <div>
                  Бүртгүүлсэн : <span className="font-bold">28/10/2012</span>
                </div>
                <Badge status="default" size="small" />
                <div>
                  Нас : <span className="font-bold">63</span>
                </div>
                <Badge status="default" size="small" />
                <div>МИ95091515</div>
              </div>
            </div>
            <div className="bg-[#F5F8F8] rounded-[14px] p-3">
              {/* <img src={Logo} alt="logo" /> */}
              <div className="font-sm font-semibold">
                Хөвсгөл “Ахмадын асрамж үйлчилгээний төв”
              </div>
              <div className="text-[#475467] font-normal text-xs">
                Өөрийн хүсэлтээр
              </div>
            </div>
          </div>
          <div className="flex gap-2 ml-16 text-sm font-medium text-[#475467]">
            <div className="flex items-center">
              <img src={user} alt="user" />
              <span>Хувийн хэрэг</span>
            </div>
            <div className="flex items-center">
              <img src={chatbreakeOut} alt="user" />
              <span>Хөгжлийн төлөвлөгөө</span>
            </div>
            <div className="flex items-center">
              <img src={Currency} alt="user" />
              <span>Тэтгэврийн мэдээлэл</span>
            </div>
            <div className="flex items-center">
              <img src={fileCheck} alt="user" />
              <span>Хоол зүйн карт</span>
            </div>
            <div className="flex items-center">
              <img src={Certicate} alt="user" />
              <span>Онош карт</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-12">
          <div>
            <RightContent />
          </div>
          <div>
            <DateRight />
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
