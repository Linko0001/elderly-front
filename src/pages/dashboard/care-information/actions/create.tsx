import ProForm, {
  ModalForm,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  StepsForm,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, message } from "antd";
import { useEffect, useRef } from "react";
import { CreateElderlyInput } from "service/elderly/types";
import { default as file } from "service/file";
import { ActionComponentProps } from "types";
import { FaRegSave } from "react-icons/fa";
import { ArrowRightOutlined, SaveOutlined } from "@ant-design/icons";

export const Create = ({
  ...rest
}: ActionComponentProps<CreateElderlyInput>) => {
  const formRef = useRef<ProFormInstance<CreateElderlyInput>>();

  // const update = useRequest(user.update, {
  //   manual: true,
  //   onSuccess: () => message.success("Амжилттай хадгаллаа"),
  //   onError: (err) => message.error(err.message),
  // });

  useEffect(() => {
    formRef.current?.resetFields();
  }, []);

  const upload = useRequest(file.upload, {
    manual: true,
    onError: (err) => message.error(err.message),
  });

  const waitTime = (time: number = 100) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, time);
    });
  };

  return (
    <ModalForm
      open={rest.open}
      title="Ажилтан нэмэх"
      width={1000}
      formRef={formRef}
      autoFocusFirstInput
      modalProps={{
        destroyOnClose: true,
        onCancel: rest.onCancel,
      }}
      onFinish={async (values) => {
        await waitTime(2000);
        console.log(values);
        message.success("提交成功");
        return true;
      }}
      submitter={false}
      className="darkhaa"
    >
      <StepsForm<{
        name: string;
      }>
        stepsProps={{
          progressDot: true,
        }}
        containerStyle={{
          width: "100%",
        }}
        // stepsRender={(steps) => <div>aa</div>}
        formRef={formRef}
        onFinish={async () => {
          await waitTime(1000);
          message.success("提交成功");
        }}
        formProps={{
          validateMessages: {
            required: "此项为必填项",
          },
        }}
        submitter={{
          // Configure the button text
          searchConfig: {
            resetText: "reset",
            submitText: "submit",
          },
          // Configure the properties of the button
          resetButtonProps: {
            style: {
              // Hide the reset button
              display: "none",
            },
          },
          submitButtonProps: {},

          // Fully customize the entire area
          render: (props, doms) => {
            console.log(props);
            return [
              <Button
                key="rest"
                type="default"
                icon={<SaveOutlined rev={undefined} />}
                onClick={() => props.form?.resetFields()}
              >
                Түр хадгалах
              </Button>,
              <Button
                key="rest"
                type="default"
                icon={<SaveOutlined />}
                onClick={() => props.form?.resetFields()}
              >
                Түр хадгалах
              </Button>,
              <Button
                key="submit"
                type="primary"
                icon={<ArrowRightOutlined />}
                onClick={() => props.form?.submit?.()}
              >
                Дараагийнх
              </Button>,
            ];
          },
        }}
      >
        <StepsForm.StepForm<{
          name: string;
        }>
          name="base"
          className="w-full"
          title="Үйлчлүүлэгчийн хувийн мэдээлэл"
          onFinish={async () => {
            console.log(formRef.current?.getFieldsValue());
            await waitTime(2000);
            return true;
          }}
        >
          <ProFormText
            name="name"
            label="实验名称"
            width="md"
            tooltip="最长为 24 位，用于标定的唯一 id"
            placeholder="请输入名称"
            rules={[{ required: true }]}
          />
          <ProFormDatePicker name="date" label="日期" />
          <ProFormDateRangePicker name="dateTime" label="时间区间" />
          <ProFormTextArea
            name="remark"
            label="备注"
            width="lg"
            placeholder="请输入备注"
          />
        </StepsForm.StepForm>
        <StepsForm.StepForm<{
          checkbox: string;
        }>
          name="checkbox"
          title="设置参数"
          stepProps={{
            description: "这里填入运维参数",
          }}
          onFinish={async () => {
            console.log(formRef.current?.getFieldsValue());
            return true;
          }}
        >
          <ProFormCheckbox.Group
            name="checkbox"
            label="迁移类型"
            width="lg"
            options={["结构迁移", "全量迁移", "增量迁移", "全量校验"]}
          />
          <ProForm.Group>
            <ProFormText name="dbname" label="业务 DB 用户名" />
            <ProFormDatePicker
              name="datetime"
              label="记录保存时间"
              width="sm"
            />
            <ProFormCheckbox.Group
              name="checkbox"
              label="迁移类型"
              options={["完整 LOB", "不同步 LOB", "受限制 LOB"]}
            />
          </ProForm.Group>
        </StepsForm.StepForm>
        <StepsForm.StepForm
          name="time"
          title="发布实验"
          stepProps={{
            description: "这里填入发布判断",
          }}
        >
          <ProFormCheckbox.Group
            name="checkbox"
            label="部署单元"
            rules={[
              {
                required: true,
              },
            ]}
            options={["部署单元1", "部署单元2", "部署单元3"]}
          />
          <ProFormSelect
            label="部署分组策略"
            name="remark"
            rules={[
              {
                required: true,
              },
            ]}
            initialValue="1"
            options={[
              {
                value: "1",
                label: "策略一",
              },
              { value: "2", label: "策略二" },
            ]}
          />
          <ProFormSelect
            label="Pod 调度策略"
            name="remark2"
            initialValue="2"
            options={[
              {
                value: "1",
                label: "策略一",
              },
              { value: "2", label: "策略二" },
            ]}
          />
        </StepsForm.StepForm>
      </StepsForm>
    </ModalForm>
  );
};
