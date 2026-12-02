# Zari & Scissors — AI Front-Desk Receptionist & Lead Capture MVP

https://rashisijariya.github.io/Zari-Scissors/

A full-stack AI Receptionist and Front-Desk Operations MVP built for **Zari & Scissors — Hair, Skin & Bridal Studio** (Limbodhi, Indore | Front Desk & WhatsApp: `+91 93404 08903`).

---

## Problem Statement
Local salons frequently miss phone calls during peak service hours and spend repetitive front-desk effort answering the same inquiries about salon timings, GST-inclusive ₹ pricing, bridal trials, and stylist availability.

## Solution Overview
**Ananya**, the virtual front-desk concierge, handles incoming customer queries across **Web Chat** and **Simulated Phone Call (IVR)** modes:
1. **Answers Verified FAQs**: Matches customer intent against a curated salon knowledge base using stopword-filtered token scoring.
2. **Enforces Strict Policy Guardrails**: Blocks unsafe at-home chemical/developer mixing ratios, medical scalp diagnoses, and blind color-correction quotes.
3. **Escalates Urgent Cases**: Detects time-sensitive bridal or color-correction emergencies and immediately surfaces priority callback routing to `+91 93404 08903`.
4. **Captures Consent-Verified Leads**: Collects caller name, mobile/WhatsApp number, requested service, and preferred time slot with explicit consent, generating a ready-to-send WhatsApp summary for the studio owner.
5. **Logs Knowledge Gaps**: Records unanswered out-of-scope queries in an Owner Dashboard so the studio can continuously expand approved answers.

---

## System Architecture

```text
Customer (Web Chat / Simulated Call)
        │
        ▼
┌───────────────────────────────────────────┐
│        Intent & Guardrail Router          │
│  1. Urgent Escalation Check               │
│  2. "Must Not Answer" Policy Guardrails   │
│  3. Stopword-Filtered FAQ Scoring         │
│  4. Unanswered Gap Logger                 │
└───────┬───────────────────────────┬───────┘
        │                           │
        ▼                           ▼
Verified FAQ Reply        Consent Lead Capture Form
                                    │
                                    ▼
                     Spring Boot REST API (/api/v1)
                                    │
                                    ▼
                     PostgreSQL Database + Owner WhatsApp Summary
