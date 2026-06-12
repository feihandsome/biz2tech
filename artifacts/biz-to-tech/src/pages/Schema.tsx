import { Layout } from "@/components/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Schema() {
  const bizFields = [
    { name: "requirement_id", label: "需求编号", type: "string", required: false, desc: "没有则系统生成" },
    { name: "requirement_title", label: "需求标题", type: "string", required: true, desc: "业务需求名称" },
    { name: "requirement_description", label: "需求描述", type: "string", required: true, desc: "业务用户描述想实现什么" },
    { name: "clear_rule", label: "清数规则", type: "string", required: false, desc: "是否清旧数据，以及按什么范围清" },
    { name: "business_params", label: "业务入参", type: "array", required: true, desc: "用户或页面传入的业务参数" },
    { name: "trigger_location", label: "触发位置", type: "string", required: true, desc: "逻辑在哪里触发" },
    { name: "trigger_type", label: "触发类型", type: "string", required: true, desc: "什么动作触发" },
    { name: "business_module", label: "业务模块", type: "string", required: false, desc: "需求所属业务模块" },
    { name: "output_target_description", label: "输出目标描述", type: "string", required: false, desc: "业务上希望结果输出到哪里" },
    { name: "return_result_description", label: "返回结果描述", type: "string", required: false, desc: "用户希望看到什么返回" },
    { name: "statistical_rule", label: "统计口径", type: "string", required: false, desc: "按什么维度统计或汇总" },
    { name: "remark", label: "备注", type: "string", required: false, desc: "其他补充说明" },
    { name: "priority", label: "优先级", type: "string", required: false, desc: "需求优先级" },
    { name: "owner", label: "负责人", type: "string", required: false, desc: "业务确认人或负责人" }
  ];

  const techFields = [
    { name: "requirement_id", label: "业务需求编号", type: "string", desc: "关联原始业务需求" },
    { name: "technical_requirement_id", label: "技术需求编号", type: "string", desc: "当前技术需求版本编号" },
    { name: "version", label: "版本号", type: "number", desc: "技术需求版本" },
    { name: "requirement_title", label: "需求标题", type: "string", desc: "沿用业务需求标题" },
    { name: "requirement_type", label: "需求类型", type: "array", desc: "AI 判断的需求类型" },
    { name: "clarity_level", label: "清晰度", type: "string", desc: "clear/partially_clear/business_unclear/technical_unclear/complex" },
    { name: "risk_level", label: "风险等级", type: "string", desc: "low/medium/high/complex" },
    { name: "status", label: "当前状态", type: "string", desc: "四种状态值" },
    { name: "code_generation_eligible", label: "是否可生成代码", type: "boolean", desc: "是否可以进入代码生成" },
    { name: "business_input_snapshot", label: "原始业务需求快照", type: "object", desc: "保存原始 BusinessRequirementInput" },
    { name: "analysis_summary", label: "AI 分析摘要", type: "object", desc: "AI 对业务目标和数据流的摘要" },
    { name: "input_params", label: "输入参数映射", type: "array", desc: "业务入参与技术字段映射" },
    { name: "data_sources", label: "数据源列表", type: "array", desc: "支持多个数据源" },
    { name: "query_steps", label: "查询步骤", type: "array", desc: "支持多个查询动作" },
    { name: "transform_steps", label: "转换步骤", type: "array", desc: "支持多步数据处理" },
    { name: "field_mappings", label: "字段映射", type: "array", desc: "来源字段到目标字段的映射" },
    { name: "submit_targets", label: "提交目标", type: "array", desc: "支持多个提交或输出目标" },
    { name: "return_data", label: "返回数据", type: "object", desc: "返回给页面、工作流或调用方的数据" },
    { name: "sdk_or_tool_calls", label: "SDK 或工具调用", type: "array", desc: "记录需要调用的工具或 SDK 方法" },
    { name: "execution_flow", label: "执行流程", type: "array", desc: "给代码生成助手使用的步骤" },
    { name: "clarification_items", label: "业务澄清问题", type: "array", desc: "业务用户需要回答的问题" },
    { name: "technical_review_items", label: "技术确认项", type: "array", desc: "技术顾问需要确认的问题" },
    { name: "evidence", label: "知识依据", type: "array", desc: "AI 判断依据" },
    { name: "validation_result", label: "校验结果", type: "object", desc: "技术对象校验结果" },
    { name: "code_generation_context", label: "代码生成上下文", type: "object", desc: "传给代码生成助手的信息" },
    { name: "created_at", label: "创建时间", type: "string", desc: "创建时间" },
    { name: "updated_at", label: "更新时间", type: "string", desc: "更新时间" }
  ];

  const bizExample = `{
  "requirement_id": "REQ-001",
  "requirement_title": "汇总财政奖励数据到财务模型",
  "requirement_description": "从财政奖励数据上报表取数，汇总数据到财政奖励财务模型。",
  "clear_rule": "按入参清数",
  "business_params": ["年", "版本", "组织"],
  "trigger_location": "电子表格",
  "trigger_type": "保存后触发",
  "business_module": "财政奖励",
  "output_target_description": "财政奖励财务模型",
  "return_result_description": "返回处理结果提示",
  "statistical_rule": "按科目、组织、年、月、政策汇总金额",
  "remark": "区域维度、C1、C3 根据组织维度属性生成",
  "priority": "medium",
  "owner": "业务顾问A"
}`;

  const techExample = `{
  // 关联的业务需求编号
  "requirement_id": "REQ-001",
  // 当前技术需求编号
  "technical_requirement_id": "TECH-REQ-001-V1",
  // 版本号
  "version": 1,
  // 需求类型列表
  "requirement_type": ["datatable_query", "cube_write"],
  // 清晰度与状态
  "clarity_level": "clear",
  "risk_level": "low",
  "status": "ready_for_code_generation",
  "code_generation_eligible": true,
  // AI分析摘要
  "analysis_summary": {
    "business_goal": "...",
    "data_flow_summary": "...",
    "summary_for_user": "..."
  },
  // 映射与转换规则
  "input_params": [],
  "data_sources": [],
  "query_steps": [],
  "transform_steps": [],
  "field_mappings": [],
  "submit_targets": [],
  "return_data": {},
  // 执行与调用信息
  "sdk_or_tool_calls": [],
  "execution_flow": [],
  // 待确认问题
  "clarification_items": [],
  "technical_review_items": [],
  // 校验等
  "validation_result": {
    "all_sources_confirmed": true,
    "all_fields_mapped": true,
    "missing_fields": [],
    "warnings": []
  }
}`;

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">数据结构查询</h1>
          <p className="text-slate-500 mt-1">系统输入输出数据结构参考文档</p>
        </div>

        <Tabs defaultValue="biz" className="w-full">
          <TabsList className="bg-slate-100 p-1 mb-6">
            <TabsTrigger value="biz" className="data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm px-6">
              BusinessRequirementInput
            </TabsTrigger>
            <TabsTrigger value="tech" className="data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm px-6">
              TechnicalRequirementOutput
            </TabsTrigger>
          </TabsList>

          <TabsContent value="biz" className="m-0 space-y-6">
            <Card className="shadow-sm border-slate-200">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="w-[200px]">字段名</TableHead>
                      <TableHead className="w-[150px]">中文名</TableHead>
                      <TableHead className="w-[100px]">类型</TableHead>
                      <TableHead className="w-[100px]">是否必填</TableHead>
                      <TableHead>说明</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bizFields.map((f, i) => (
                      <TableRow key={i} className="hover:bg-slate-50/50">
                        <TableCell className="font-mono text-sm text-blue-600">{f.name}</TableCell>
                        <TableCell className="font-medium text-slate-700">{f.label}</TableCell>
                        <TableCell><Badge variant="outline" className="bg-slate-50 text-slate-600">{f.type}</Badge></TableCell>
                        <TableCell>
                          <Badge variant={f.required ? "default" : "secondary"} className={f.required ? "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100" : "bg-slate-100 text-slate-600 hover:bg-slate-100"}>
                            {f.required ? "是" : "否"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-600 text-sm">{f.desc}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="relative">
              <h3 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wider">JSON Example</h3>
              <Card className="relative overflow-hidden border-slate-200">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-0 z-10"
                  onClick={() => navigator.clipboard.writeText(bizExample)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <CardContent className="p-0 bg-slate-900">
                  <div className="p-6 overflow-auto font-mono text-sm text-emerald-300 leading-relaxed max-h-[400px]">
                    <pre><code>{bizExample}</code></pre>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tech" className="m-0 space-y-6">
            <Card className="shadow-sm border-slate-200">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="w-[220px]">字段名</TableHead>
                      <TableHead className="w-[180px]">中文名</TableHead>
                      <TableHead className="w-[100px]">类型</TableHead>
                      <TableHead>说明</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {techFields.map((f, i) => (
                      <TableRow key={i} className="hover:bg-slate-50/50">
                        <TableCell className="font-mono text-sm text-indigo-600">{f.name}</TableCell>
                        <TableCell className="font-medium text-slate-700">{f.label}</TableCell>
                        <TableCell><Badge variant="outline" className="bg-slate-50 text-slate-600">{f.type}</Badge></TableCell>
                        <TableCell className="text-slate-600 text-sm">{f.desc}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="relative">
              <h3 className="text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wider">JSONC Example</h3>
              <Card className="relative overflow-hidden border-slate-200">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-0 z-10"
                  onClick={() => navigator.clipboard.writeText(techExample)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <CardContent className="p-0 bg-slate-900">
                  <div className="p-6 overflow-auto font-mono text-sm text-indigo-300 leading-relaxed max-h-[400px]">
                    <pre><code>{techExample}</code></pre>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
