import { Pie, PieConfig } from "@ant-design/charts";
import { Flex } from "antd";
import { CareCenterDetail } from "service/dashboard/types";

const colors = [
  { type: "Харааны", value: 27, color: "#69C0FF" },
  { type: "Сэтгэцийн", value: 25, color: "#B37FEB" },
  { type: "Хөдөлгөөний", value: 18, color: "#FF9C6E" },
  { type: "Хэл ярианы", value: 15, color: "#FF85C0" },
  { type: "Сонсголын", value: 10, color: "#95DE64" },
  { type: "Хавсарсан", value: 5, color: "#FF7875" },
];

type Props = {
  data?: CareCenterDetail["care_center"]["disability"]["types"];
};
export const SpecialNeedType = ({ data }: Props) => {
  const config: PieConfig = {
    data: data,
    angleField: "total",
    colorField: "name",
    innerRadius: 0.4,
    label: {
      text: "total",
      style: {
        fontWeight: "bold",
      },
    },
    legend: false,
    style: {
      fill: ({ name }: { name: any }) => {
        return colors?.find((el) => el.type === name)?.color;
      },
    },
  };

  return (
    <Flex gap={24} className=" min-h-[200px]  justify-center xl:justify-normal">
      <Pie {...config} height={200} width={200} />
      <div className="space-y-2">
        <div className="font-semibold text-base text-gray-900 ">
          Тусгай хэрэгцээний төрөл
        </div>
        {data?.map((el, key) => {
          const color = colors.find((dt) => dt.type === el.name)?.color;
          return (
            <div key={key}>
              {/* Indicator */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div
                    className="w-2 h-2  rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <div className="text-scale-600 text-sm ml-2">{el.name}</div>
                </div>
                <div className="  text-scale-600 text-sm ">{el.total}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Flex>
  );
};
