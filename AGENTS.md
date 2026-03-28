# AGENTS.md

## Project
This project is a V1 demo system for:
“Fixed Template Document Intelligent Validation and Recognition Demo System”.

It is NOT a production workflow tool.
It is NOT a generic OCR platform.
It is NOT a spreadsheet writeback system in V1.

## Product Goal
Build a desktop web demo that proves:
1. The system can determine whether a fixed-template document is qualified.
2. The system can detect and validate whether an official seal exists.
3. The system can recognize the seal unit with an AI-assisted seal recognition module.
4. The system can detect whether a signature exists.
5. The system can recommend the likely signer from a predefined candidate list.
6. The user can confirm or reject the result.

## V1 Scope
Only implement:
- one fixed template
- task dashboard
- recognition result page
- admin configuration page
- seal validation flow
- signature validation flow
- basic OCR field display
- mock/demo data

Do NOT implement:
- spreadsheet writeback
- business system integration
- multi-template support
- signature sample matching
- handwriting similarity model
- complex workflow approval

## Business Rules
- Validation comes before recognition.
- First check seal area.
- If no seal -> reject file.
- If severe defective seal -> reject file.
- Only after valid seal passes, check signature area.
- If no signature -> reject file.
- Only documents with a qualified seal and a signature can continue.

## Priority
Highest priority: seal module.
Second priority: signature module.
Basic OCR fields are secondary.

## UI Requirements
- desktop-first enterprise SaaS style
- clean, professional, trustworthy
- emphasize status, validation result, and confirmation flow
- seal block should be visually the most prominent block
- use cards, tables, status badges, dropdowns, preview panels
- use mock data for demo

## Development Style
- keep implementation simple and demo-ready
- prefer maintainable structure over overengineering
- use clear component names
- create reusable UI blocks where sensible
- no unnecessary backend complexity in V1

## Output Expectation
Build a working clickable/demo-able web app for stakeholder presentation.