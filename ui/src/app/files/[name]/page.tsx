import { getFileList } from "@/actions/fileList";
import { Button } from "@/components/ui/button";

interface FilesPageProps {
  params: {
    name: string;
  };
}
export default async function FilesPage({ params: { name } }: FilesPageProps) {
  const files = await getFileList();
  const list = files[name];
  if (!list) {
    return "Not found";
  }

  return (
    <div className="w-full flex flex-col gap-2 my-2 ">
      {list.map((file) => {
        return (
          <div className="flex w-full px-2 gap-2">
            <Button variant={"ghost"} className="justify-start grow-[1]">
              {file.name}
            </Button>
            <Button variant={"destructive"} className="justify-start">
              X
            </Button>
          </div>
        );
      })}
    </div>
  );
}
