import { Line, Tiny } from "@ant-design/charts";

const AreaPlot = () => {
  const data = [0, 0, 0, 887, 709, 697, 750, 875, 763, 730, 825, 1092].map(
    (value, index) => ({ value, index: index + 1 })
  );
  const config = {
    data,
    xField: "index",
    yField: "value",
    seriesField: "name",

    color: [
      "#5B8FF9", //blue
      "#5AD8A6", //green
      "#5D7092", //grey
    ],
  };

  return (
    <div style={{ minWidth: "600px", maxWidth: "100%" }}>
      <Line
        {...config}
        height={250}
        lineStyle={() => {
          return {
            lineWidth: 2,
          };
        }}
      />
    </div>
  );
};

export default AreaPlot;
