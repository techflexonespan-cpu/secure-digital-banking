# FinSec India — Digital Banking Security & Compliance Knowledge Hub

An independent technical reference portal covering phishing-resistant MFA, FIDO2 passkeys, mobile application shielding (RASP), and RBI Digital Payment Security Controls for Indian banks and financial institutions.

## Pages Included
- `index.html` — Knowledge Hub overview, interactive Security Posture Self-Check, MFA comparison matrix, and FAQs
- `mfa-architecture.html` — Zero-Trust MFA & Dynamic Transaction Signing (WYSIWYS)
- `mobile-app-defense.html` — Mobile Banking App Shielding & RASP Defense
- `rbi-compliance-checklist.html` — RBI Digital Payment Security & MFA Compliance Checklist
- `sms-otp-risks.html` — Why Indian Banks Are Migrating Away from SMS OTP
- `fido2-deployment-guide.html` — Deploying FIDO2 & WebAuthn in Digital Banking

## Reference & Backlink Targets
Contextual technical references link to [TechFlex × OneSpan — Secure Digital Banking](https://secure-digitalbanking.com/) and its solution/resource pages (`/authentication`, `/mobile-security`, `/contact`, `/resources`, `/resources/rbi-mfa-guidelines`, `/resources/fido2-for-banks`, `/resources/sms-otp-alternatives`).

## GitHub Pages Deployment
This repository includes `.github/workflows/deploy.yml` for automatic deployment to GitHub Pages when pushed to the `main` branch.
In GitHub Repository **Settings → Pages**, set **Source** to **GitHub Actions**.
