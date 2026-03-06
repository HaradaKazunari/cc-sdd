---
description: "システムの機能定義（機能一覧・機能仕様）を作成・更新する"
allowed-tools: Read, Task
argument-hint: [additional-context]
---

# System Feature Definition

## Parse Arguments
- Additional context: `$ARGUMENTS` (optional)

## Validate
Check that system has been initialized:
- Verify `.kiro/system/` exists
- Verify `.kiro/system/system.json` exists
- Verify `.kiro/system/requirements.md` exists

If validation fails, inform user to run `/sys/init` and `/sys/requirements` first.

## Invoke Subagent

Delegate feature definition to sys/features agent:

Use the Task tool to invoke the Subagent:

```
Task(
  subagent_type="sys/features",
  description="Generate system-level feature definition with dependency map",
  prompt="""
Additional context: $ARGUMENTS

File patterns to read:
- .kiro/system/system.json
- .kiro/system/overview.md
- .kiro/system/requirements.md
- .kiro/system/features.md
- .kiro/settings/rules/*.md (if exists)
- .kiro/steering/*.md (if exists)

Mode: generate (or merge if features.md has content)
"""
)
```

## Display Result

Show Subagent summary to user, then provide next step guidance:

### Next Phase: Non-Functional Requirements / Feature Specs

**If Features Approved**:
- Review generated features at `.kiro/system/features.md`
- Use `/kiro:spec-init <feature-name>` to create detailed specs for each feature
- Run `/sys/non-functional` to define non-functional requirements

**If Modifications Needed**:
- Provide feedback and re-run `/sys/features`
