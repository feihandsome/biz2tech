import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { businessRequirements } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Upload, Download, Plus, DownloadCloud } from "lucide-react";

export default function BizList() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">业务需求清单</h1>
            <p className="text-slate-500 mt-1">展示业务用户或业务顾问输入/上传的原始业务需求</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-slate-600">
              <DownloadCloud className="h-4 w-4 mr-2" />
              下载模板
            </Button>
            <Button variant="outline" size="sm" className="text-slate-600">
              <Upload className="h-4 w-4 mr-2" />
              批量上传
            </Button>
            <Button variant="outline" size="sm" className="text-slate-600">
              <Download className="h-4 w-4 mr-2" />
              导出业务需求
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              新增单条需求
            </Button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">需求编号</label>
            <Input placeholder="输入需求编号" className="h-9" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">需求标题</label>
            <Input placeholder="输入需求标题" className="h-9" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">负责人</label>
            <Input placeholder="输入负责人" className="h-9" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">业务模块</label>
            <Select defaultValue="all">
              <SelectTrigger className="h-9">
                <SelectValue placeholder="选择业务模块" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="czfh">财政奖励</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[120px]">需求编号</TableHead>
                <TableHead className="min-w-[200px]">需求标题</TableHead>
                <TableHead>业务模块</TableHead>
                <TableHead className="min-w-[150px]">入参</TableHead>
                <TableHead>触发位置</TableHead>
                <TableHead>触发类型</TableHead>
                <TableHead>清数规则</TableHead>
                <TableHead>优先级</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {businessRequirements.map((req) => (
                <TableRow key={req.requirement_id} className="hover:bg-slate-50/50">
                  <TableCell className="font-medium text-slate-900">{req.requirement_id}</TableCell>
                  <TableCell>{req.requirement_title}</TableCell>
                  <TableCell>{req.business_module || "-"}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {req.business_params.map(p => (
                        <Badge key={p} variant="secondary" className="bg-slate-100 text-slate-600 font-normal">{p}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{req.trigger_location}</TableCell>
                  <TableCell>{req.trigger_type}</TableCell>
                  <TableCell>{req.clear_rule || "-"}</TableCell>
                  <TableCell>
                    {req.priority ? <StatusBadge type="priority" value={req.priority} /> : "-"}
                  </TableCell>
                  <TableCell>{req.owner || "-"}</TableCell>
                  <TableCell className="text-right">
                    <Link href={`/biz/${req.requirement_id}`}>
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                        查看业务详情
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}
