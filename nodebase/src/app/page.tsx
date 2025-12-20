import prisma from "@/lib/db";
import { caller } from "@/trpc/server";
import { json } from "stream/consumers";

const Page = async () => {
  const users = await caller.getUsers();
  return (
    <div className="min-h-screen min-w-screen flex items-center justify-center">
      {JSON.stringify(users)}
    </div>
  );
}

export default Page;