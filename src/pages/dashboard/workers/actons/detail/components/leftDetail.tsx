import { Avatar } from "antd";
import dayjs from "dayjs";
import React from "react";
import { WorkerList } from "service/workers/type";

const LeftDetail: React.FC<any> = ({ data }) => {
  const color = "#146135";
  const avatar = "AA";
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-center flex-col items-center">
        <div>
          <Avatar shape="circle" style={{ backgroundColor: color }} size={80}>
            {avatar.toUpperCase()}
          </Avatar>
          <div className="text-xl text-[#667085] font-medium">
            {data.last_name}
          </div>
          <div className="text-2xl font-medium pr-2">{data.first_name}</div>
        </div>
        <div className="h-px bg-[#EAECF0] mb-2 mt-2 w-full"></div>
      </div>
      <>
        <div className="mt-2">
          <h3 className="font-semibold text-base">Ерөнхий мэдээлэл</h3>
        </div>
        <div className="pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1  mt-2">Албан тушаал:</p>
          <p className="font-semibold   mt-1">{data.position}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1  mt-1">
            Үндсэн ажилтан эсэх:
          </p>
          <p className="font-semibold  mt-1">{data.position}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Ангилал:</p>
          <p className="font-semibold  mt-1">{data.position}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Ургийн овог:</p>
          <p className="font-semibold  mt-1">{data.family_name}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Төрсөн огноо:</p>
          <p className="font-semibold  mt-1">
            {dayjs(data.birth_date).format("YYYY-MM-DD")}
          </p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Хүйс:</p>
          <p className="font-semibold  mt-1">
            {data.gender === "male" ? "Эр" : "Эм"}
          </p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Цахим шуудан:</p>
          <p className="font-semibold  mt-1">{data.email}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Утасны дугаар:</p>
          <p className="font-semibold  mt-1">{data.phone}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">
            Хөгжлийн бэрхшээлтэй эсэх:
          </p>
          <p className="font-semibold  mt-1">
            {data.is_disability ? "Тийм" : "Үгүй"}
          </p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Нийт ажилласан жил:</p>
          <p className="font-semibold  mt-1">{data.year}</p>
        </div>
        <div className="mb-1 pt-0 mt-0 grid grid-cols-2 gap-16">
          <p className="text-[#475467] col-span-1 mt-1">Ажилласан жил:</p>
          <p className="font-semibold  mt-1">{data.all_year}</p>
        </div>
        <div className="h-px bg-[#EAECF0] mb-2 mt-1 w-full"></div>
      </>
    </div>
  );
};

export default LeftDetail;
