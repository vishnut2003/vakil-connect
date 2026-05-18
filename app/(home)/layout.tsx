import BasicLayout from "@/layouts/basic-layout";

export default function HomeGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BasicLayout>{children}</BasicLayout>;
}
