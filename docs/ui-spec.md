# ui-spec.md

## Global Style
- desktop-first
- enterprise SaaS
- medium fidelity
- trustworthy visual language
- restrained palette:
  - blue for primary
  - green for pass
  - amber for pending
  - red for reject

## Screen 1: Task Dashboard
Sections:
1. Top bar
   - page title
   - upload button
2. Filter row
   - search input
   - status filters
3. Task table
   - file name
   - upload time
   - status
   - seal conclusion
   - signature conclusion
   - view detail button

## Screen 2: Recognition Result Page
Layout:
- left document preview
- right result panel

Right panel order:
1. File Validation Summary
2. Seal Recognition
3. Signature Recognition
4. Basic OCR Fields
5. Actions

### File Validation Summary
Fields:
- seal presence
- seal conclusion
- signature presence
- final file conclusion

### Seal Recognition Block
Fields:
- cropped seal image
- seal status
- AI raw recognition result
- whitelist match result
- recommended unit
- candidate dropdown
- final confirmed unit

### Signature Recognition Block
Fields:
- cropped signature image
- signature detected or not
- OCR raw result
- recommended signer
- candidate dropdown
- final confirmed signer

### Basic OCR Fields
Only show a few fields:
- date
- document number
- simple text fields

### Actions
Buttons:
- Save Current Confirmation
- Confirm Result
- Reject File

## Screen 3: Admin Configuration Page
Sections:
1. Template Region Configuration
2. Seal Rule Configuration
3. Signature Rule Configuration
4. Rule Configuration