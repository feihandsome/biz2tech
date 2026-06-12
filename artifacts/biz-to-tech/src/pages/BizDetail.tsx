import { useParams, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { businessRequirements, technicalRequirements } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, RefreshCw, FileCode2, Target, Database } from "lucide-react";

export default function BizDetail() {
  const params = useParams();
  const id = params.id;
  
  const bizReq = businessRequirements.find(r => r.requirement_id === id);
  const techReq = technicalRequirements.find(r => r.requirement_id === id);

  if (!bizReq) {
    return (
      <Layout>
        <div className="p-8 text-center text-slate-500">未找到该需求</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link href="/">
                <Button variant="ghost" size="sm" className="h-8 text-slate-500 hover:text-slate-900 -ml-3">
                  <ArrowLeft className="h-4 w-4 mr-1" /> 返回业务需求清单
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {bizReq.requirement_id} {bizReq.requirement_title}
            </h1>
          </div>
          <div className="flex gap-2 mt-8">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              重新分析
            </Button>
            {techReq && (
              <Link href={`/tech/${techReq.technical_requirement_id}`}>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <FileCode2 className="h-4 w-4 mr-2" />
                  查看关联技术需求
                </Button>
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50 border-b border-slate-100 py-4">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" /> 
                业务需求基本信息
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                <div className="col-span-2 space-y-1">
                  <label className="text-sm font-medium text-slate-500">需求描述</label>
                  <p className="text-slate-900 text-sm leading-relaxed">{bizReq.requirement_description}</p>
                </div>
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">需求编号</label>
                  <p className="text-slate-900 font-medium">{bizReq.requirement_id}</p>
                </div>
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">需求标题</label>
                  <p className="text-slate-900">{bizReq.requirement_title}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">业务入参</label>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {bizReq.business_params.map(p => (
                      <Badge key={p} variant="secondary" className="bg-blue-50 text-blue-700 font-normal border-blue-100">{p}</Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">清数规则</label>
                  <p className="text-slate-900 text-sm">{bizReq.clear_rule || "-"}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">触发位置</label>
                  <p className="text-slate-900 text-sm">{bizReq.trigger_location}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">触发类型</label>
                  <p className="text-slate-900 text-sm">{bizReq.trigger_type}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">业务模块</label>
                  <p className="text-slate-900 text-sm">{bizReq.business_module || "-"}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">输出目标描述</label>
                  <p className="text-slate-900 text-sm">{bizReq.output_target_description || "-"}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">返回结果描述</label>
                  <p className="text-slate-900 text-sm">{bizReq.return_result_description || "-"}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">统计口径</label>
                  <p className="text-slate-900 text-sm">{bizReq.statistical_rule || "-"}</p>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">优先级</label>
                  <div>{bizReq.priority ? <StatusBadge type="priority" value={bizReq.priority} /> : "-"}</div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-500">负责人</label>
                  <p className="text-slate-900 text-sm">{bizReq.owner || "-"}</p>
                </div>

                {bizReq.remark && (
                  <div className="col-span-2 space-y-1">
                    <label className="text-sm font-medium text-slate-500">备注</label>
                    <p className="text-slate-600 text-sm bg-slate-50 p-3 rounded-md border border-slate-100">{bizReq.remark}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="shadow-sm border-slate-200">
              <CardHeader className="bg-slate-50 border-b border-slate-100 py-4">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <FileCode2 className="h-5 w-5 text-indigo-600" />
                  关联技术需求摘要
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {techReq ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <div>
                        <p className="text-sm font-medium text-slate-500">技术需求编号</p>
                        <p className="text-lg font-bold text-slate-900">{techReq.technical_requirement_id}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-500">版本</p>
                        <p className="text-lg font-bold text-slate-900">V{techReq.version}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">清晰度</p>
                        <StatusBadge type="clarity" value={techReq.clarity_level} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">风险等级</p>
                        <StatusBadge type="risk" value={techReq.risk_level} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">当前状态</p>
                        <StatusBadge type="status" value={techReq.status} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">代码生成</p>
                        <StatusBadge type="code_eligible" value={techReq.code_generation_eligible} />
                      </div>
                    </div>

                    <div className="pt-4 space-y-3 border-t border-slate-100 mt-4">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">数据源摘要</p>
                        <p className="text-sm text-slate-900 truncate">
                          {techReq.data_sources.map(d => d.source_name).join(", ") || "-"}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">提交目标摘要</p>
                        <p className="text-sm text-slate-900 truncate">
                          {techReq.submit_targets.map(d => d.target_name).join(", ") || "无提交目标"}
                        </p>
                      </div>
                      <div className="flex gap-6 pt-2">
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-slate-500">待业务澄清</p>
                          <p className={`text-lg font-bold ${techReq.clarification_items.length > 0 ? "text-orange-600" : "text-green-600"}`}>
                            {techReq.clarification_items.length}项
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-slate-500">待技术确认</p>
                          <p className={`text-lg font-bold ${techReq.technical_review_items.length > 0 ? "text-purple-600" : "text-green-600"}`}>
                            {techReq.technical_review_items.length}项
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-slate-500">
                    <FileCode2 className="h-10 w-10 mx-auto text-slate-300 mb-3" />
                    <p>当前业务需求尚未生成技术需求</p>
                    <Button variant="outline" size="sm" className="mt-4">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      点击进行分析
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-sm border-slate-200">
              <CardHeader className="bg-slate-50 border-b border-slate-100 py-4">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Database className="h-5 w-5 text-emerald-600" />
                  业务可读的 AI 分析摘要
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {techReq ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">业务目标</h4>
                      <div className="bg-blue-50/50 p-3 rounded border border-blue-100 text-sm text-slate-800 leading-relaxed">
                        {techReq.analysis_summary.business_goal}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">用户说明</h4>
                      <div className="bg-emerald-50/50 p-3 rounded border border-emerald-100 text-sm text-slate-800 leading-relaxed">
                        {techReq.analysis_summary.summary_for_user}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">数据流摘要</h4>
                      <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm font-mono text-slate-700 whitespace-pre-wrap">
                        {techReq.analysis_summary.data_flow_summary}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-slate-500 h-full flex flex-col justify-center">
                    <p>暂无分析摘要，需先生成技术需求</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
