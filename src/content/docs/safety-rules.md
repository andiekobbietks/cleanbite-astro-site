---
title: Safety rules
description: Non-negotiable rules for the CleanBite prototype.
---

## Non-negotiable rules

| Rule | What it means |
|---|---|
| Synthetic data only | Use `@example.test` and fake records. No real patient data, ever. |
| No autonomous clinical advice | The prototype does not make clinical decisions. Risk cases go to human review and stop. |
| Minimum access | Named accounts, MFA, role-based access (RBAC). Only the access needed. |
| Evidence before done | No ticket is done without acceptance criteria and evidence. |
| Separate from core | CleanBite custom code stays in its own addon/repo; Odoo core stays separate. |
| Gated clinical phase | Any clinical records/AI/special-category data is a separate phase with DPIA, controls, and sign-off. |

## Do / do not

| Do | Do not |
|---|---|
| Use synthetic names and `@example.test` emails | Use real patient data |
| Add screenshots/logs/PR links as evidence | Mark work done without evidence |
| Ask when access/data/risk is unclear | Guess silently |
| Stop and escalate risk cases | Give autonomous clinical advice |
| Keep CleanBite code in its own addon/repo | Change Odoo core for quick fixes |
