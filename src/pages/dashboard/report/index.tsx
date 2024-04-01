import ProForm, { ProFormSelect } from "@ant-design/pro-form";
import React from "react";
import HalfYear from "./component/halfyear";
import Monthly from "./component/monthly";
import { Button, Card, Col, Row } from "antd";
import { IoAddCircleOutline } from "react-icons/io5";

const ReportDetail: React.FC = () => {
  return (
    <div>
      <Col span={4}>
        <Card className="custom-ant-card-padding-remove py-2 flex items-center justify-center mt-4">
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
      </Col>
      <Card className="mt-5 ">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <p className="text-lg p-0 m-0 font-semibold">
              Худалдан авах ажиллагааны тайлан мэдээ
            </p>
            <p className="text-base p-0 m-0 text-[#144E5A] font-semibold">
              Тухай бүр
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex flex-col mt-1">
              <div className="flex gap-1 items-center text-base m-0 p-0">
                <p className="text-base font-semibold p-0 m-0">Төлөв:</p>
                <p className="text-[#F79009] text-base font-semibold p-0 m-0">
                  Тайлан оруулах хугацаа болсон
                </p>
              </div>
              <div className="flex gap-1 m-0 p-0">
                <p className="text-base p-0 m-0">Сүүлд шинэчилсэн</p>
                <p className="font-semibold text-base p-0 m-0">2024-03-05</p>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <Button size="large" className="flex items-center font-semibold">
                Харах
              </Button>
              <Button
                className="flex items-center font-semibold"
                type="primary"
                size="large"
                icon={<IoAddCircleOutline size={20} />}
              >
                Мэдээ нэмэх
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Monthly />
      <div className="mt-5">
        <HalfYear />
      </div>
    </div>
  );
};

export default ReportDetail;
