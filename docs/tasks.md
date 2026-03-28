# tasks.md

## Phase 1 - Project Setup
- Initialize a desktop web app with Next.js + TypeScript + Tailwind CSS
- Create a clean enterprise layout
- Add top-level navigation
- Add mock data layer

## Phase 2 - Task Dashboard
Build the dashboard page with:
- title
- upload button
- search box
- status filters
- task table

Task table columns:
- file name
- upload time
- current status
- seal conclusion
- signature conclusion
- action button

Use realistic mock records with mixed states:
- Uploaded
- Validating
- Unqualified
- Pending Confirmation
- Confirmed

## Phase 3 - Recognition Result Page
Build the core detail page with two-column layout:

Left:
- document preview panel
- highlighted regions for seal, signature, basic fields

Right:
A. File validation summary card
B. Seal recognition block
C. Signature recognition block
D. Basic OCR fields block
E. Action button area

Required buttons:
- Save Current Confirmation
- Confirm Result
- Reject File

## Phase 4 - Admin Configuration Page
Build an admin page with:
- template region configuration
- seal whitelist configuration
- signature candidate configuration
- rule configuration

## Phase 5 - Interaction Logic
Add front-end only state transitions:
- unqualified files show reject emphasis
- pending confirmation state
- confirmed state
- unit dropdown selection
- signer dropdown selection

## Phase 6 - Demo Polish
- improve spacing and visual hierarchy
- make seal block visually dominant
- improve status badges
- ensure desktop presentation quality