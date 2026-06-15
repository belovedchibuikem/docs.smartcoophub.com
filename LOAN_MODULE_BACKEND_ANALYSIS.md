# Loan Module – Backend Analysis & Mobile Implementation Guide

## Backend Loan Flow (Start to Finish)

### 1. Loan Plans (Entry)
| Step | API | Purpose |
|------|-----|---------|
| 1 | `GET /loan/plans` | List active loan plans for user's cooperative. Returns: id, name, interest_rate, duration, total_installment, installment_interval, maximum_amount (%), form, loan_type. |

### 2. Apply Flow
| Step | API | Purpose |
|------|-----|---------|
| 2a | `POST /loan/apply/{plan_id}` | Submit amount. Body: `{ amount }`. Max amount = (plan.maximum_amount/100) * user.savings_balance. Returns: plan, amount, form_data, delayCharge. **Stores in session** (web). |
| 2b | `POST /loan/confirm/{plan_id}` | Confirm loan. Body: `{ amount, guarantor?: [{name, email}] }`. Creates Loan (status=0 PENDING). **Requires session from apply** – mobile stateless gap. |

### 3. Staff Approval (Backend)
- Staff approves/rejects → Loan status becomes 1 (RUNNING) or 2 (REJECTED).

### 4. Active Loan & Repayment
| Step | API | Purpose |
|------|-----|---------|
| 3 | `GET /loan/list` | User's loans with plan, nextInstallment. Status: 0=Pending, 1=Running, 2=Rejected, 3=Paid. |
| 4 | `GET /loan/instalment/logs/{loan_number}` | Installment schedule: dates, amounts, paid status, payableAmount. |
| 5 | `GET /loan/deposit/methods/{id}` | Payment methods (id = plan_id). **Note:** Backend controller expects (plan_id, loan_number) – route may need update. |
| 6 | `POST /loan/deposit/insert` | Process payment. Body: `plan_id`, `loan_number`, `installment_date` (JSON array), `amount`, `method_code`, `method_currency`. |

### 5. Loan Model Fields
- loan_number, user_id, cooperative_id, plan_id
- amount, per_installment, total_installment, given_installment
- installment_interval, delay_value, charge_per_installment, fraction
- status (0 pending, 1 running, 2 rejected, 3 paid)

### 6. Interest Modes
- 1: Simple – interest added to principal, repaid over installments
- 2: Upfront – interest deducted from disbursement
- 3: Reducing balance – interest on declining principal

## Mobile Screens & Mapping

| Screen | Node ID | Backend Integration |
|--------|---------|---------------------|
| Loan Plans | 2409-9206 | GET /loan/plans |
| Active Loan | 2631-10069 | GET /loan/list (status=1) |
| Pending Requests | 2636-10274 | GET /loan/list (status=0) |
| Apply (Borrow Amount) | 2409-9848, 2409-10809 | POST /loan/apply/{plan_id} |
| Application Form | 2409-11027 | Guarantors; POST /loan/confirm |
| Loan Summary | 2409-10933 | Preview before confirm |
| My Loan (Repayment) | 2631-10143 | Loan detail + Pay → payment |
| Installment Schedule | loan-instalment-schedule | GET /loan/instalment/logs/{loan_number} |
| Payment Method | 2476-7364 | GET/POST loan/deposit |
| Success | 2409-11038, 2744-14115 | Post-confirm / post-payment |

## Design Principles (Existing)
- AppColors, AppSpacing, AppTextStyles, AppDimensions
- CachedNetworkImage for network images
- GoRouter for navigation
- Const constructors where possible
