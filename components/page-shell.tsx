import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import QuickRfqPopover from "@/components/quick-rfq-popover";

interface PageShellProps {
  children: React.ReactNode;
}

/**
 * 全站页面统一框架：含纯 CSS 滚动进度条、顶部导航、主内容区、页脚与原生 popover 快捷询盘
 */
export default function PageShell({ children }: PageShellProps) {
  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <QuickRfqPopover />
    </>
  );
}
