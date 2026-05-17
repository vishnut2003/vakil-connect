import { Footer } from "./footer";
import { Header } from "./header";

type BasicLayoutProps = {
  children: React.ReactNode;
};

export function BasicLayout({ children }: BasicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default BasicLayout;
