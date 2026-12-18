---
title: "How Employers Calculate Federal Withholding: 2026 Percentage Method"
description: "A line-by-line walk through IRS Pub 15-T Worksheet 1A, with 2026 tables and worked paycheck examples for single and married W-4s."
pubDate: 2026-12-18
tags: ["withholding", "W-4", "federal tax", "payroll"]
---

Most payroll systems figure your federal income tax withholding the same way: they take your taxable pay for the period, multiply it by the number of paydays in a year, subtract a fixed allowance tied to your filing status, run the result through an annual rate table from IRS Publication 15-T, and divide the tax back down to one paycheck. For 2026, a single filer who checks nothing extra on Form W-4 has no federal income tax withheld on the first $7,500 of adjusted annual wages, then 10%, 12%, 22% and so on above that. The rest of this guide walks through each step, shows the 2026 tables, and works three real examples.

## Where the method comes from

The IRS publishes the rules employers use in **Publication 15-T, Federal Income Tax Withholding Methods**. Section 1 of the 2026 edition is the "Percentage Method Tables for Automated Payroll Systems," built around **Worksheet 1A**. The IRS says this method works for any amount of wages and for Forms W-4 from any year, which is why most payroll software uses it. (Section 2 has wage bracket tables for manual payroll, which generally only cover annual wages under $100,000.)

The 2026 tables reflect P.L. 119-21, the 2025 tax law that made the current individual tax rates permanent and raised the standard deduction. For 2026, the standard deduction is $16,100 for single filers, $32,200 for married filing jointly and $24,150 for heads of household.

If you want the bigger picture of how withholding fits into your paycheck before diving into the arithmetic, see [how federal tax withholding works](/blog/055-how-federal-tax-withholding-works).

## Worksheet 1A, step by step

Here is what each part of the worksheet does for a 2020-or-later Form W-4, in plain terms.

**Step 1 – Annualize your wages and apply W-4 adjustments**

- **1a:** Your taxable wages for this pay period. This is gross pay *minus* pre-tax deductions that are exempt from income tax withholding, such as traditional 401(k) elective deferrals. (Those deferrals still count for Social Security and Medicare.)
- **1b:** The number of pay periods in a year: 52 weekly, 26 biweekly, 24 semimonthly, 12 monthly.
- **1c:** 1a × 1b = annualized wages.
- **1d–1e:** Add any "other income" you entered in W-4 Step 4(a).
- **1f:** Your W-4 Step 4(b) deductions.
- **1g:** A built-in allowance: **$12,900** if you checked married filing jointly, **$8,600** for every other filing status. If you checked the Step 2 box (two jobs), this is **$0**.
- **1h–1i:** Subtract 1f + 1g from 1e. The result is your **Adjusted Annual Wage Amount** (never below zero).

**Step 2 – Look up the tentative annual tax**

Find the row in the annual percentage method table that matches your filing status and whether the Step 2 box is checked. Subtract the row's starting amount from your adjusted annual wage, multiply by the row's percentage, and add the row's fixed "tentative amount." Divide that annual figure by the number of pay periods.

**Step 3 – Subtract credits**

Take the dollar amount from W-4 Step 3 (for 2026, $2,200 per qualifying child under 17 and $500 per other dependent, plus other credits), divide it by the number of pay periods, and subtract it. Withholding can't go below zero here.

**Step 4 – Add extra withholding**

Add any per-paycheck amount you wrote in W-4 Step 4(c). That's the federal income tax withheld from the check.

### Why $8,600 and not the full standard deduction?

The table itself has a 0% row that covers the rest. For a single filer, the 1g allowance of $8,600 plus the $7,500 zero-rate band in the table adds up to $16,100, the full 2026 standard deduction. For married filing jointly, $12,900 plus the $19,300 zero band equals $32,200. The split exists so that when you check the Step 2 box, the allowance drops to $0 and a separate table with roughly half-width brackets kicks in.

## The 2026 annual percentage method tables

These are the "Standard withholding" schedules (Step 2 box **not** checked). Apply them to the Adjusted Annual Wage Amount from line 1i.

**Single or Married Filing Separately**

| Adjusted annual wage | Tax |
|---|---|
| $0 – $7,500 | $0 |
| $7,500 – $19,900 | 10% of the amount over $7,500 |
| $19,900 – $57,900 | $1,240 + 12% over $19,900 |
| $57,900 – $113,200 | $5,800 + 22% over $57,900 |
| $113,200 – $209,275 | $17,966 + 24% over $113,200 |
| $209,275 – $263,725 | $41,024 + 32% over $209,275 |
| $263,725 – $648,100 | $58,448 + 35% over $263,725 |
| Over $648,100 | $192,979.25 + 37% over $648,100 |

**Married Filing Jointly**

| Adjusted annual wage | Tax |
|---|---|
| $0 – $19,300 | $0 |
| $19,300 – $44,100 | 10% of the amount over $19,300 |
| $44,100 – $120,100 | $2,480 + 12% over $44,100 |
| $120,100 – $230,700 | $11,600 + 22% over $120,100 |
| $230,700 – $422,850 | $35,932 + 24% over $230,700 |
| $422,850 – $531,750 | $82,048 + 32% over $422,850 |
| $531,750 – $788,000 | $116,896 + 35% over $531,750 |
| Over $788,000 | $206,583.50 + 37% over $788,000 |

Head of household has its own schedule (zero-rate band up to $15,550, 10% band up to $33,250). Pub 15-T also prints matching weekly, biweekly, semimonthly and monthly versions for manual payroll, but the annual table above gives the same answer once you divide by the number of pay periods.

