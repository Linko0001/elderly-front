import { BidirectionalBar } from "@ant-design/charts";

const CustomBar = () => {
  const data = [
    {
      country: "a",
      a: 13.4,
      b: 12.3,
    },
    {
      country: "b",
      a: 14.4,
      b: 6.3,
    },
    {
      country: "c",
      a: 18.4,
      b: 8.3,
    },
  ];
  const config = {
    data,
    xField: "country",
    yField: ["a", "b"],
  };
  return (
    <BidirectionalBar
      layout={"horizontal"}
      {...config}
      label={false}
      legend={false}
      yField={["a", "b"] as any}
      xField="country"
      height={150}
      width={200}
    />
  );
};

export default CustomBar;
