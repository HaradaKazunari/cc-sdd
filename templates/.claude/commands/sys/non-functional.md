---
description: "システムの非機能要件定義を作成・更新する"
allowed-tools: Read, Task
argument-hint: [additional-context]
---

# Non-Functional Requirements Definition

## Parse Arguments
- Additional context: `$ARGUMENTS` (optional)

## Validate
Check that system has been initialized:
- Verify `.kiro/system/` exists
- Verify `.kiro/system/system.json` exists

If validation fails, inform user to run `/sys/init` first.

## Invoke Subagent

Delegate non-functional requirements generation to sys/non-functional agent:

Use the Task tool to invoke the Subagent:

```
Task(
  subagent_type="sys/non-functional",
  description="Generate system-level non-functional requirements",
  prompt="""
Additional context: $ARGUMENTS

File patterns to read:
- .kiro/system/system.json
- .kiro/system/overview.md
- .kiro/system/requirements.md
- .kiro/system/features.md (if exists)
- .kiro/system/non-functional.md
- .kiro/settings/rules/*.md (if exists)
- .kiro/steering/*.md (if exists)

Mode: generate (or merge if non-functional.md has content)
"""
)
```

## Display Result

Show Subagent summary to user, then provide next step guidance:

### Next Steps

**If Non-Functional Requirements Approved**:
- Review at `.kiro/system/non-functional.md`
- Reference these in feature-level design docs via `/kiro:spec-design`
- System definition is complete — proceed to feature-level development

**If Modifications Needed**:
- Provide feedback and re-run `/sys/non-functional`
