---
description: "システム全体の要件定義を作成・更新する"
allowed-tools: Read, Task
argument-hint: [additional-context]
---

# System Requirements Definition

## Parse Arguments
- Additional context: `$ARGUMENTS` (optional)

## Validate
Check that system has been initialized:
- Verify `.kiro/system/` exists
- Verify `.kiro/system/system.json` exists

If validation fails, inform user to run `/sys/init` first.

## Invoke Subagent

Delegate requirements generation to sys/requirements agent:

Use the Task tool to invoke the Subagent:

```
Task(
  subagent_type="sys/requirements",
  description="Generate system-level requirements definition",
  prompt="""
Additional context: $ARGUMENTS

File patterns to read:
- .kiro/system/system.json
- .kiro/system/overview.md
- .kiro/system/requirements.md
- .kiro/settings/rules/*.md (if exists)
- .kiro/steering/*.md (if exists)

Mode: generate (or merge if requirements.md has content)
"""
)
```

## Display Result

Show Subagent summary to user, then provide next step guidance:

### Next Phase: Feature Definition

**If Requirements Approved**:
- Review generated requirements at `.kiro/system/requirements.md`
- Run `/sys/features` to derive feature list from requirements
- Individual features can then be developed with `/kiro:spec-init`

**If Modifications Needed**:
- Provide feedback and re-run `/sys/requirements`
