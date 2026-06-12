import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { FileText, Code2, Database, Search, ChevronDown, User, FileJson } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "业务需求清单", icon: FileText },
    { path: "/tech-list", label: "技术需求清单", icon: Code2 },
    { path: "/schema", label: "数据结构查询", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="h-[60px] bg-white border-b border-gray-200 fixed top-0 w-full z-10 px-4 flex items-center justify-between">
        <div className="flex items-center gap-6 flex-1">
          <div className="font-bold text-lg text-slate-800">
            业务需求 To 技术需求批量分析平台
          </div>
          <div className="bg-slate-100 text-slate-700 px-3 py-1 rounded-md text-sm font-medium border border-slate-200">
            当前项目: 财政奖励项目
          </div>
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="搜索需求编号、标题、数据源、模型" 
              className="w-full pl-9 bg-gray-50 border-gray-200 focus-visible:ring-slate-300 text-sm"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
          <Avatar className="h-8 w-8 bg-blue-100 text-blue-700">
            <AvatarFallback className="text-xs font-semibold bg-blue-100 text-blue-700">A</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-slate-700">业务顾问A</span>
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </div>
      </header>

      <div className="flex flex-1 pt-[60px]">
        {/* Left Sidebar */}
        <aside className="w-[220px] bg-white border-r border-gray-200 fixed h-[calc(100vh-60px)] z-10 flex flex-col py-4">
          <nav className="flex-1 px-2 space-y-1">
            {navItems.map((item) => {
              const isActive = location === item.path || 
                (item.path === "/" && location.startsWith("/biz/")) ||
                (item.path === "/tech-list" && location.startsWith("/tech/"));
                
              return (
                <Link key={item.path} href={item.path} className="block">
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm ${
                    isActive 
                      ? "bg-slate-100 text-slate-900 font-medium" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}>
                    <item.icon className={`h-4 w-4 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-[220px] p-6 max-w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
