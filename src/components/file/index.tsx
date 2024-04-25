import FileIcon from "assets/icons/file.svg";
import { Link } from "react-router-dom";
import file from "service/file";
import { formatKB } from "utils/index";

type FileType = {
  size?: number;
  file_name?: string;
  path?: string;
};

export const File: React.FC<FileType> = ({ file_name, size, path }) => {
  return (
    <Link
      target="blank"
      to={path ? file.fileToUrl(path) : ''}
      className="flex bg-[#F5F8F8] px-4 py-2 rounded-lg gap-3 text-[#344054]"
    >
      <img src={FileIcon} alt="file" />
      <div className="flex flex-col gap-1">
        <div className="font-medium">{file_name}</div>
        <div>{formatKB(size!, 1)}</div>
      </div>
    </Link>
  );
};
