import { redirect } from "next/navigation";

// 默认将根路径重定向至英文主入口，保留历史英文路径兼容
export default function RootPage() {
  redirect("/en/");
}
