import { Pie } from "@ant-design/charts";

const CustomPie = ({ data }: { data: any }) => {
  return (
    <Pie
      data={data}
      angleField="value"
      colorField="type"
      innerRadius={0.6}
      label={false}
      // label={{
      //   text: ({ type, value }: { type: string; value: number }) => {
      //     return `${type}: ${value}`;
      //   },
      //   type: "inner",
      //   offset: "-50%",
      //   style: { textAlign: "center", fontSize: 16 },
      //   autoRotate: false,
      //   content: ({ type, value }: { type: string; value: number }) => {
      //     return `${type}: ${value}`;
      //   },
      // }}
      legend={{
        size: 16,
        color: {
          title: true,
          position: "right",
          rowPadding: 5,
          style: {
            fontSize: 16,
          },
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
      width={280}
      height={110}
    />
  );
};

export default CustomPie;
