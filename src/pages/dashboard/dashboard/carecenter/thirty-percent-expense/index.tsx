import { Column } from "@ant-design/charts";
import { EllipsisOutlined } from "@ant-design/icons";
import { CustomDashboardCard } from "components/card";
import { CareCenterDetail } from "service/dashboard/types";

type Props = {
  data?: CareCenterDetail;
  loading?: boolean;
};
export const ThirtyPercentGraphic = ({ loading }: Props) => {
  const data = [0, 0, 0, 887, 709, 697, 750, 875, 763, 730, 825, 1092].map(
    (value, index) => ({ value, index: index + 1 })
  );
  const config = {
    data: data,
    xField: "index",
    yField: "value",
  };
  return (
    <CustomDashboardCard
      title="30% зарцуулалтын график"
      subTitle="Сүүлийн 1 жил"
      rightTop={<EllipsisOutlined rev={undefined} />}
      className="bg-white overflow-hidden relative  "
    >
      <div className="max-h-[747px]">
        <Column
          {...config}
          loading={loading}
          style={{
            fill: () => "#69C0FF",
          }}
          autoFit
        />
      </div>
    </CustomDashboardCard>
  );
};
