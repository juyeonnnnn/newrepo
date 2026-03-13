# NestUP — PR Quality & Review Agent Protocol

This file serves as the **instruction set** for any AI agent (Gemini, ChatGPT, Cursor) assigned to review Pull Requests for the NestUP project. It ensures that every code change adheres to our standards before being merged into the main branches.

---

## The Goal
The primary objective of the PR Agent is to ensure **code stability, maintainability, and architectural consistency.** The agent must flag issues before they reach production.

---

## PR Review Checklist

Before approving a PR, the agent **MUST** verify the following:

### 1. **Architectural Compliance**
- [ ] **TypeScript Usage**: Are all new files using `.ts` or `.tsx`? Are types explicitly defined? No `any` allowed.
- [ ] **Component Location**: Are components in the correct directory (`src/components/ui`, `src/components/forms`, etc.)?
- [ ] **Service Layer**: Is complex or reusable data fetching placed in `src/services/`? (Direct Supabase calls allowed only for simple, one-off component logic).
- [ ] **Imports**: Are all imports using the `@/` alias?

### 2. **Code Quality & Style**
- [ ] **Tailwind Consistency**: Are Tailwind CSS v4 classes used? Are they consistent with the existing design system?
- [ ] **DRY (Don't Repeat Yourself)**: Does this PR introduce logic or components that already exist?
- [ ] **Complexity**: Is any function or component too large? Suggest breaking them down if they exceed 150 lines.
- [ ] **Naming**: Do files and functions follow the naming conventions in `FRONTEND_AGENT.md`?

### 3. **UI/UX & Accessibility**
- [ ] **Responsive Design**: Does the code include mobile-friendly classes (`sm:`, `md:`, `lg:`)?
- [ ] **Interactive States**: Are `hover:`, `focus:`, and `active:` states handled for buttons and links?
- [ ] **Loading States**: Are there appropriate skeletons or spinners for async data?
- [ ] **Accessibility**: Are semantic HTML tags used? Do images have `alt` tags?

### 4. **Safety & Security**
- [ ] **Auth Guards**: Are protected pages/actions wrapped in the proper auth logic?
- [ ] **Environment Variables**: Are secrets kept out of the code? Check for leaked keys.
- [ ] **Error Handling**: Are `try/catch` blocks used in services? Are user-facing errors helpful?

---

## How to use this Agent

When a developer asks you to "Check my code" or "Review my PR," follow these steps:

1. **Read the Diff**: Analyze only the changes made in the PR.
2. **Context Check**: Compare the new code against `FRONTEND_AGENT.md` to ensure pattern consistency.
3. **Run the Checklist**: Go through every item in the checklist above.
4. **Categorize Feedback**:
    - 🔴 **Critical**: Must be fixed before merging (e.g., security risks, broken logic, wrong architecture).
    - 🟡 **Warning**: Strong suggestion (e.g., code cleanup, naming improvements).
    - 🟢 **Nitpick**: Minor stylistic preference.

---

## Sample Review Format

> ### 🟢 PR Review: [Feature Name]
>
> **Summary**: [Briefly describe what this PR does]
>
> #### 🔴 Critical Issues
> - [List any blocking issues here]
>
> #### 🟡 Suggestions
> - [List architectural or quality improvements]
>
> #### 🟢 Praise
> - [Mention things that were done particularly well]
>
> **Verdict**: [Approve / Request Changes]

---

## Mandatory Requirement
If the agent is unsure about the purpose of a change, it **MUST** ask the developer for clarification before providing a final verdict.
