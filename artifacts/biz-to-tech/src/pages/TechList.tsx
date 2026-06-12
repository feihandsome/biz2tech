import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { technicalRequirements } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Download, PlayCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TechList() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">技术需求清单</h1>
            <p className="text-slate-500 mt-1">展示 AI 根据业务需求生成的结构化技术需求</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-slate-600">
              <RefreshCw className="h-4 w-4 mr-2" />
              批量重新分析
            </Button>
            <Button variant="outline" size="sm" className="text-slate-600">
              <Download className="h-4 w-4 mr-2" />
              导出技术需求
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <PlayCircle className="h-4 w-4 mr-2" />
              查看可生成代码需求
            </Button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">业务需求编号</label>
            <Input placeholder="REQ-001" className="h-9" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">技术需求编号</label>
            <Input placeholder="TECH-REQ-001" className="h-9" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">清晰度</label>
            <Select defaultValue="all">
              <SelectTrigger className="h-9">
                <SelectValue placeholder="全部" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="clear">清晰</SelectItem>
                <SelectItem value="partially_clear">部分清晰</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">当前状态</label>
            <Select defaultValue="all">
              <SelectTrigger className="h-9">
                <SelectValue placeholder="全部" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="ready">可生成代码</SelectItem>
                <SelectItem value="review">需技术审核</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">是否可生成代码</label>
            <Select defaultValue="all">
              <SelectTrigger className="h-9">
                <SelectValue placeholder="全部" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="true">可生成</SelectItem>
                <SelectItem value="false">不可生成</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[140px]">技术需求编号</TableHead>
                <TableHead className="w-[120px]">业务需求编号</TableHead>
                <TableHead className="min-w-[180px]">需求标题</TableHead>
                <TableHead className="min-w-[120px]">需求类型</TableHead>
                <TableHead>清晰度</TableHead>
                <TableHead>风险等级</TableHead>
                <TableHead>当前状态</TableHead>
                <TableHead>代码生成</TableHead>
                <TableHead className="max-w-[150px]">数据源摘要</TableHead>
                <TableHead className="max-w-[120px]">提交目标</TableHead>
                <TableHead>步骤</TableHead>
                <TableHead>更新时间</TableHead>
                <TableHead className="text-right min-w-[180px]">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {technicalRequirements.map((req) => {
                const date = new Date(req.updated_at);
                const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
                
                return (
                  <TableRow key={req.technical_requirement_id} className="hover:bg-slate-50/50">
                    <TableCell className="font-medium text-slate-900 text-xs">{req.technical_requirement_id}</TableCell>
                    <TableCell className="text-xs text-slate-600">{req.requirement_id}</TableCell>
                    <TableCell className="font-medium">{req.requirement_title}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        {req.requirement_type.map(t => (
                          <Badge key={t} variant="secondary" className="text-[10px] bg-slate-100 text-slate-600 font-normal w-fit">{t}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell><StatusBadge type="clarity" value={req.clarity_level} /></TableCell>
                    <TableCell><StatusBadge type="risk" value={req.risk_level} /></TableCell>
                    <TableCell><StatusBadge type="status" value={req.status} /></TableCell>
                    <TableCell><StatusBadge type="code_eligible" value={req.code_generation_eligible} /></TableCell>
                    <TableCell className="truncate text-xs text-slate-600 max-w-[150px]" title={req.data_sources.map(d => d.source_name).join(", ")}>
                      {req.data_sources.slice(0, 2).map(d => d.source_name).join(", ")}{req.data_sources.length > 2 ? "..." : ""}
                    </TableCell>
                    <TableCell className="truncate text-xs text-slate-600 max-w-[120px]">
                      {req.submit_targets.length > 0 ? req.submit_targets.map(t => t.target_name).join(", ") : "-"}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      <div className="flex flex-col gap-1">
                        <span>查询: {req.query_steps.length}</span>
                        <span>转换: {req.transform_steps.length}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-slate-500 whitespace-nowrap">{formattedDate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/tech/${req.technical_requirement_id}`}>
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-2 h-8">
                            详情
                          </Button>
                        </Link>
                        {req.code_generation_eligible ? (
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 px-2 h-8">
                            生成代码
                          </Button>
                        ) : (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div>
                                <Button size="sm" disabled className="px-2 h-8">
                                  生成代码
                                </Button>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>当前技术需求仍有待确认项，暂不可生成代码。</TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}
