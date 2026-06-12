export interface BusinessRequirementInput {
  requirement_id: string;
  requirement_title: string;
  requirement_description: string;
  clear_rule?: string;
  business_params: string[];
  trigger_location: string;
  trigger_type: string;
  business_module?: string;
  output_target_description?: string;
  return_result_description?: string;
  statistical_rule?: string;
  remark?: string;
  priority?: "high" | "medium" | "low";
  owner?: string;
}

export interface TechnicalRequirementOutput {
  technical_requirement_id: string;
  requirement_id: string;
  version: number;
  requirement_title: string;
  requirement_type: string[];
  clarity_level: "clear" | "partially_clear" | "business_unclear" | "technical_unclear" | "complex";
  risk_level: "low" | "medium" | "high" | "complex";
  status: "ready_for_code_generation" | "need_business_clarification" | "need_technical_review" | "technical_draft_generated";
  code_generation_eligible: boolean;
  business_input_snapshot: BusinessRequirementInput;
  analysis_summary: {
    business_goal: string;
    data_flow_summary: string;
    summary_for_user: string;
  };
  input_params: {
    business_param: string;
    technical_field: string;
    data_type: string;
    required: boolean;
    description: string;
  }[];
  data_sources: {
    source_code: string;
    source_type: string;
    source_name: string;
    source_role: string;
    confidence: "high" | "medium" | "low";
  }[];
  query_steps: {
    query_name: string;
    query_type: string;
    query_object_code: string;
    filters: string[];
    return_fields: string[];
    output_dataset: string;
  }[];
  transform_steps: {
    transform_name: string;
    transform_type: string;
    input_datasets: string[];
    output_dataset: string;
    description: string;
  }[];
  field_mappings: {
    source_object: string;
    source_field: string;
    target_object: string;
    target_field: string;
    transform_rule: string;
  }[];
  submit_targets: {
    target_type: string;
    target_code: string;
    target_name: string;
    input_dataset: string;
    submit_method: string;
  }[];
  return_data: {
    return_to: string;
    return_business_content: string;
    technical_format: string;
  };
  sdk_or_tool_calls: {
    tool_or_sdk_name: string;
    purpose: string;
    execution_phase: string;
    status: string;
    confidence: "high" | "medium" | "low";
  }[];
  execution_flow: {
    flow_step_no: number;
    flow_step_name: string;
    description: string;
  }[];
  clarification_items: {
    item: string;
    status: string;
    owner: string;
  }[];
  technical_review_items: {
    item: string;
    status: string;
    owner: string;
  }[];
  evidence: {
    evidence_type: string;
    source_name: string;
    source_object: string;
    used_for: string;
    summary: string;
    confidence: "high" | "medium" | "low";
  }[];
  validation_result: {
    all_sources_confirmed: boolean;
    all_fields_mapped: boolean;
    missing_fields: string[];
    warnings: string[];
  };
  code_generation_context: any | null;
  created_at: string;
  updated_at: string;
}

export const businessRequirements: BusinessRequirementInput[] = [
  {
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
    "remark": "区域维度、C1、C3 根据组织维度属性生成，C2 默认 NoC2，C4 默认 NoC4",
    "priority": "medium",
    "owner": "业务顾问A"
  },
  {
    "requirement_id": "REQ-002",
    "requirement_title": "按期间区间查询财政奖励汇总数据",
    "requirement_description": "按奖励大类、奖励小类查询所有末级组织在指定区间内的汇总数，指定区间可能跨年。",
    "clear_rule": "不清数",
    "business_params": ["起始日期", "结束日期"],
    "trigger_location": "UX数据源",
    "trigger_type": "刷新数据源",
    "business_module": "财政奖励",
    "output_target_description": "页面查询结果",
    "return_result_description": "按奖励大类、奖励小类分组列表",
    "statistical_rule": "按奖励大类、奖励小类汇总金额",
    "remark": "指定区间可能跨年",
    "priority": "high",
    "owner": "业务顾问A"
  },
  {
    "requirement_id": "REQ-003",
    "requirement_title": "政策奖励明细查询",
    "requirement_description": "查询指定组织和期间下的政策奖励明细，用于页面展示。",
    "clear_rule": "不清数",
    "business_params": ["组织", "期间"],
    "trigger_location": "UX数据源",
    "trigger_type": "刷新数据源",
    "business_module": "财政奖励",
    "output_target_description": "页面明细列表",
    "return_result_description": "明细列表",
    "statistical_rule": "按组织、期间筛选",
    "remark": "",
    "priority": "low",
    "owner": "业务顾问B"
  }
];

