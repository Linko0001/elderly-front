import { Pie } from "@ant-design/charts";
import { WhiteCard } from "components/card";
import { moneyFormat } from "utils/index";

interface StatisticsProps {
  capacity: number;
  used: number;
  remaining: number;
}

const Statistics = ({ capacity, used, remaining }: StatisticsProps) => {
  const movement = [
    {
      label: "Шилжсэн",
      key: "asd",
      value: 0,
    },
    {
      label: "Албадан",
      key: "sdf",
      value: 0,
    },
    {
      label: "Сайн дур",
      key: "dfg",
      value: 0,
    },
    {
      label: "Сайн дур",
      key: "fgh",
      value: 0,
    },
  ];
  const donation = [
    {
      label: "Мөнгөн дүн",
      key: "g",
      value: 0,
    },
    {
      label: "Бараа бүтээгдэхүүн",
      key: "asdf",
      value: 0,
    },
  ];

  const data = [
    { type: "Төсөв", value: 0, color: "#144E5A" },
    { type: "Худалдан авалт", value: 0, color: "#416D74" },
    { type: "ҮАЗардал", value: 0, color: "#A0B6BA" },
  ];

  return (
    <div className=" grid grid-cols-1 lg:grid-cols-2 gap-4">
      <WhiteCard title="Нийт үйлчлүүлэгч" secondTitle="Сул орны тоо">
        <div className="flex items-center justify-between">
          <div className="text-3xl font-semibold text-[#DD695C]">
            {used}
            <span className=" text-gray-600">/</span>
            <span className="text-base font-medium text-gray-600">
              {capacity}
            </span>
          </div>
          <div className="text-3xl font-semibold text-[#144E5A]">
            {remaining}
          </div>
        </div>
      </WhiteCard>
      <WhiteCard title="Шилжилт хөдөлгөөн">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {movement.map((item) => (
            <div
              className="w-full flex items-center justify-between"
              key={item.key}
            >
              <div className="text-sm font-gray-900">{item.label}</div>
              <div className="text-sm font-gray-900">{item.value}</div>
            </div>
          ))}
        </div>
      </WhiteCard>
      <WhiteCard title="Төсөв төлөвлөгөө">
        <div className="flex flex-col gap-2">
          {donation.map((item) => (
            <div
              className="w-full flex items-center justify-between"
              key={item.key}
            >
              <div className="text-sm font-gray-900">{item.label}</div>
              <div className="text-sm font-gray-900">
                {moneyFormat(item.value, "mnt")}
              </div>
            </div>
          ))}
        </div>
      </WhiteCard>
      <WhiteCard title="Төсөв төлөвлөгөө">
        {/* <CustomPie data={data} /> */}
        <Pie
          height={100}
          data={data}
          angleField="value"
          colorField="type"
          innerRadius={0.6}
          label={false}
          //   legend={false}
          legend={{
            // color: {
            //   title: false,
            //   position: "right",
            //   rowPadding: 5,
            // },
            size: 16,
            color: {
              title: true,
              position: "right",
              rowPadding: 5,
              style: {
                fontSize: 16,
              },
              //   labelFormatter: (text) => {
              //     return `${text} ${moneyFormat(
              //       data.find((e) => e.type === text)?.value,
              //       "mnt"
              //     )}`;
              //   },
            },
          }}
          radius={1.4}
          tooltip={{
            title: {
              field: "type",
            },
            value: "value",
          }}
          autoFit
          colors={["#144E5A", "#416D74", "#A0B6BA"]}
          //   style={{
          //     fill: ({ type }: any) => {
          //       if (type === "Төсөв") {
          //         return "#144E5A";
          //       }
          //       if (type === "Худалдан авалт") {
          //         return "#416D74";
          //       }
          //       if (type === "ҮАЗардал") {
          //         return "#A0B6BA";
          //       }
          //       return "#CFDADC";
          //     },
          //   }}
        />
      </WhiteCard>
    </div>
  );
};

export default Statistics;
