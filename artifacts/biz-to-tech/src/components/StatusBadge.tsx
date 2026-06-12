import { Badge } from "@/components/ui/badge";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

interface StatusBadgeProps {
  type: "clarity" | "risk" | "status" | "priority" | "code_eligible" | "confidence" | "boolean";
  value: string | boolean;
}

export function StatusBadge({ type, value }: StatusBadgeProps) {
  let label = String(value);
  let variant: BadgeVariant = "default";
  let className = "";

  switch (type) {
    case "clarity":
      switch (value) {
        case "clear": label = "清晰"; className = "bg-green-100 text-green-800 border-green-200"; break;
        case "partially_clear": label = "部分清晰"; className = "bg-blue-100 text-blue-800 border-blue-200"; break;
        case "business_unclear": label = "业务待澄清"; className = "bg-orange-100 text-orange-800 border-orange-200"; break;
        case "technical_unclear": label = "技术待确认"; className = "bg-purple-100 text-purple-800 border-purple-200"; break;
        case "complex": label = "复杂"; className = "bg-red-100 text-red-800 border-red-200"; break;
      }
      break;
    case "risk":
      switch (value) {
        case "low": label = "低风险"; className = "bg-green-100 text-green-800 border-green-200"; break;
        case "medium": label = "中风险"; className = "bg-yellow-100 text-yellow-800 border-yellow-200"; break;
        case "high": label = "高风险"; className = "bg-orange-100 text-orange-800 border-orange-200"; break;
        case "complex": label = "极高风险"; className = "bg-red-100 text-red-800 border-red-200"; break;
      }
      break;
    case "status":
      switch (value) {
        case "ready_for_code_generation": label = "可生成代码"; className = "bg-green-100 text-green-800 border-green-200"; break;
        case "need_business_clarification": label = "需业务澄清"; className = "bg-orange-100 text-orange-800 border-orange-200"; break;
        case "need_technical_review": label = "需技术审核"; className = "bg-purple-100 text-purple-800 border-purple-200"; break;
        case "technical_draft_generated": label = "草稿已生成"; className = "bg-blue-100 text-blue-800 border-blue-200"; break;
      }
      break;
    case "priority":
      switch (value) {
        case "high": label = "高"; className = "bg-orange-100 text-orange-800 border-orange-200"; break;
        case "medium": label = "中"; className = "bg-blue-100 text-blue-800 border-blue-200"; break;
        case "low": label = "低"; className = "bg-gray-100 text-gray-800 border-gray-200"; break;
      }
      break;
    case "code_eligible":
      if (value === true) {
        label = "可生成"; className = "bg-green-100 text-green-800 border-green-200";
      } else {
        label = "不可生成"; className = "bg-gray-100 text-gray-800 border-gray-200";
      }
      break;
    case "confidence":
      switch (value) {
        case "high": label = "高"; className = "bg-green-100 text-green-800 border-green-200"; break;
        case "medium": label = "中"; className = "bg-yellow-100 text-yellow-800 border-yellow-200"; break;
        case "low": label = "低"; className = "bg-red-100 text-red-800 border-red-200"; break;
      }
      break;
    case "boolean":
      if (value === true) {
        label = "是"; className = "bg-green-100 text-green-800 border-green-200";
      } else {
        label = "否"; className = "bg-red-100 text-red-800 border-red-200";
      }
      break;
  }

  return (
    <Badge variant="outline" className={`font-normal whitespace-nowrap ${className}`}>
      {label}
    </Badge>
  );
}