export const technicalRequirements: TechnicalRequirementOutput[] = [
  {
    "technical_requirement_id": "TECH-REQ-001-V1",
    "requirement_id": "REQ-001",
    "version": 1,
    "requirement_title": "汇总财政奖励数据到财务模型",
    "requirement_type": ["datatable_query", "cube_write", "dimension_mapping"],
    "clarity_level": "clear",
    "risk_level": "low",
    "status": "ready_for_code_generation",
    "code_generation_eligible": true,
    "business_input_snapshot": {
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
      "remark": "区域维度、C1、C3 根据组织维度属性生成，C2 默认 NoC2，C4 默认 NoC4",
      "priority": "medium",
      "owner": "业务顾问A"
    },
    "analysis_summary": {
      "business_goal": "从财政奖励数据上报表取数，汇总后写入财政奖励财务模型",
      "data_flow_summary": "DAT_CZFH_DataCollect → CZFH_Entity 属性补充 → Cube_CZFH",
      "summary_for_user": "系统将自动从财政奖励数据上报表读取数据，匹配组织维度属性后，按科目汇总写入财务模型。"
    },
    "input_params": [
      { "business_param": "年", "technical_field": "year", "data_type": "integer", "required": true, "description": "财务年度" },
      { "business_param": "版本", "technical_field": "version", "data_type": "string", "required": true, "description": "数据版本" },
      { "business_param": "组织", "technical_field": "entity_code", "data_type": "string", "required": true, "description": "组织编码" }
    ],
    "data_sources": [
      { "source_code": "DAT_CZFH_DataCollect", "source_type": "datatable", "source_name": "财政奖励数据上报表", "source_role": "primary", "confidence": "high" },
      { "source_code": "CZFH_Entity", "source_type": "dimension", "source_name": "财政奖励组织维度", "source_role": "lookup", "confidence": "high" },
      { "source_code": "Cube_CZFH", "source_type": "model", "source_name": "财政奖励财务模型", "source_role": "target_reference", "confidence": "high" }
    ],
    "query_steps": [
      { "query_name": "查询数据上报表", "query_type": "datatable_query", "query_object_code": "DAT_CZFH_DataCollect", "filters": ["year=入参年", "version=入参版本", "entity_code IN 组织列表"], "return_fields": ["subject", "entity_code", "year", "month", "policy", "amount"], "output_dataset": "ds_raw" },
      { "query_name": "查询组织维度属性", "query_type": "dimension_query", "query_object_code": "CZFH_Entity", "filters": ["entity_code IN 组织列表"], "return_fields": ["entity_code", "region", "c1", "c3"], "output_dataset": "ds_entity" }
    ],
    "transform_steps": [
      { "transform_name": "汇总金额", "transform_type": "aggregate", "input_datasets": ["ds_raw"], "output_dataset": "ds_agg", "description": "按科目、组织、年、月、政策汇总金额" },
      { "transform_name": "匹配组织属性", "transform_type": "join", "input_datasets": ["ds_agg", "ds_entity"], "output_dataset": "ds_enriched", "description": "JOIN 组织维度，补充 region、c1、c3" },
      { "transform_name": "补充默认字段", "transform_type": "enrich", "input_datasets": ["ds_enriched"], "output_dataset": "ds_final", "description": "C2=NoC2, C4=NoC4" }
    ],
    "field_mappings": [
      { "source_object": "DAT_CZFH_DataCollect", "source_field": "subject", "target_object": "Cube_CZFH", "target_field": "subject", "transform_rule": "直接映射" },
      { "source_object": "DAT_CZFH_DataCollect", "source_field": "amount", "target_object": "Cube_CZFH", "target_field": "amount", "transform_rule": "SUM汇总" },
      { "source_object": "CZFH_Entity", "source_field": "region", "target_object": "Cube_CZFH", "target_field": "region", "transform_rule": "JOIN补充" },
      { "source_object": "常量", "source_field": "NoC2", "target_object": "Cube_CZFH", "target_field": "c2", "transform_rule": "默认值" },
      { "source_object": "常量", "source_field": "NoC4", "target_object": "Cube_CZFH", "target_field": "c4", "transform_rule": "默认值" }
    ],
    "submit_targets": [
      { "target_type": "model", "target_code": "Cube_CZFH", "target_name": "财政奖励财务模型", "input_dataset": "ds_final", "submit_method": "cube.save" }
    ],
    "return_data": {
      "return_to": "caller",
      "return_business_content": "处理结果提示（成功/失败/影响行数）",
      "technical_format": "{ success: boolean, rows_affected: number, message: string }"
    },
    "sdk_or_tool_calls": [
      { "tool_or_sdk_name": "get_datatable_definition", "purpose": "获取数据上报表结构", "execution_phase": "init", "status": "required", "confidence": "high" },
      { "tool_or_sdk_name": "get_model_definition", "purpose": "获取财务模型结构", "execution_phase": "init", "status": "required", "confidence": "high" },
      { "tool_or_sdk_name": "get_dimension_definition", "purpose": "获取组织维度结构", "execution_phase": "init", "status": "required", "confidence": "high" },
      { "tool_or_sdk_name": "cube.save", "purpose": "写入财务模型", "execution_phase": "submit", "status": "required", "confidence": "high" }
    ],
    "execution_flow": [
      { "flow_step_no": 1, "flow_step_name": "获取入参", "description": "从调用方获取年、版本、组织参数" },
      { "flow_step_no": 2, "flow_step_name": "查询数据", "description": "查询财政奖励数据上报表和组织维度" },
      { "flow_step_no": 3, "flow_step_name": "转换数据", "description": "汇总金额，匹配属性，补充默认值" },
      { "flow_step_no": 4, "flow_step_name": "提交数据", "description": "调用 cube.save 写入财务模型" },
      { "flow_step_no": 5, "flow_step_name": "返回处理结果", "description": "返回成功/失败提示" }
    ],
    "clarification_items": [],
    "technical_review_items": [],
    "evidence": [
      { "evidence_type": "tool_result", "source_name": "get_datatable_definition", "source_object": "DAT_CZFH_DataCollect", "used_for": "确认数据源字段", "summary": "表结构已确认", "confidence": "high" },
      { "evidence_type": "project_knowledge", "source_name": "组织维度规则", "source_object": "CZFH_Entity", "used_for": "确认属性补充规则", "summary": "C1/C3从属性取，C2/C4取默认", "confidence": "high" }
    ],
    "validation_result": {
      "all_sources_confirmed": true,
      "all_fields_mapped": true,
      "missing_fields": [],
      "warnings": []
    },
    "code_generation_context": {
      "language": "typescript",
      "framework": "internal_sdk",
      "entry_point": "async function execute(params: { year: number, version: string, entity_code: string })",
      "imports_needed": ["datatable", "dimension", "cube"]
    },
    "created_at": "2026-06-01T09:00:00Z",
    "updated_at": "2026-06-01T10:30:00Z"
  },
  {
    "technical_requirement_id": "TECH-REQ-002-V1",
    "requirement_id": "REQ-002",
    "version": 1,
    "requirement_title": "按期间区间查询财政奖励汇总数据",
    "requirement_type": ["cube_query", "ux_datasource", "dimension_mapping"],
    "clarity_level": "partially_clear",
    "risk_level": "medium",
    "status": "need_technical_review",
    "code_generation_eligible": false,
    "business_input_snapshot": {
      "requirement_id": "REQ-002",
      "requirement_title": "按期间区间查询财政奖励汇总数据",
      "requirement_description": "按奖励大类、奖励小类查询所有末级组织在指定区间内的汇总数，指定区间可能跨年。",
      "clear_rule": "不清数",
      "business_params": ["起始日期", "结束日期"],
      "trigger_location": "UX数据源",
      "trigger_type": "刷新数据源",
      "business_module": "财政奖励",
      "output_target_description": "页面查询结果",
      "return_result_description": "按奖励大类、奖励小类分组列表",
      "statistical_rule": "按奖励大类、奖励小类汇总金额",
      "remark": "指定区间可能跨年",
      "priority": "high",
      "owner": "业务顾问A"
    },
    "analysis_summary": {
      "business_goal": "按时间区间聚合财政奖励数据，支持跨年查询",
      "data_flow_summary": "Cube_CZFH → 跨年拆分 → 按奖励类型汇总 → UX数据源输出",
      "summary_for_user": "系统将从财务模型查询指定日期区间的奖励数据，自动处理跨年情况，按奖励大类和小类分组展示。"
    },
    "input_params": [
      { "business_param": "起始日期", "technical_field": "start_date", "data_type": "date", "required": true, "description": "查询起始日期" },
      { "business_param": "结束日期", "technical_field": "end_date", "data_type": "date", "required": true, "description": "查询结束日期" }
    ],
    "data_sources": [
      { "source_code": "Cube_CZFH", "source_type": "model", "source_name": "财政奖励财务模型", "source_role": "primary", "confidence": "high" },
      { "source_code": "CZFH_Policy", "source_type": "dimension", "source_name": "财政奖励政策维度", "source_role": "lookup", "confidence": "medium" },
      { "source_code": "CZFH_Entity", "source_type": "dimension", "source_name": "财政奖励组织维度", "source_role": "lookup", "confidence": "high" }
    ],
    "query_steps": [
      { "query_name": "查询财政奖励财务模型", "query_type": "cube_query", "query_object_code": "Cube_CZFH", "filters": ["period BETWEEN start_date AND end_date", "is_leaf_entity=true"], "return_fields": ["policy_major", "policy_minor", "entity_code", "period", "amount"], "output_dataset": "ds_cube" },
      { "query_name": "查询政策维度属性", "query_type": "dimension_query", "query_object_code": "CZFH_Policy", "filters": [], "return_fields": ["policy_code", "policy_major", "policy_minor"], "output_dataset": "ds_policy" },
      { "query_name": "查询末级组织成员", "query_type": "dimension_query", "query_object_code": "CZFH_Entity", "filters": ["is_leaf=true"], "return_fields": ["entity_code", "entity_name"], "output_dataset": "ds_entity" }
    ],
    "transform_steps": [
      { "transform_name": "跨年期间拆分", "transform_type": "period_split", "input_datasets": ["ds_cube"], "output_dataset": "ds_split", "description": "将跨年区间拆分为年内区间" },
      { "transform_name": "按奖励类型汇总", "transform_type": "aggregate", "input_datasets": ["ds_split", "ds_policy"], "output_dataset": "ds_final", "description": "按奖励大类、奖励小类汇总金额" }
    ],
    "field_mappings": [
      { "source_object": "CZFH_Policy", "source_field": "policy_major", "target_object": "output", "target_field": "奖励大类", "transform_rule": "直接映射" },
      { "source_object": "CZFH_Policy", "source_field": "policy_minor", "target_object": "output", "target_field": "奖励小类", "transform_rule": "直接映射" },
      { "source_object": "Cube_CZFH", "source_field": "amount", "target_object": "output", "target_field": "汇总金额", "transform_rule": "SUM" }
    ],
    "submit_targets": [],
    "return_data": {
      "return_to": "ux_datasource",
      "return_business_content": "按奖励大类、奖励小类分组列表",
      "technical_format": "ux_datasource_format"
    },
    "sdk_or_tool_calls": [
      { "tool_or_sdk_name": "get_model_definition", "purpose": "获取财务模型结构", "execution_phase": "init", "status": "required", "confidence": "high" },
      { "tool_or_sdk_name": "get_dimension_definition", "purpose": "获取政策维度属性字段", "execution_phase": "init", "status": "required", "confidence": "medium" }
    ],
    "execution_flow": [
      { "flow_step_no": 1, "flow_step_name": "获取入参", "description": "从 UX 数据源获取起始日期和结束日期" },
      { "flow_step_no": 2, "flow_step_name": "跨年期间处理", "description": "将跨年区间拆分为多个年内区间" },
      { "flow_step_no": 3, "flow_step_name": "查询财务模型", "description": "按期间查询 Cube_CZFH" },
      { "flow_step_no": 4, "flow_step_name": "汇总聚合", "description": "按奖励大类、小类 GROUP BY SUM" },
      { "flow_step_no": 5, "flow_step_name": "输出数据源", "description": "以 ux_datasource_format 返回" }
    ],
    "clarification_items": [],
    "technical_review_items": [
      { "item": "奖励大类、奖励小类对应的政策维度属性字段需要确认", "status": "pending", "owner": "技术顾问" }
    ],
    "evidence": [
      { "evidence_type": "project_knowledge", "source_name": "财政奖励财务模型", "source_object": "Cube_CZFH", "used_for": "确认数据源字段", "summary": "模型已存在，字段需进一步确认", "confidence": "medium" }
    ],
    "validation_result": {
      "all_sources_confirmed": false,
      "all_fields_mapped": false,
      "missing_fields": ["policy_major field mapping"],
      "warnings": ["政策维度属性字段未完全确认"]
    },
    "code_generation_context": null,
    "created_at": "2026-06-02T14:00:00Z",
    "updated_at": "2026-06-03T09:15:00Z"
  },
  {
    "technical_requirement_id": "TECH-REQ-003-V1",
    "requirement_id": "REQ-003",
    "version": 1,
    "requirement_title": "政策奖励明细查询",
    "requirement_type": ["datatable_query", "ux_datasource"],
    "clarity_level": "business_unclear",
    "risk_level": "medium",
    "status": "need_business_clarification",
    "code_generation_eligible": false,
    "business_input_snapshot": {
      "requirement_id": "REQ-003",
      "requirement_title": "政策奖励明细查询",
      "requirement_description": "查询指定组织和期间下的政策奖励明细，用于页面展示。",
      "clear_rule": "不清数",
      "business_params": ["组织", "期间"],
      "trigger_location": "UX数据源",
      "trigger_type": "刷新数据源",
      "business_module": "财政奖励",
      "output_target_description": "页面明细列表",
      "return_result_description": "明细列表",
      "statistical_rule": "按组织、期间筛选",
      "remark": "",
      "priority": "low",
      "owner": "业务顾问B"
    },
    "analysis_summary": {
      "business_goal": "查询指定组织和期间的政策奖励明细数据",
      "data_flow_summary": "DAT_CZFH_DataCollect → 按组织、期间筛选 → UX数据源输出",
      "summary_for_user": "系统将从数据上报表中查询指定组织和期间的明细记录，但目前尚不清楚页面需要展示哪些字段，需要业务方进一步说明。"
    },
    "input_params": [
      { "business_param": "组织", "technical_field": "entity_code", "data_type": "string", "required": true, "description": "组织编码" },
      { "business_param": "期间", "technical_field": "period", "data_type": "string", "required": true, "description": "财务期间" }
    ],
    "data_sources": [
      { "source_code": "DAT_CZFH_DataCollect", "source_type": "datatable", "source_name": "财政奖励数据上报表", "source_role": "primary", "confidence": "medium" }
    ],
    "query_steps": [
      { "query_name": "查询政策奖励明细", "query_type": "datatable_query", "query_object_code": "DAT_CZFH_DataCollect", "filters": ["entity_code=入参组织", "period=入参期间"], "return_fields": ["待业务确认"], "output_dataset": "ds_detail" }
    ],
    "transform_steps": [],
    "field_mappings": [],
    "submit_targets": [],
    "return_data": {
      "return_to": "ux_datasource",
      "return_business_content": "明细列表",
      "technical_format": "ux_datasource_format"
    },
    "sdk_or_tool_calls": [
      { "tool_or_sdk_name": "get_datatable_definition", "purpose": "获取数据上报表结构", "execution_phase": "init", "status": "required", "confidence": "medium" }
    ],
    "execution_flow": [
      { "flow_step_no": 1, "flow_step_name": "获取入参", "description": "从 UX 数据源获取组织和期间" },
      { "flow_step_no": 2, "flow_step_name": "查询明细", "description": "查询 DAT_CZFH_DataCollect 明细" },
      { "flow_step_no": 3, "flow_step_name": "输出数据源", "description": "以 ux_datasource_format 返回" }
    ],
    "clarification_items": [
      { "item": "页面明细列表需要展示哪些字段？", "status": "pending", "owner": "业务顾问B" }
    ],
    "technical_review_items": [],
    "evidence": [
      { "evidence_type": "tool_result", "source_name": "get_datatable_definition", "source_object": "DAT_CZFH_DataCollect", "used_for": "初步确认数据源", "summary": "数据源存在，但明细字段需业务确认", "confidence": "medium" }
    ],
    "validation_result": {
      "all_sources_confirmed": false,
      "all_fields_mapped": false,
      "missing_fields": ["return_fields"],
      "warnings": ["业务方未确认展示字段"]
    },
    "code_generation_context": null,
    "created_at": "2026-06-04T11:00:00Z",
    "updated_at": "2026-06-04T11:00:00Z"
  }
];
