# DELFORD Public School — School-Supplied Assets & Information Needed

This checklist lists authentic school media and institutional confirmations needed from **DELFORD Public School, Pattukkottai** before final public launch, along with where each item appears on the website.

---

## 1. Brand & Visual Media

| Item | Current Status | Where It Appears | Notes |
| --- | --- | --- | --- |
| **Official High-Resolution / Vector Logo** | Temporary PNG copy at `/brand/delford-logo.png` | `Header`, `Footer`, `AdminPortalShell`, favicon, OpenGraph | Supply crisp transparent PNG (≥512px) or SVG emblem. |
| **Campus Reel Hero Video** | Existing reel at `/media/delford_campus_reel.mp4` | Homepage Hero Slide 1 (desktop/Wi-Fi only) | Supply final edited 1080p MP4 (≤8–10 MB recommended) with authentic campus footage. |
| **Real School Photographs (≥12 photos)** | Curated placeholder photography in `/src/assets/images/` | Homepage (Hero slides, About portrait, Promise desk, 6 Learning & Life cards, Admissions card), Campus page, Gallery (`/gallery`) | Replace with verified photography covering: campus entrance/verandah, Pre-KG–Class 12 classrooms, science labs, library, arts/music studio, outdoor sports/yoga, assembly/events. |

---

## 2. Institutional Information Requiring Office Confirmation

| Item | Current Placeholder / Handling | Where It Appears | Action Needed |
| --- | --- | --- | --- |
| **Confirmed Street Address & Pin Code** | Displays `Pattukkottai, Tamil Nadu, India` + `<OfficeConfirmNote />` | `ContactPage`, `Footer`, `index.html` JSON-LD | Provide full verified street address, landmark, and 6-digit PIN code. |
| **Office Working Hours & Campus Visit Timings** | `<OfficeConfirmNote />` shown in Contact details | `ContactPage`, `AdmissionsPage` | Confirm weekday & Saturday office hours. |
| **Primary School Class Range** | Set to `Classes 1–5` with `<OfficeConfirmNote />` | `AcademicsPage`, `HomePage` Stage modal, `EnquiryForm` | Confirm whether Primary covers Classes 1–5 (or Classes 2–5 with UKG/Class 1 grouping). |
| **Affiliation / Curriculum & Medium Details** | General conceptual & bilingual English/Tamil framing + `<OfficeConfirmNote />` | `AboutPage`, `AcademicsPage` | Confirm exact board affiliation number and medium details if desired for display. |
| **Higher Secondary (+2) Subject Groups** | Generic readiness overview + `<OfficeConfirmNote />` | `AcademicsPage` (`#higher-secondary`), `StageDetailModal` | Confirm offered Class 11–12 subject streams (e.g., Bio-Maths, Computer Science, Commerce). |
| **Admissions Age Cut-Offs & Required Documents** | Marked with `<OfficeConfirmNote />` | `AdmissionsPage` | Confirm official Pre-KG/LKG/UKG/Class 1 minimum age dates and document list. |
| **Fee Schedule & Transport Routes** | Excluded / directed to school office | `AdmissionsPage`, `CampusPage` | Confirm whether fees or bus route areas should remain office-only or be published. |

---

## 3. Dynamic CMS Feeds & Privacy-Approved Content

These sections intentionally show designed empty states until real records are published via Firebase CMS (`/admin`):

| Collection | Privacy / Verification Rule | Where It Appears |
| --- | --- | --- |
| **School Leadership & Faculty Profiles** | Real names, designations, and portraits published only with consent | `/people` (`OurPeoplePage`) |
| **School Events (`events`)** | Real dates, times, venues, descriptions, and event photos | `/`, `/events`, `/events/:slug` |
| **Student Achievements (`achievements`)** | Student names displayed only when `studentNameApproved === true` | `/`, `/achievements`, `/achievements/:slug` |
| **Gallery Albums (`galleryAlbums`)** | Approved event photography albums | `/`, `/gallery`, `/gallery/:slug` |
| **News & Circulars (`news`)** | Official notices & academic announcements | `/events`, `/news` |
| **Institutional Results (`results`)** | Approved aggregate summaries only | `/results` |
| **Careers Openings (`careers`)** | Real open vacancies (otherwise direct resume submission instructions shown) | `/careers` |
