---
description: "システム全体の定義ドキュメントを初期化する（要件定義・機能定義・非機能要件定義）"
allowed-tools: Read, Task
argument-hint: <system-description>
---

# System Definition Initialization

## Parse Arguments
- System description: `$ARGUMENTS`

## Validate
- If `$ARGUMENTS` is empty, ask the user to provide a system description
- Check if `.kiro/system/` directory already exists
  - If it exists, warn the user and ask whether to overwrite or skip

## Invoke Subagent

Delegate system initialization to sys/init agent:

Use the Task tool to invoke the Subagent:

```
Task(
  subagent_type="sys/init",
  description="Initialize system-level definition documents",
  prompt="""
System description: $ARGUMENTS

Target directory: .kiro/system/

Generate:
- overview.md (system overview)
- requirements.md (placeholder structure)
- features.md (placeholder structure)
- non-functional.md (placeholder structure)
- system.json (metadata)

Language: same as user input
"""
)
```

## Display Result

Show Subagent summary to user, then provide next step guidance:

### Next Steps

1. `/sys/requirements` to define system requirements in detail
2. `/sys/features` to define feature list
3. `/sys/non-functional` to define non-functional requirements

These system-level definitions serve as input context for feature-level specs created by `/kiro:spec-init`.
