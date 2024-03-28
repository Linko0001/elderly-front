import ProForm, { ProFormSelect } from "@ant-design/pro-form";
import React from "react";
import HalfYear from "./component/halfyear";
import Monthly from "./component/monthly";
import { Card } from "antd";

const ReportDetail: React.FC = () => {
  return (
    <div>
      <Card>
        <ProForm
          layout="inline"
          submitter={false}
          initialValues={{ year: 2024 }}
        >
          <ProFormSelect
            label="Тайлант он"
            name="year"
            fieldProps={{
              size: "small",
            }}
            placeholder="Тайлант он"
            options={[
              {
                value: 2023,
                label: 2023,
              },
              {
                value: 2024,
                label: 2024,
              },
            ]}
          />
        </ProForm>
      </Card>

      <Monthly />
      <div className="mt-5">
        <HalfYear />
      </div>
    </div>
  );
};

export default ReportDetail;
