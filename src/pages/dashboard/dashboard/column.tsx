import { Column } from "@ant-design/charts";

const ColumnCard = () => {
  const data = [0, 0, 0, 887, 709, 697, 750, 875, 763, 730, 825, 1092].map(
    (value, index) => ({ value, index: index + 1 })
  );
  const config = {
    data: data,
    xField: "index",
    yField: "value",
  };
  return (
    <Column
      {...config}
      viewStyle={{
        color: "#69C0FF",
        fill: "#69C0FF",
      }}
    />
  );
};

export default ColumnCard;
