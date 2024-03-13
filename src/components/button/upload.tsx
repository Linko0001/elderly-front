import {
  ProFormUploadButton,
  ProFormUploadButtonProps,
  ProFormUploadDragger,
  ProFormUploadDraggerProps,
} from "@ant-design/pro-form";
import { FieldRequireMessage } from "config";
import EditIcon from "assets/icons/featured-icon.svg";
import { ExportButton } from "./import_export";
import { CloudDownloadOutlined, DeleteTwoTone, EyeFilled, EyeOutlined } from "@ant-design/icons";
import FilesImage from "assets/icons/files.svg";
import Trash from "assets/icons/trash.svg";
import { formatKB, formatMB } from "utils/index";
import { Link } from "react-router-dom";
<<<<<<< HEAD
import file from "service/file";
=======
import { Button } from "antd";
>>>>>>> 16294b78d8537381ed471941732dd5f045d3cca1
type PropsDragger = ProFormUploadDraggerProps & {
  validator?: (value: any) => Promise<any>;
  required?: boolean;
};
export const UploadDraggerButton = ({
  validator,
  required = true,
  ...rest
}: PropsDragger) => {
  return (
    <div id={`${rest.name}`}>
      <ProFormUploadDragger
        {...rest}
        title={
          <div className="w-full h-full space-x-2 text-sm text-gray-600">
            <div className="text-primary">
              <div>
                <img src={EditIcon} />
              </div>
              <span className=" font-semibold  text-[#144E5A] mr-1">
                Файл оруулах
              </span>
            </div>
            <div className="">SVG,PNG,JPG or GIF (Хэмжээ :800*400px)</div>
          </div>
        }
        icon={false}
        description={false}
        fieldProps={{
          beforeUpload: (file) => false,
          listType: "picture",
          multiple: true,
          ...{ ...(rest.fieldProps && rest.fieldProps) },
        }}
        rules={
          required
            ? validator
              ? [
                  {
                    required: true,
                    validator: (_, value) => {
                      return validator(value);
                    },
                  },
                ]
              : [
                  {
                    message: FieldRequireMessage,
                    required: true,
                  },
                ]
            : undefined
        }
      />
    </div>
  );
};

type PropsUpload = ProFormUploadButtonProps & {};

export const UploadButton = ({
  title = "Файл хавсаргах",
  required = true,
  label = "Файл",
  ...rest
}: PropsUpload) => {
  return (
    <div id={`${rest.name}`} className="custom-btn-remove-bg">
      <ProFormUploadButton
        {...rest}
        title={title}
        label={label}
        // max={1}
        width={400}
        fieldProps={{
          beforeUpload: (_) => false,
          multiple: true,
<<<<<<< HEAD
          itemRender: (originNode, files, fileList, actions) => {
            console.log(files, "sd");
            return (
              <div className="bg-[#E7EDEE] flex justify-between items-center   rounded-xl p-4 my-2">
                <Link
                  to={file.fileToUrl(files.url || "") || "#"}
                  target="_blank"
                >
                  <div className="flex gap-3 items-center justify-center">
                    <img src={FilesImage} alt="file image" />
                    <div className="flex flex-col">
                      <p className="text-sm font-medium m-0 p-0">
                        {files.name}
                      </p>
                      <p className="text-[#475467] font-normal text-sm p-0 m-0">
                        {formatMB(files.size!, 1)}
                      </p>
                    </div>
                  </div>
                </Link>
                <img src={Trash} alt="trash" onClick={() => actions.remove()} />
              </div>
=======
          itemRender: (originNode, file, fileList, actions) => {
            return (

              <div className="flex justify-between items-center bg-[#E7EDEE] rounded-xl p-4 my-2">
                <div className="flex gap-3 items-center justify-center">
                  <img src={FilesImage} alt="file image" />
                  <div className="flex flex-col">
                    <p className="text-sm font-medium m-0 p-0">{file.name}</p>
                    <p className="text-[#475467] font-normal text-sm p-0 m-0">
                      {formatKB(file.size!, 1)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row gap-1">
                  <Link to={file.url || '#'} target="_blank">
                    <Button icon={<EyeOutlined rev={undefined} />} type="default" className="px-2 border-none"></Button>
                  </Link>
                  <Button onClick={() => actions.remove()} className="px-2 border-none" icon={<DeleteTwoTone twoToneColor="#DD695C" rev={undefined} />}></Button>
                  {/* <img src={Trash} alt="trash" onClick={() => actions.remove()} /> */}
                </div>
              </div>

>>>>>>> 16294b78d8537381ed471941732dd5f045d3cca1
            );
          },
        }}
        className="w-full"
        icon={<CloudDownloadOutlined rev={undefined} />}
        rules={
          required
            ? [
                {
                  message: FieldRequireMessage,
                  required: true,
                },
              ]
            : undefined
        }
      />
    </div>
  );
};
