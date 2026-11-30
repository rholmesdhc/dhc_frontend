# DHC Website – Deployment & Rollout Plan

> **Source:** Email from Roderick R. Holmes (Director of Artificial Intelligence) to Arielle Smith and Neuaviska Stidhum, cc Davis Hayes
> **Subject:** Re: Website Hosting Update & Patient Sliding Fee Scale Request
> **Date:** Monday, July 13, 2026

---

## 1. Estimated Timeline & Go-Live Schedule

Target: **live launch in two weeks**.

| Phase | Scope |
|---|---|
| **Week 1** | Swap placeholder assets with optimized files (photos, icons, headshots). Complete the homepage layout so it is fully responsive on mobile, tablet, and desktop. |
| **Week 2** | Test form email submissions and blog posting. Configure SEO metadata. Run accessibility (ADA) audits. Complete the production deployment. |

---

## 2. Status of Discussed Changes & Quality Assurance

- **Completed:** Foundational architecture, including the React structure and primary layouts (Header, Footer, Hero, Services Grid, Latest News, etc.).
- **In progress:** Componentizing the remaining homepage sections ("Why Choose Us", Patient Action Cards).
- **QA:** Validation test results are shared in the Microsoft Teams **"DHC Website Redesign"** group chat for review.
- **Pending from DHC:** The updated **Patient Sliding Fee Scale** and **Medical Records Release Form**. Once received, they will be added to the Patient FAQs, Payments, and Registration subpages.

---

## 3. Website Hosting: Microsoft Azure Cloud Containers

The new website will **not** use SiteGround. It will be hosted on **Microsoft Azure Cloud** as a containerized (Docker) deployment.

### Headless Architecture

| Layer | Technology | Role |
|---|---|---|
| **Frontend container** | Next.js | Runs the public-facing website; loads pages almost instantly. |
| **Backend container** | WordPress | Content repository only. Staff log in and manage content as usual, separately from the frontend. |

### Key Benefits

- **Microsoft credit grant:** A $2,000 Azure credit grant offsets initial cloud hosting costs.
- **Speed:** The frontend is separate from the database, so pages load in milliseconds.
- **Hardened security:** The WordPress admin portal and database stay isolated behind the scenes, reducing risk and protecting patient data.
- **Scalability & reliability:** Azure provides high availability and handles traffic spikes without slowing down.

---

## 4. Domain Repointing (SiteGround → Azure)

At the **end of Week 2**, the official domain will be repointed from SiteGround to the new Azure hosting platform.

Steps to avoid downtime:

1. **Pre-verification:** Verify and configure the domain in Azure ahead of time using temporary TXT verification records.
2. **DNS update:** Update the A/CNAME records at the domain registrar to point to the new Azure address.
3. **SSL security:** Azure automatically provisions an HTTPS (SSL) certificate for the domain once the switch is complete.

---

## Contact

**Roderick R. Holmes**, Director of Artificial Intelligence
Delta Health Center, Inc. · 702 Martin Luther King Road, P.O. Box 900, Mound Bayou, MS 38762
Office: (662) 741-8879 · Cell: (662) 721-8879 · Email: rholmes@deltahealthcenter.org
[www.deltahealthcenter.org](http://www.deltahealthcenter.org/) · [Book time to meet](https://outlook.office.com/bookwithme/user/51312444938949dcae9fceadaff97fbd@DeltaHealthCenter.org?anonymous&ep=signature&ismsaljsauthenabled)