## Worked example 1: single, biweekly, with a 401(k)

Maria is paid $2,500 every two weeks, contributes $125 per check to a traditional 401(k), and filed a 2026 W-4 as single with nothing in Steps 2 through 4.

| Line | Calculation | Amount |
|---|---|---|
| 1a | $2,500 − $125 401(k) | $2,375 |
| 1c | $2,375 × 26 | $61,750 |
| 1g | Single, Step 2 not checked | $8,600 |
| 1i | $61,750 − $8,600 | $53,150 |
| 2g | $1,240 + 12% × ($53,150 − $19,900) | $5,230 |
| 2h | $5,230 ÷ 26 | **$201.15** |

Maria has about **$201.15** in federal income tax withheld each payday. Separately, Social Security (6.2%) and Medicare (1.45%) are figured on the full $2,500, because 401(k) deferrals don't reduce FICA wages: $155.00 and $36.25 per check.

## Worked example 2: same paycheck, two W-4 changes

**Adding a child in Step 3.** If Maria enters $2,200 in Step 3 for one qualifying child, the worksheet subtracts $2,200 ÷ 26 = $84.62 per check. Withholding drops from $201.15 to **$116.54**.

**Claiming a deduction in Step 4(b) instead.** Suppose she expects $6,000 of qualified overtime premium pay for the year and enters it in Step 4(b) using the Deductions Worksheet on the 2026 W-4. Line 1i falls to $47,150, the annual tentative tax falls to $4,510, and withholding becomes **$173.46** per check. Notice the difference: a credit in Step 3 cuts withholding dollar for dollar, while a deduction in Step 4(b) only cuts it by your marginal rate (here 12%).

The 2026 W-4's Deductions Worksheet is where the newer deductions belong: qualified tips (up to $25,000), the "half" portion of qualified overtime (up to $12,500, or $25,000 married filing jointly), qualified passenger vehicle loan interest (up to $10,000), and the $6,000 deduction for filers 65 and older, each with income limits printed on the worksheet. Entering realistic amounts there is how you see those breaks in your paycheck instead of waiting for your refund.

## Worked example 3: the Step 2 checkbox for two-earner couples

A married couple each earns $4,000 semimonthly ($96,000 a year each, $192,000 combined). Look at one spouse's paycheck:

| Setting | Allowance (1g) | Adjusted annual wage | Annual tentative tax | Per check |
|---|---|---|---|---|
| MFJ, Step 2 **not** checked | $12,900 | $83,100 | $7,160 | **$298.33** |
| MFJ, Step 2 **checked** | $0 | $96,000 | $12,290 | **$512.08** |

Without the box, each employer assumes its paycheck is the household's only income and gives each spouse the full joint-return zero band and low brackets. That's why two-earner couples who leave Step 2 blank often owe in April. Checking the box on *both* W-4s switches each employer to a schedule with half-width brackets and no 1g allowance, which the 2026 W-4 says is generally more accurate when the two jobs pay about the same. When one job pays far more than the other, the IRS points couples to the Multiple Jobs Worksheet or the online Tax Withholding Estimator instead. Our [W-4 guide](/blog/052-how-to-fill-out-w4-form) explains those options.

## What the percentage method doesn't cover

- **Bonuses and other supplemental wages.** When paid separately, these are often withheld at a flat 22% rather than through Worksheet 1A. See [how bonus pay is taxed](/blog/085-how-bonus-pay-is-taxed).
- **No W-4 on file.** Pub 15 tells employers to treat a new employee who doesn't hand in a W-4 as single (or married filing separately) with no entries in Steps 2 through 4, which is exactly the setup in Example 1.
- **Old W-4s.** Employees with a 2019-or-earlier W-4 who never filed a new one are run through a different branch of the same worksheet that still uses withholding allowances.
- **Additional Medicare Tax.** Separate from income tax withholding, employers must withhold an extra 0.9% on wages above $200,000 in a calendar year, starting with the pay period in which you cross that amount.

## What changes for 2027

The IRS has already released the 2027 edition of Pub 15-T for paychecks dated January 1, 2027 or later. The 1g allowances stay at $12,900 (married filing jointly) and $8,600 (other statuses), but the table bands are adjusted for inflation. For a single filer, for example, the 0% band rises to $8,000 and the 10% band runs to $20,800. Those 2027 numbers line up with the 2027 standard deduction of $16,600 for single filers ($33,200 married filing jointly). If your pay stays the same, expect slightly lower federal withholding in January.

## What to do with this

1. **Pull your latest pay stub** and find federal taxable wages for the period (often labeled "Fed taxable" or similar). That's line 1a.
2. **Run Worksheet 1A** using your W-4 entries and the table above. If your result is close to what's on your stub, your employer has your W-4 set up the way you think.
3. **If it's off,** check your filing status, the Step 2 box, and whether pre-tax deductions are being taken. A mismatch usually means an old or incomplete W-4.
4. **Decide whether the withholding fits your actual tax.** Withholding is an estimate. If you have a second job, side income, or large deductions, use the IRS Tax Withholding Estimator and file a new W-4 with your employer.
5. **Estimate your full take-home pay**, including state tax and FICA, with our [paycheck calculator](/).

*Sources: IRS Publication 15-T (2026) and (2027), Federal Income Tax Withholding Methods; IRS Publication 15 (2026), Employer's Tax Guide; 2026 Form W-4 and its Step 4(b) Deductions Worksheet; Rev. Proc. 2025-32 (2026 inflation adjustments); IRS news release IR-2026-133 (2027 inflation adjustments).*
