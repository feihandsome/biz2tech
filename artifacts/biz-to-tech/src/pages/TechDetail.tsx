import { useParams, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { technicalRequirements } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, RefreshCw, FileText, PlayCircle, Copy, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TechDetail() {
  const params = useParams();
  const id = params.id;
  
  const techReq = technicalRequirements.find(r => r.technical_requirement_id === id);

  if (!techReq) {
    return (
      <Layout>
        <div className="p-8 text-center text-slate-500">未找到该技术需求</div>
      </Layout>
    );
  }

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(techReq, null, 2));
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link href="/tech-list">
                <Button variant="ghost" size="sm" className="h-8 text-slate-500 hover:text-slate-900 -ml-3">
                  <ArrowLeft className="h-4 w-4 mr-1" /> 返回技术需求清单
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {techReq.technical_requirement_id}
            </h1>
          </div>
          <div className="flex gap-2 mt-8">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              重新分析
            </Button>
            <Link href={`/biz/${techReq.requirement_id}`}>
              <Button variant="outline" size="sm" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                <FileText className="h-4 w-4 mr-2" />
                查看原始业务需求
              </Button>
            </Link>
            {techReq.code_generation_eligible ? (
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                <PlayCircle className="h-4 w-4 mr-2" />
                生成代码
              </Button>
            ) : (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div>
                    <Button size="sm" disabled>
                      <PlayCircle className="h-4 w-4 mr-2" />
                      生成代码
                    </Button>
                  </div>
                </TooltipTrigger>
                <TooltipContent>当前技术需求仍有待确认项，暂不可生成代码。</TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>

        <Card className="shadow-sm border-slate-200 overflow-hidden">
          <div className="bg-slate-800 text-slate-100 p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-lg font-medium">{techReq.requirement_title}</div>
              <Badge variant="outline" className="text-slate-300 border-slate-600">版本 V{techReq.version}</Badge>
              <div className="text-sm text-slate-400 border-l border-slate-600 pl-4">
                关联业务: <Link href={`/biz/${techReq.requirement_id}`} className="text-blue-400 hover:underline">{techReq.requirement_id}</Link>
              </div>
            </div>
          </div>
          <CardContent className="p-0">
            <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-100">
              <div className="p-4 space-y-2">
                <p className="text-xs font-medium text-slate-500 uppercase">需求类型</p>
                <div className="flex flex-wrap gap-1">
                  {techReq.requirement_type.map(t => (
                    <Badge key={t} variant="secondary" className="text-[10px] bg-slate-100 text-slate-600">{t}</Badge>
                  ))}
                </div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-xs font-medium text-slate-500 uppercase">清晰度</p>
                <div><StatusBadge type="clarity" value={techReq.clarity_level} /></div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-xs font-medium text-slate-500 uppercase">风险等级</p>
                <div><StatusBadge type="risk" value={techReq.risk_level} /></div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-xs font-medium text-slate-500 uppercase">当前状态</p>
                <div><StatusBadge type="status" value={techReq.status} /></div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-xs font-medium text-slate-500 uppercase">代码生成条件</p>
                <div><StatusBadge type="code_eligible" value={techReq.code_generation_eligible} /></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="snapshot" className="w-full">
          <div className="border-b border-slate-200 overflow-x-auto">
            <TabsList className="h-12 bg-transparent p-0 flex justify-start min-w-max">
              <TabsTrigger value="snapshot" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">业务快照</TabsTrigger>
              <TabsTrigger value="summary" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">分析摘要</TabsTrigger>
              <TabsTrigger value="params" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">参数映射</TabsTrigger>
              <TabsTrigger value="sources" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">数据源</TabsTrigger>
              <TabsTrigger value="queries" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">查询步骤</TabsTrigger>
              <TabsTrigger value="transforms" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">转换步骤</TabsTrigger>
              <TabsTrigger value="mappings" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">字段映射</TabsTrigger>
              <TabsTrigger value="targets" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">提交目标</TabsTrigger>
              <TabsTrigger value="returns" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">返回数据</TabsTrigger>
              <TabsTrigger value="tools" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">SDK调用</TabsTrigger>
              <TabsTrigger value="flow" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">执行流程</TabsTrigger>
              <TabsTrigger value="clarification" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">
                澄清与确认 
                {(techReq.clarification_items.length + techReq.technical_review_items.length) > 0 && 
                  <span className="ml-2 bg-orange-100 text-orange-700 px-1.5 rounded-full text-xs">{techReq.clarification_items.length + techReq.technical_review_items.length}</span>
                }
              </TabsTrigger>
              <TabsTrigger value="evidence" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">知识依据</TabsTrigger>
              <TabsTrigger value="validation" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">校验结果</TabsTrigger>
              <TabsTrigger value="context" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">生成上下文</TabsTrigger>
              <TabsTrigger value="json" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-4 h-12">JSON</TabsTrigger>
            </TabsList>
          </div>

          <div className="py-6 min-h-[400px]">
            {/* Tab 1: 业务快照 */}
            <TabsContent value="snapshot" className="m-0 focus-visible:ring-0">
              <Card>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {/* Reuse structure from BizDetail */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-sm font-medium text-slate-500">需求描述</label>
                    <p className="text-slate-900 text-sm leading-relaxed">{techReq.business_input_snapshot.requirement_description}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-500">业务入参</label>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {techReq.business_input_snapshot.business_params.map(p => (
                        <Badge key={p} variant="secondary" className="bg-blue-50 text-blue-700 font-normal border-blue-100">{p}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-500">清数规则</label>
                    <p className="text-slate-900 text-sm">{techReq.business_input_snapshot.clear_rule || "-"}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-500">触发位置 / 类型</label>
                    <p className="text-slate-900 text-sm">{techReq.business_input_snapshot.trigger_location} / {techReq.business_input_snapshot.trigger_type}</p>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-500">优先级 / 负责人</label>
                    <div className="flex gap-2 items-center mt-1">
                      {techReq.business_input_snapshot.priority ? <StatusBadge type="priority" value={techReq.business_input_snapshot.priority} /> : "-"}
                      <span className="text-sm">{techReq.business_input_snapshot.owner || "-"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 2: 分析摘要 */}
            <TabsContent value="summary" className="m-0 focus-visible:ring-0">
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">业务目标</h4>
                    <div className="bg-blue-50/50 p-4 rounded-md border border-blue-100 text-sm text-slate-800 leading-relaxed">
                      {techReq.analysis_summary.business_goal}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">数据流摘要</h4>
                    <div className="bg-slate-50 p-4 rounded-md border border-slate-200 text-sm font-mono text-slate-700">
                      {techReq.analysis_summary.data_flow_summary}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">用户说明</h4>
                    <div className="bg-emerald-50/50 p-4 rounded-md border border-emerald-100 text-sm text-slate-800 leading-relaxed">
                      {techReq.analysis_summary.summary_for_user}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 3: 参数映射 */}
            <TabsContent value="params" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>业务入参</TableHead>
                    <TableHead>技术字段</TableHead>
                    <TableHead>数据类型</TableHead>
                    <TableHead>是否必填</TableHead>
                    <TableHead>说明</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.input_params.map((p, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium text-slate-800">{p.business_param}</TableCell>
                      <TableCell className="font-mono text-xs text-blue-600">{p.technical_field}</TableCell>
                      <TableCell><Badge variant="outline" className="bg-slate-50 text-slate-600">{p.data_type}</Badge></TableCell>
                      <TableCell><StatusBadge type="boolean" value={p.required} /></TableCell>
                      <TableCell className="text-slate-600 text-sm">{p.description}</TableCell>
                    </TableRow>
                  ))}
                  {techReq.input_params.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-slate-500 h-24">无输入参数映射</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 4: 数据源 */}
            <TabsContent value="sources" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>来源编码</TableHead>
                    <TableHead>来源类型</TableHead>
                    <TableHead>来源名称</TableHead>
                    <TableHead>角色</TableHead>
                    <TableHead>置信度</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.data_sources.map((s, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono text-xs text-slate-800">{s.source_code}</TableCell>
                      <TableCell><Badge variant="outline">{s.source_type}</Badge></TableCell>
                      <TableCell className="font-medium">{s.source_name}</TableCell>
                      <TableCell className="text-slate-600 text-sm">{s.source_role}</TableCell>
                      <TableCell><StatusBadge type="confidence" value={s.confidence} /></TableCell>
                    </TableRow>
                  ))}
                  {techReq.data_sources.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-slate-500 h-24">无数据源</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 5: 查询步骤 */}
            <TabsContent value="queries" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>查询名称</TableHead>
                    <TableHead>查询类型</TableHead>
                    <TableHead>查询对象</TableHead>
                    <TableHead>过滤条件</TableHead>
                    <TableHead>返回字段</TableHead>
                    <TableHead>输出数据集</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.query_steps.map((q, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{q.query_name}</TableCell>
                      <TableCell><Badge variant="outline" className="bg-slate-50">{q.query_type}</Badge></TableCell>
                      <TableCell className="font-mono text-xs">{q.query_object_code}</TableCell>
                      <TableCell className="text-xs text-slate-600">{q.filters.join("; ") || "-"}</TableCell>
                      <TableCell className="text-xs text-slate-600">{q.return_fields.join(", ") || "-"}</TableCell>
                      <TableCell className="font-mono text-xs text-indigo-600">{q.output_dataset}</TableCell>
                    </TableRow>
                  ))}
                  {techReq.query_steps.length === 0 && (
                    <TableRow><TableCell colSpan={6} className="text-center text-slate-500 h-24">无查询步骤</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 6: 转换步骤 */}
            <TabsContent value="transforms" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>转换名称</TableHead>
                    <TableHead>转换类型</TableHead>
                    <TableHead>输入数据集</TableHead>
                    <TableHead>输出数据集</TableHead>
                    <TableHead>说明</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.transform_steps.map((t, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{t.transform_name}</TableCell>
                      <TableCell><Badge variant="outline" className="bg-slate-50">{t.transform_type}</Badge></TableCell>
                      <TableCell className="font-mono text-xs text-indigo-600">{t.input_datasets.join(", ")}</TableCell>
                      <TableCell className="font-mono text-xs text-emerald-600">{t.output_dataset}</TableCell>
                      <TableCell className="text-xs text-slate-600">{t.description}</TableCell>
                    </TableRow>
                  ))}
                  {techReq.transform_steps.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-slate-500 h-24">无转换步骤</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 7: 字段映射 */}
            <TabsContent value="mappings" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>来源对象</TableHead>
                    <TableHead>来源字段</TableHead>
                    <TableHead>目标对象</TableHead>
                    <TableHead>目标字段</TableHead>
                    <TableHead>转换规则</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.field_mappings.map((m, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono text-xs">{m.source_object}</TableCell>
                      <TableCell className="font-mono text-xs text-blue-600">{m.source_field}</TableCell>
                      <TableCell className="font-mono text-xs">{m.target_object}</TableCell>
                      <TableCell className="font-mono text-xs text-emerald-600">{m.target_field}</TableCell>
                      <TableCell className="text-xs text-slate-600">{m.transform_rule}</TableCell>
                    </TableRow>
                  ))}
                  {techReq.field_mappings.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-slate-500 h-24">无字段映射</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 8: 提交目标 */}
            <TabsContent value="targets" className="m-0 focus-visible:ring-0">
              {techReq.submit_targets.length > 0 ? (
                <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead>目标类型</TableHead>
                      <TableHead>目标编码</TableHead>
                      <TableHead>目标名称</TableHead>
                      <TableHead>输入数据集</TableHead>
                      <TableHead>提交方法</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {techReq.submit_targets.map((t, i) => (
                      <TableRow key={i}>
                        <TableCell><Badge variant="outline">{t.target_type}</Badge></TableCell>
                        <TableCell className="font-mono text-xs">{t.target_code}</TableCell>
                        <TableCell className="font-medium">{t.target_name}</TableCell>
                        <TableCell className="font-mono text-xs text-indigo-600">{t.input_dataset}</TableCell>
                        <TableCell className="font-mono text-xs text-slate-600">{t.submit_method}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-md shadow-sm">
                  <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                    <span className="text-slate-400">∅</span>
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">暂无提交目标</h3>
                  <p className="text-slate-500 text-sm mt-1">此需求仅为查询或处理，不向外部系统提交数据</p>
                </div>
              )}
            </TabsContent>

            {/* Tab 9: 返回数据 */}
            <TabsContent value="returns" className="m-0 focus-visible:ring-0">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase">返回目标</h4>
                      <div className="p-3 bg-slate-50 rounded-md border border-slate-200 font-mono text-sm">
                        {techReq.return_data.return_to}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase">业务内容</h4>
                      <div className="p-3 bg-slate-50 rounded-md border border-slate-200 text-sm">
                        {techReq.return_data.return_business_content}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase">技术格式</h4>
                      <div className="p-3 bg-slate-50 rounded-md border border-slate-200 font-mono text-sm text-blue-600">
                        {techReq.return_data.technical_format}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 10: SDK 调用 */}
            <TabsContent value="tools" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>工具/SDK名称</TableHead>
                    <TableHead>用途</TableHead>
                    <TableHead>执行阶段</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>置信度</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.sdk_or_tool_calls.map((s, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono text-xs font-medium text-blue-600">{s.tool_or_sdk_name}</TableCell>
                      <TableCell className="text-sm text-slate-800">{s.purpose}</TableCell>
                      <TableCell><Badge variant="outline" className="bg-slate-50">{s.execution_phase}</Badge></TableCell>
                      <TableCell><Badge variant="outline" className="bg-slate-50">{s.status}</Badge></TableCell>
                      <TableCell><StatusBadge type="confidence" value={s.confidence} /></TableCell>
                    </TableRow>
                  ))}
                  {techReq.sdk_or_tool_calls.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-slate-500 h-24">无 SDK 或工具调用</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 11: 执行流程 */}
            <TabsContent value="flow" className="m-0 focus-visible:ring-0">
              <Card>
                <CardContent className="p-8">
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {techReq.execution_flow.map((step, i) => (
                      <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-100 text-blue-600 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 font-bold">
                          {step.flow_step_no}
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-slate-200 bg-white shadow-sm">
                          <div className="font-bold text-slate-800 mb-1">{step.flow_step_name}</div>
                          <div className="text-slate-600 text-sm">{step.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 12: 澄清与确认 */}
            <TabsContent value="clarification" className="m-0 focus-visible:ring-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-orange-200">
                  <CardHeader className="bg-orange-50/50 border-b border-orange-100 py-4">
                    <CardTitle className="text-base font-semibold flex items-center gap-2 text-orange-800">
                      <AlertTriangle className="h-5 w-5" />
                      业务澄清问题
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {techReq.clarification_items.length > 0 ? (
                      <ul className="divide-y divide-slate-100">
                        {techReq.clarification_items.map((item, i) => (
                          <li key={i} className="p-4 space-y-2">
                            <p className="text-sm font-medium text-slate-800">{item.item}</p>
                            <div className="flex justify-between items-center text-xs">
                              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">{item.status}</Badge>
                              <span className="text-slate-500">负责人: {item.owner}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="p-8 text-center text-slate-500 flex flex-col items-center">
                        <CheckCircle2 className="h-8 w-8 text-green-500 mb-2" />
                        无待澄清问题
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="border-purple-200">
                  <CardHeader className="bg-purple-50/50 border-b border-purple-100 py-4">
                    <CardTitle className="text-base font-semibold flex items-center gap-2 text-purple-800">
                      <AlertTriangle className="h-5 w-5" />
                      技术确认项
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {techReq.technical_review_items.length > 0 ? (
                      <ul className="divide-y divide-slate-100">
                        {techReq.technical_review_items.map((item, i) => (
                          <li key={i} className="p-4 space-y-2">
                            <p className="text-sm font-medium text-slate-800">{item.item}</p>
                            <div className="flex justify-between items-center text-xs">
                              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">{item.status}</Badge>
                              <span className="text-slate-500">负责人: {item.owner}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="p-8 text-center text-slate-500 flex flex-col items-center">
                        <CheckCircle2 className="h-8 w-8 text-green-500 mb-2" />
                        无待确认项
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tab 13: 知识依据 */}
            <TabsContent value="evidence" className="m-0 focus-visible:ring-0">
              <Table className="border border-slate-200 rounded-md overflow-hidden bg-white">
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>依据类型</TableHead>
                    <TableHead>来源名称</TableHead>
                    <TableHead>来源对象</TableHead>
                    <TableHead>用途</TableHead>
                    <TableHead>摘要</TableHead>
                    <TableHead>置信度</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {techReq.evidence.map((e, i) => (
                    <TableRow key={i}>
                      <TableCell><Badge variant="outline">{e.evidence_type}</Badge></TableCell>
                      <TableCell className="font-medium">{e.source_name}</TableCell>
                      <TableCell className="font-mono text-xs">{e.source_object}</TableCell>
                      <TableCell className="text-sm text-slate-600">{e.used_for}</TableCell>
                      <TableCell className="text-sm text-slate-600">{e.summary}</TableCell>
                      <TableCell><StatusBadge type="confidence" value={e.confidence} /></TableCell>
                    </TableRow>
                  ))}
                  {techReq.evidence.length === 0 && (
                    <TableRow><TableCell colSpan={6} className="text-center text-slate-500 h-24">无知识依据</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Tab 14: 校验结果 */}
            <TabsContent value="validation" className="m-0 focus-visible:ring-0">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded border border-slate-200">
                        <span className="font-medium text-slate-700">数据源全部确认</span>
                        <StatusBadge type="boolean" value={techReq.validation_result.all_sources_confirmed} />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded border border-slate-200">
                        <span className="font-medium text-slate-700">字段映射全部完成</span>
                        <StatusBadge type="boolean" value={techReq.validation_result.all_fields_mapped} />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-slate-700 uppercase">缺失字段</h4>
                        {techReq.validation_result.missing_fields.length > 0 ? (
                          <ul className="list-disc pl-5 text-sm text-red-600 space-y-1">
                            {techReq.validation_result.missing_fields.map((f, i) => <li key={i}>{f}</li>)}
                          </ul>
                        ) : (
                          <div className="text-sm text-slate-500 bg-slate-50 p-2 rounded border border-slate-200">无缺失</div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-slate-700 uppercase">警告信息</h4>
                        {techReq.validation_result.warnings.length > 0 ? (
                          <ul className="list-disc pl-5 text-sm text-orange-600 space-y-1">
                            {techReq.validation_result.warnings.map((w, i) => <li key={i}>{w}</li>)}
                          </ul>
                        ) : (
                          <div className="text-sm text-slate-500 bg-slate-50 p-2 rounded border border-slate-200">无警告</div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 15: 生成上下文 */}
            <TabsContent value="context" className="m-0 focus-visible:ring-0">
              <Card>
                <CardContent className="p-0 relative">
                  {techReq.code_generation_context ? (
                    <div className="bg-slate-900 text-slate-50 p-6 rounded-md overflow-auto font-mono text-sm leading-relaxed max-h-[600px]">
                      <pre><code>{JSON.stringify(techReq.code_generation_context, null, 2)}</code></pre>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-16 text-slate-500">
                      <Code2 className="h-12 w-12 text-slate-300 mb-4" />
                      <p>暂无代码生成上下文</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 16: JSON */}
            <TabsContent value="json" className="m-0 focus-visible:ring-0">
              <Card className="relative overflow-hidden">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-0 z-10"
                  onClick={copyJson}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <CardContent className="p-0 bg-slate-900">
                  <div className="p-6 overflow-auto font-mono text-sm text-blue-300 leading-relaxed max-h-[600px]">
                    <pre><code>{JSON.stringify(techReq, null, 2)}</code></pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </Layout>
  );
}

// Needed to make Code2 icon available
import { Code2 } from "lucide-react";