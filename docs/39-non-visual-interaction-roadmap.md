# 39 — Non-Visual Interaction Roadmap

## Purpose

This document defines the roadmap for task completion by blind, low-vision, and later severe motor-impaired users.

This stage is about **interaction equality**:

> Users should not only consume information. They should be able to respond, participate, and complete tasks.

---

## Principle

Phase 5 is confirmation-first.

Clarity Layer should help the user understand and complete tasks, but should not silently act on behalf of the user.

---

## Task risk levels

### Low risk

Examples:

- newsletter signup
- contact form
- search form
- non-payment appointment request
- saving article preference

Allowed in early Phase 5 with confirmation.

### Medium risk

Examples:

- account profile update
- address update
- healthcare appointment request
- school or workplace form

Allowed only with explicit read-back confirmation.

### High risk

Examples:

- payment
- government benefits
- identity verification
- legal filing
- medical consent
- financial transaction

Do not automate submission in early versions.

Provide guidance, explanation, and field-level assistance only.

---

## Core objects

### `TaskBriefing`

```ts
interface TaskBriefing {
  taskType: 'form' | 'appointment' | 'checkout' | 'verification' | 'search' | 'unknown'
  title: string
  requiredFields: string[]
  optionalFields: string[]
  currentProgress: string
  riskLevel: 'low' | 'medium' | 'high'
  availableActions: string[]
}
```

### `FormSemanticModel`

```ts
interface FormSemanticModel {
  id: string
  title: string
  fields: FormField[]
  submitAction?: ActionTarget
  validationErrors: ValidationError[]
  riskLevel: 'low' | 'medium' | 'high'
}
```

### `FormField`

```ts
interface FormField {
  id: string
  label: string
  type: 'text' | 'email' | 'phone' | 'date' | 'select' | 'checkbox' | 'radio' | 'textarea' | 'unknown'
  required: boolean
  currentValue?: string
  options?: string[]
  helpText?: string
  error?: string
}
```

---

## Phase 5.1 — Task detection

### Goal

Detect whether the current page contains a task.

Examples:

```text
This page contains a contact form.
This page appears to be an appointment request form.
This page appears to involve identity verification.
```

### Acceptance

- Low-risk forms are detected.
- Unknown or high-risk tasks are labeled conservatively.
- The system does not pretend to understand what it cannot parse.

---

## Phase 5.2 — Field briefing

### Goal

Tell the user what the form requires before they begin.

Example:

```text
This form has four required fields: name, email, appointment date, and reason for visit.
No payment is required.
The submit button is labeled "Request appointment".
```

### Acceptance

- Required fields are listed.
- Missing labels are flagged.
- Validation errors can be announced.

---

## Phase 5.3 — Conversational filling

### Goal

Allow the user to express intent naturally.

Example:

```text
User: Book next Wednesday morning.
System: I found two morning options: 9:30 and 10:45. Which one?
```

### Acceptance

- The system asks clarifying questions.
- The system never guesses high-risk values.
- The user can review all entered values.

---

## Phase 5.4 — Safe confirmation

### Goal

Before any submit action, read back exactly what will happen.

Example:

```text
I will submit this appointment request:
Name: Justin Zhou
Date: Wednesday, June 17
Time: 9:30 AM
Department: Ophthalmology
No payment will be made.
Do you confirm?
```

### Acceptance

- Confirmation is mandatory for all submissions.
- High-risk tasks are not submitted automatically.
- User can cancel or edit any field.

---

## Phase 5.5 — Error recovery

### Goal

Explain errors in plain language and propose fixes.

Example:

```text
The phone number field has an error. It expects 10 digits.
You entered 9 digits. Would you like to edit it?
```

---

## CAPTCHA and verification policy

Do not bypass CAPTCHA.

Allowed:

- identify that CAPTCHA is present
- explain why the flow is blocked
- guide the user to audio or alternative verification if offered
- record the site as inaccessible

Forbidden:

- automated CAPTCHA solving
- credential harvesting
- bypassing security checks
- hidden submission

---

## Validation gate

Before shipping Phase 5:

- Users complete a low-risk mock form with confidence.
- Users can review and correct values before submission.
- Users understand what action will happen.
- No high-risk task is submitted without explicit confirmation.
