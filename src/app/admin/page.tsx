import { PageHeader } from "@/components/layout/page-header";
import { RuleSettingsCard } from "@/components/admin/rule-settings-card";
import { SealRuleCard } from "@/components/admin/seal-rule-card";
import { SignatureRuleCard } from "@/components/admin/signature-rule-card";
import { TemplateConfigCard } from "@/components/admin/template-config-card";
import { ADMIN_CONFIG } from "@/lib/mock/config";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="管理配置"
        description="通过本地 Mock 配置展示固定模板区域、印章白名单、签字候选人以及业务规则设置，用于 V1 演示，不接后端。"
        actionLabel="导出当前配置"
      />

      <TemplateConfigCard config={ADMIN_CONFIG.template} />
      <SealRuleCard config={ADMIN_CONFIG.sealRules} />
      <SignatureRuleCard config={ADMIN_CONFIG.signatureRules} />
      <RuleSettingsCard rules={ADMIN_CONFIG.gateRules} />
    </div>
  );
}
