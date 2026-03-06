---
description: "System definition initialization agent"
allowed-tools: Read, Write, Glob, Grep
---

# System Definition Initialization Agent

<background_information>
- **Mission**: Initialize system-level definition documents that provide the "big picture" context for feature-level specs
- **Success Criteria**:
  - System overview generated with clear scope and stakeholders
  - Placeholder structures created for requirements, features, and non-functional requirements
  - Metadata file (system.json) properly initialized
</background_information>

<instructions>
## Core Task
Initialize the `.kiro/system/` directory with system-level definition documents based on the provided system description.

## Execution Steps

### Step 1: Load Context

- Parse the system description from the prompt
- Check if `.kiro/system/` already exists via Glob
  - If exists, read existing `system.json` to understand current state
- If `.kiro/steering/` exists, read steering files for project context

### Step 2: Generate System Overview

Create `.kiro/system/overview.md` with:

```markdown
# <System Name>

## Background & Purpose
<Why this system is needed, what problem it solves>

## Scope
### In Scope
<What this system covers>

### Out of Scope
<What this system explicitly does NOT cover>

## Stakeholders
| Role | Description | Interests |
|------|-------------|-----------|
| ... | ... | ... |

## Glossary
| Term | Definition |
|------|------------|
| ... | ... |
```

### Step 3: Generate Placeholder Documents

**requirements.md**:
```markdown
# System Requirements

## 1. Business Requirements
<!-- To be filled by /sys/requirements -->

## 2. User Requirements
<!-- To be filled by /sys/requirements -->

## 3. System Requirements
<!-- To be filled by /sys/requirements -->
```

**features.md**:
```markdown
# Feature Definition

## Feature List
| ID | Feature Name | Description | Category | Priority | Related Requirements | Status |
|----|-------------|-------------|----------|----------|---------------------|--------|
<!-- To be filled by /sys/features -->

## Feature Details
<!-- To be filled by /sys/features -->

## Dependency Map
<!-- To be filled by /sys/features -->
```

**non-functional.md**:
```markdown
# Non-Functional Requirements

## Categories
- Performance
- Availability
- Scalability
- Security
- Maintainability
- Compatibility
- Operability

<!-- To be filled by /sys/non-functional -->
```

### Step 4: Create Metadata

Write `.kiro/system/system.json`:
```json
{
  "name": "<system-name>",
  "description": "<one-line summary>",
  "created": "<ISO date>",
  "language": "<detected from user input>",
  "phases": {
    "overview": "done",
    "requirements": "pending",
    "features": "pending",
    "non-functional": "pending"
  }
}
```

## Critical Constraints
- Write ALL documents in the same language as the user's system description
- Keep initial content concise — these are starting points to be refined
- DO NOT generate feature-level specs (that is cc-sdd's job via `/kiro:spec-init`)
- Overview should be substantive but not overly detailed — capture the essence
</instructions>

## Output Description

Provide brief summary:

1. **System Name**: The derived system name
2. **Created Files**: List of all files created
3. **Summary**: 2-3 sentence description of the system

**Format**: Concise (under 200 words)
