# Project Cost Analysis & 3-Year Maintenance Forecast
**Project:** Delta Health Center (DHC) Website Redesign (`dhc-frontend`)  
**Date of Report:** August 6, 2026  
**Analysis Period (Work Done So Far):** March 23, 2026 – August 6, 2026 (136 Days / ~4.5 Months)

---

## Executive Summary
This report provides a comprehensive financial assessment of the **Delta Health Center (DHC) Website Redesign** project. It details the cost of development and DevOps engineering completed to date, compares in-house personnel hosting and maintenance strategies against contracting agencies, and contrasts the long-term cost-efficiency of Microsoft Azure (utilizing the Azure Nonprofit Grant) against SiteGround's Business hosting plans over a three-year forecast period.

---

## 1. Cost of Work Done So Far (March 23, 2026 – August 6, 2026)
Since March 23, 2026, the redesign project has been led by **Rod Holmes (Director of AI)**, who has performed all frontend development, Docker configuration, and DevOps pipeline setup. His work successfully transitioned the application from legacy code into a containerized, headless Next.js frontend deployed to both a local UAT environment and a production Microsoft Azure infrastructure.

### Key Milestones Achieved by Rod Holmes:
*   **Frontend Development:** Implemented the Next.js `app` router structure, configured Apollo Client for GraphQL data fetching, built responsive UI elements (header, footer, custom banners, service grids), and integrated core subpages (FAQs, Patient Registration, Women's Health, etc.).
*   **UAT Deployment:** Configured SSH deployment scripts, Docker files (`Dockerfile.uat`, `docker-compose.uat.yml`), and automated packages to build the image locally and deploy to the internal UAT environment (`10.4.0.30`).
*   **Azure Production Deployment:** Implemented GitHub Actions CI/CD workflows (`azure-deploy.yml` and `azure-static-web-apps.yml`), configured the Azure Container Registry (ACR), and integrated Docker configurations for deployment to Azure Container Apps (ACA) and Azure App Service.

### Valuation of Work Done:
To evaluate the cost of Rod's work so far, we consider three different financial models:
1.  **In-House Salary (Pro-rated Base):** Based on the average base salary for a Director of AI in the United States (~$220,000/year or $105.77/hour).
2.  **In-House Fully Burdened Cost:** Base salary plus employer taxes, benefits, insurance, and administrative overhead (estimated at a standard **1.4x multiplier** or $308,000/year).
3.  **Contractor/Agency Equivalent Value:** What DHC would have paid an external Senior Next.js Developer / DevOps Architect to perform the same scope (estimated at **300 hours** of active development at a market rate of **$150/hour**).

| Financial Model | Rate / Cost Basis | Time Period / Hours | Total Value/Cost |
| :--- | :--- | :--- | :--- |
| **1. In-House Base Salary** | $220,000 / year | 4.5 Months | **$82,500** |
| **2. In-House Fully Burdened Cost** | $308,000 / year | 4.5 Months | **$115,500** |
| **3. External Contractor Equivalent** | $150 / hour | 300 Hours (Active) | **$45,000** |

> [!NOTE]
> By utilizing Rod Holmes internally, Delta Health Center saved **$45,000** in direct cash outlays that would have otherwise gone to an external agency. If calculated as a percentage of his executive hours, Rod dedicated approximately 38% of a full-time schedule to complete this engineering work.

---

## 2. 3-Year Hosting Cost Comparison
The `dhc-frontend` project is built on a modern headless architecture: a containerized Next.js frontend (Node.js) that fetches data from a WordPress backend (PHP/MySQL) via GraphQL. This setup requires environments that support both technologies.

We compare two hosting models:
1.  **Microsoft Azure** with the annual **Azure Nonprofit Grant**.
2.  **SiteGround** Cloud hosting (Business Plan) and Shared hosting (GoGeek Plan).

```mermaid
gantt
    title 3-Year Cumulative Hosting Costs
    dateFormat  X
    axisFormat %d
    section Azure (with $2,000/yr Grant)
    Net Out-of-Pocket Cost ($0) : active, 0, 36
    section SiteGround GoGeek Plan
    Cumulative Out-of-Pocket ($1,620) : active, 0, 36
    section SiteGround Business Cloud
    Cumulative Out-of-Pocket ($7,200) : active, 0, 72
```

### Option A: Microsoft Azure (with Azure Nonprofit Grant)
Microsoft provides eligible 501(c)(3) nonprofit organizations with an annual **$2,000 Azure credit grant**.
*   **Frontend (Azure Container Apps - ACA):** ~$45/month (includes basic CPU/Memory allocation, Container Registry storage, Key Vault, and bandwidth).
*   **Backend (Azure App Service - Linux B1/B2):** ~$30/month (hosts the WordPress CMS backend).
*   **Database (Azure DB for MySQL - B1ms burstable):** ~$20/month.
*   **Total Gross Cost:** ~$95/month (~$1,140/year).
*   **Azure Grant Deductible:** -$2,000/year.
*   **Net Cost to DHC:** **$0/year** (with ~$860/year in surplus credits remaining for backups or scaling).

### Option B: SiteGround Managed Hosting
SiteGround offers managed environments. While excellent for traditional WordPress, hosting a headless Next.js frontend on SiteGround is complex, as SiteGround does not support Docker containerization natively in a serverless model.
1.  **SiteGround Cloud (Business Plan):** Designed for growing websites with dedicated resources.
    *   **Cost:** $200.00/month (standard fixed rate, no nonprofit discount).
    *   **3-Year Cost:** **$7,200.00**.
2.  **SiteGround Shared (GoGeek Plan):** Top-tier shared hosting (can run Node.js scripts, but lacks containerization).
    *   **Promotional Price:** ~$7.99/month (1st year, requires multi-year prepay).
    *   **Standard Renewal Rate:** $44.99/month (billed after promotional period).
    *   **3-Year Cost (Assuming promo rate for Yr 1 + standard for Yr 2 & 3):** ~$1,176.00. (If standard renewal is billed throughout: **$1,619.64**).

### Hosting Comparison Matrix (3-Year Forecast)

| Expense Item | Option A: Azure (Nonprofit Grant) | Option B1: SiteGround Business Cloud | Option B2: SiteGround Shared GoGeek |
| :--- | :--- | :--- | :--- |
| **Monthly Cost** | $95.00 (Gross) | $200.00 | $44.99 (Standard renewal) |
| **Annual Gross Cost** | $1,140.00 | $2,400.00 | $539.88 |
| **Annual Nonprofit Grant** | -$2,000.00 | $0.00 | $0.00 |
| **Net Annual Cost** | **$0.00** | **$2,400.00** | **$539.88** |
| **3-Year Hosting Total** | **$0.00** | **$7,200.00** | **$1,619.64** |
| **Remaining Azure Credit** | **+$2,580.00** (Surplus) | $0.00 | $0.00 |
| **Next.js Compatibility** | Native (Docker/CI/CD) | Poor (Requires workarounds) | Poor (Shared limits CPU/memory) |

> [!IMPORTANT]
> **Azure is the clear winner.** It costs **$0 out of pocket** due to the $2,000/year nonprofit grant. Furthermore, Azure natively supports the containerized Next.js/Docker setup that Rod Holmes has already built. Moving to SiteGround would require dismantling the Docker/GitHub Actions infrastructure and hacking Next.js to run on a standard shared server, incurring high engineering costs.

---

## 3. Personnel Comparison: In-House Employee vs. Contracting Agency
To maintain the website post-launch, Delta Health Center must choose between keeping work in-house or employing an external agency.

### In-House Full-Time Web Developer / DevOps Engineer
*   **Salary Range:** ~$110,000 – $140,000/year (mid-to-senior Next.js developer).
*   **Fully Burdened Cost (1.4x):** ~$154,000 – $196,000/year (health insurance, 401k, taxes, equipment, training, office space).
*   **Recruitment Overhead:** ~$16,500 – $28,000 (one-time agency fee).
*   **Onboarding Time:** 3 – 6 months to reach full efficiency.
*   **3-Year Total Cost:** **$462,000 – $588,000** (excluding hiring costs).

### External contracting Agency (Retainer & Ad-hoc Support)
*   **Rate Basis:** Hourly rate of ~$120/hour for senior Next.js & Cloud maintenance.
*   **Monthly Maintenance Retainer (20 Hours):** $2,400/month ($28,800/year) to perform security updates, patch Next.js dependencies, check backups, and execute minor UI requests.
*   **Ad-Hoc Enhancements (100 Hours/Year):** $12,000/year for larger development requests (e.g., adding a new clinic section, new database integrations).
*   **3-Year Total Cost:** **$86,400 – $122,400** (depending on how many ad-hoc hours are used).
*   **Onboarding Time:** Instant startup; agencies use established workflows.

### Personnel Comparison Matrix (3-Year Forecast)

| Cost Category | In-House Employee (Mid-Senior) | Contracting Agency (Retainer + Ad-hoc) |
| :--- | :--- | :--- |
| **Hiring / Setup Cost** | $16,500 – $28,000 (Recruitment & IT) | $0.00 |
| **Annual Personnel Cost** | $154,000 – $196,000 | $28,800 – $40,800 |
| **3-Year Personnel Total** | **$478,500 – $616,000** (with hiring) | **$86,400 – $122,400** |
| **Resource Flexibility** | Low (Fixed salary, idle time costs) | High (Scale monthly hours up/down) |
| **Expertise Access** | Limited to one hire's skillset | Multiple specialists (UX, QA, SecOps, DevOps) |
| **Management Overhead** | High (Requires daily management) | Low (Self-managed project manager) |

> [!TIP]
> **The contracting agency model is highly recommended for DHC at this stage.** Unless DHC plans to launch multiple new digital products or integrations that require full-time attention, a full-time in-house developer is financially inefficient. A monthly agency retainer covers all maintenance tasks at a fraction of the cost, saving DHC over **$350,000** over three years.

---

## 4. 3-Year Maintenance & Operations Forecast (Consolidated)
Below are the consolidated 3-year cost forecasts for the DHC Website Redesign under different operational combinations.

### Model 1: "Azure Grant + Retainer Agency" (Recommended)
*   **Hosting:** Microsoft Azure (100% covered by Grant) -> **$0.00**
*   **Maintenance:** Agency Retainer ($2,400/mo) + 100 hrs/yr ad-hoc -> **$122,400.00**
*   **3-Year Total Out-of-Pocket Cost:** **$122,400.00**

### Model 2: "Azure Grant + In-House Developer"
*   **Hosting:** Microsoft Azure (100% covered by Grant) -> **$0.00**
*   **Personnel:** Full-Time developer salary + benefits (~$154,000/yr) -> **$462,000.00**
*   **Hiring Costs:** Recruiting + setup -> **$18,000.00**
*   **3-Year Total Out-of-Pocket Cost:** **$480,000.00**

### Model 3: "SiteGround Business Cloud + Retainer Agency"
*   **Hosting:** SiteGround Cloud Business plan ($200/mo) -> **$7,200.00**
*   **Migration/Dismantling Fee:** Redesigning Next.js to run without containers -> **$8,000.00** (est.)
*   **Maintenance:** Agency Retainer ($2,400/mo) + 100 hrs/yr ad-hoc -> **$122,400.00**
*   **3-Year Total Out-of-Pocket Cost:** **$137,600.00**

### Summary Recommendations for Delta Health Center
1.  **Secure and Activate the Azure Nonprofit Grant:** Confirm that the $2,000 annual credit is active. Keep the Next.js frontend deployed to Azure Container Apps and the WordPress backend on Azure App Service. This maintains the modern infrastructure created by Rod Holmes at **$0 hosting cost**.
2.  **Partner with a Contracting Agency for Maintenance:** Engage a web development agency on a 15–20 hour/month retainer. This ensures the site remains secure, updated, and fast without the financial burden of a full-time in-house salary.
3.  **Establish a Content Editor Role:** Train existing non-technical administrative staff to update text and upload photos directly in the WordPress dashboard. This avoids billing the agency for basic content entry, saving additional budget.
