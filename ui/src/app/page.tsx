import { getFileList } from "@/actions/fileList";
import UserInfo from "@/components/UserInfo";
import { Button } from "@/components/ui/button";
import { getServerAuthSession } from "@/server/auth";
import Link from "next/link";
export const dynamic = "dynamic";

export default async function HomePage() {
  const authSession = await getServerAuthSession(); //(1)
  await getFileList();
  if (!authSession?.user) {
    return (
      <main className="flex items-center justify-center h-screen">
        {!authSession?.user && (
          <Link
            className="font-medium mt-2 text-blue-600 hover:underline"
            href="/login"
          >
            Login
          </Link>
        )}
      </main>
    );
  }
  const files = await getFileList();

  return (
    <main className="flex h-[100%-4rem]">
      <div className="flex flex-col gap-2 items-start">
        {Object.keys(files).map((key) => {
          return (
            <Button asChild variant={"link"}>
              <Link href={`files/${key}`}>{key}</Link>
            </Button>
          );
        })}
      </div>
      {/* {files?.map((file) => {
        if (file?.children) {
          <Button asChild>
            <Link href={`files/${file.path}`}>{file.base}</Link>
          </Button>;
        }
        return null;
      })} */}
    </main>
  );
}
