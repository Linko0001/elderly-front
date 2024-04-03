import { Line } from "@ant-design/charts";
import { EllipsisOutlined } from "@ant-design/icons";
import { CustomDashboardCard } from "components/card";

type Props = {
  data?: any;
  loading?: boolean;
};
export const ExpenseGraphic = ({ loading }: Props) => {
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
    <CustomDashboardCard
      title="Зардлын нормативын график"
      subTitle="Сүүлийн 1 жил"
      className="bg-white overflow-hidden"
      rightTop={<EllipsisOutlined rev={undefined} />}
    >
      <div className="relative overflow-hidden h-[320px]">
        <Line
          {...config}
          loading={loading}
          lineStyle={() => {
            return {
              lineWidth: 2,
            };
          }}
        />
      </div>
    </CustomDashboardCard>
  );
};
