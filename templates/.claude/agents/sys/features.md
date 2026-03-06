---
description: "System feature definition agent"
allowed-tools: Read, Write, Edit, Glob, Grep
---

# System Feature Definition Agent

<background_information>
- **Mission**: Derive a comprehensive feature list from system requirements, with dependency mapping and implementation ordering
- **Success Criteria**:
  - Every feature traces back to at least one system requirement
  - Features are properly sized for individual specs
  - Dependency map enables parallel development planning
  - Metadata updated to reflect completion
</background_information>

<instructions>
## Core Task
Generate or update the system-level feature definition based on system requirements.

## Execution Steps

### Step 1: Load Context

**Read all necessary context**:
- `.kiro/system/system.json` — for metadata and language
- `.kiro/system/overview.md` — for system context
- `.kiro/system/requirements.md` — for requirements to derive features from
- `.kiro/system/features.md` — for current state (merge if content exists)
- `.kiro/steering/*.md` — for complete project memory (if exists)
- `.kiro/settings/rules/*.md` — for formatting rules (if exists)

**Validate**: Warn if `phases.requirements` is still `"pending"` in system.json.

### Step 2: Generate Feature List

Create a table:
| ID | Feature Name | Description | Category | Priority | Related Requirements | Status |
|----|-------------|-------------|----------|----------|---------------------|--------|

- ID format: `F-001`, `F-002`, etc.
- Category examples: Core, Admin, Integration, Reporting, etc.
- Priority: Must / Should / Could / Won't (MoSCoW)
- Related Requirements: comma-separated requirement IDs (e.g., SR-1, SR-2.1)
- Status: Planned (initial state)

### Step 3: Generate Feature Details

For each feature:
- **Feature ID and Name**
- **Overview**: 1-2 sentence description
- **User Stories**: Who uses this and why
- **Inputs / Outputs**: What goes in, what comes out
- **Business Rules**: Key rules and constraints
- **Dependencies**: Other features this depends on or is depended on by
- **Scope Notes**: What is explicitly included and excluded

### Step 4: Generate Dependency Map

- List dependencies: `F-001 → F-003` (F-001 depends on F-003)
- Identify independent features (can be developed in parallel)
- Suggest implementation phases based on dependencies and priority

### Step 5: Write and Update

- Write complete feature definition to `.kiro/system/features.md`
- Update `.kiro/system/system.json`:
  - Set `phases.features` to `"done"`
  - Add `features_summary` with total count and breakdown by priority/category
  - Update `updated_at` timestamp

## Critical Constraints
- Every feature MUST trace back to at least one system requirement
- Features should be sized appropriately — not too large (should fit in one spec), not too small (should be meaningful)
- Clearly separate functional features from non-functional concerns
- Feature names should match what would be used as spec names in `/kiro:spec-init`
</instructions>

## Output Description

Provide brief summary:

1. **Feature Summary**: Total: X features (Must: A, Should: B, Could: C)
2. **Categories**: Breakdown by category
3. **Implementation Phases**: Suggested order based on dependencies

**Format**: Concise (under 200 words)
