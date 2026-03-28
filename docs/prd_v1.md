# PRD V1
## Fixed Template Document Intelligent Validation and Recognition Demo System

---

## 1. Document Info

- **Document Name**: PRD V1
- **Project Name**: Fixed Template Document Intelligent Validation and Recognition Demo System
- **Version**: V1
- **Type**: Demo System PRD
- **Purpose**: Define the scope, business rules, functional requirements, and page requirements for the V1 demo system.

---

## 2. Product Overview

### 2.1 Product Positioning
This product is a **fixed-template document validation and recognition demo system** for internal enterprise use.

It is:

- **not** a generic OCR tool
- **not** a generic document understanding platform
- **not** a spreadsheet writeback system in V1
- **not** a production workflow approval system

It is designed to demonstrate that the system can:

1. determine whether a fixed-template document is qualified
2. validate whether a required official seal exists and is acceptable
3. recognize the seal unit with AI-assisted seal recognition
4. validate whether a required signature exists
5. recommend the likely signer from a predefined candidate list
6. let the uploader confirm or reject the result

### 2.2 V1 Goal
V1 focuses on proving three core capabilities:

1. **document qualification validation**
2. **seal recognition and unit validation**
3. **signature detection and signer candidate recommendation**

### 2.3 V1 Non-Goal
V1 does **not** include:

- spreadsheet writeback
- business system integration
- multi-template support
- signature sample matching
- handwriting similarity model
- complex approval workflow
- full production deployment scope

---

## 3. Users and Roles

### 3.1 Business User
The business user is the main front-end user in V1.

Responsibilities:

- upload document
- view validation and recognition results
- confirm or correct recognition results
- reject unqualified documents

### 3.2 Admin
The admin maintains configuration and rules.

Responsibilities:

- configure fixed template
- configure seal region
- configure signature region
- configure basic field regions
- maintain seal whitelist
- maintain unit label text
- maintain signer candidate lists
- configure rule settings

### 3.3 Role Principle
V1 does **not** create a separate reviewer role.

**Uploader = confirmer**

---

## 4. Scope

### 4.1 In Scope
V1 includes only:

- one fixed template
- fixed seal region
- fixed signature region
- fixed basic field regions
- document qualification validation
- seal recognition and unit verification
- signature detection and signer recommendation
- basic OCR field display
- result confirmation
- file rejection
- admin configuration

### 4.2 Out of Scope
V1 excludes:

- multi-template recognition
- spreadsheet writeback
- business system integration
- signature sample library
- handwriting similarity recognition
- multi-seal complex handling
- complex table extraction
- fully automatic no-confirmation workflow
- independent reviewer flow

---

## 5. Core Business Principles

### 5.1 Validate First, Recognize Later
The system must validate the document before continuing recognition.

### 5.2 Entry Conditions
A document can continue only if both conditions are satisfied:

1. the configured seal region contains a **qualified seal**
2. the configured signature region contains a **signature**

### 5.3 Processing Order
The processing order must be:

1. check seal region
2. check signature region
3. continue to recognition and confirmation only if both pass

### 5.4 Priority
The highest-priority module in V1 is the **seal module**.

Priority order:

1. document qualification validation
2. seal validation and unit recognition
3. signature detection and signer recommendation
4. basic OCR field display

---

## 6. Main Flow

### 6.1 Standard Flow
1. User uploads a fixed-template document.
2. System locates configured regions:
   - seal region
   - signature region
   - basic field regions
3. System performs qualification validation.
4. If the file is unqualified, system marks it as rejected.
5. If the file passes, system continues with:
   - seal unit recognition
   - signer candidate recommendation
   - basic OCR field extraction
6. User reviews and confirms the result.
7. System saves the confirmed result for demo purposes.

### 6.2 Gate Logic
The system must follow this gate logic:

- if **no seal**, reject
- if **severe defective seal**, reject
- only if the seal passes, continue to signature check
- if **no signature**, reject
- only documents with a valid seal and a signature continue

---

## 7. Functional Requirements

---

## 7.1 Template Engine

### 7.1.1 Goal
Support fixed-template region positioning.

### 7.1.2 Requirements
The system shall support configured regions for:

- seal region
- signature region
- basic field regions

### 7.1.3 Constraints
V1 does not perform generic layout analysis.  
All key regions are pre-configured by admin.

---

## 7.2 Qualification Gate Engine

### 7.2.1 Goal
Determine whether a document meets the minimum entry conditions.

### 7.2.2 Entry Conditions
A document must satisfy both:

- qualified seal exists in the configured seal region
- signature exists in the configured signature region

### 7.2.3 Unqualified Conditions
A document is unqualified if any of the following is true:

- no seal
- severe defective seal
- no signature
- other obvious template rule violations

### 7.2.4 Output States
The engine shall output one of:

- **Qualified**
- **Unqualified**
- **Pending Confirmation**

---

## 7.3 Seal Module

### 7.3.1 Positioning
The seal module is the most important module in V1.

It must complete:

- seal existence detection
- seal completeness evaluation
- seal unit recognition
- whitelist matching
- final seal conclusion output

### 7.3.2 Processing Flow
1. Crop the configured seal region.
2. Determine whether a seal exists.
3. Determine whether the seal is complete enough.
4. Use a neural network model to recognize seal unit text.
5. Generate candidate units and confidence.
6. Match against the whitelist.
7. Output final seal conclusion.

### 7.3.3 Seal Status Definitions

#### A. No Seal
No valid seal trace exists in the seal region.

**Result**: Reject directly.

#### B. Severe Defective Seal
Seal trace exists, but any of the following is true:

- seal body is heavily missing
- heavily blurred
- heavily occluded
- unit cannot be determined
- cannot match to a unique whitelist unit
- seal position obviously violates template expectation

**Result**: Reject directly.

#### C. Mild Defective Seal
Seal exists and:

- has slight missing edge / slight blur / slight overlap
- still can be recognized as a unique whitelist unit
- still has manual confirmation value

**Result**: Pending Confirmation.

#### D. Qualified Seal
Seal exists and:

- seal body is basically complete
- unit is clearly recognized
- unique whitelist match succeeds
- position matches template expectation

**Result**: Pass automatically.

### 7.3.4 Defect Grading Principle

- **Mild defective seal**: flaws exist, but unit identification is still possible
- **Severe defective seal**: flaws exist, and unit identification is no longer reliable

### 7.3.5 Neural Network Model Requirement
The seal module must include a neural network model as an **auxiliary AI engine**.

The model is used to:

- recognize seal unit text
- output candidate units
- output recognition confidence
- improve recognition in mild defective seal scenarios

### 7.3.6 Model Positioning
The neural network model must **not** act as the final judge by itself.

Final decision must combine:

- seal existence
- seal completeness
- unit recognition result
- whitelist matching
- business rules

### 7.3.7 Admin Configuration
Admin must be able to configure:

- valid unit whitelist
- unit label text
- optional standard seal sample images
- seal region
- whether mild defective seals can be manually confirmed

### 7.3.8 User Interaction
Business user must be able to:

- view cropped seal image
- view model raw recognition result
- view recommended unit
- view candidate unit dropdown
- select the final confirmed unit
- reject file if no seal or severe defective seal

---

## 7.4 Signature Module

### 7.4.1 Positioning
The signature module must complete:

- signature existence detection
- signature OCR recognition
- signer candidate recommendation
- user confirmation of signer

### 7.4.2 V1 Principle
V1 signature logic is:

**fixed region + OCR + nearby field semantics + candidate list + user confirmation**

### 7.4.3 Not Included in V1
The following are explicitly excluded:

- signature sample matching
- handwriting similarity model
- pure image-based signature identity verification

### 7.4.4 Processing Flow
1. Crop the configured signature region.
2. Determine whether a signature exists.
3. Run OCR on the signature region.
4. Use region role/field semantics to narrow the signer scope.
5. Generate recommended signer and candidate list.
6. Let the user confirm the signer.

### 7.4.5 Admin Configuration
Admin must be able to configure:

- signature region
- corresponding role/field name
- candidate signer list for each role

### 7.4.6 User Interaction
Business user must be able to:

- view cropped signature image
- view OCR raw result
- view recommended signer
- select signer from candidate list
- reject file if no signature

---

## 7.5 Basic OCR Fields Module

### 7.5.1 Goal
Display a few OCR fields for demo purposes.

### 7.5.2 Principle
Use:

**OCR extraction + fixed region / rule-based field split**

### 7.5.3 Scope Constraint
Basic fields are secondary in V1 and are displayed only as supporting information.

---

## 7.6 Result Confirmation and Rejection Module

### 7.6.1 Goal
Let the business user confirm or reject the final result.

### 7.6.2 User Actions
The business user shall be able to:

- view original document
- view validation result
- view seal recognition result
- view signature recognition result
- adjust candidate selections
- save current confirmation
- confirm result
- reject file

### 7.6.3 Reject Scenarios
The system shall support direct rejection for:

- no seal
- severe defective seal
- no signature
- other obvious template violations

### 7.6.4 Record Keeping
The system shall save:

- reject state
- reject reason
- reject time
- user confirmation result

---

## 7.7 Admin Configuration Module

### 7.7.1 Goal
Provide configuration capability for the fixed-template demo system.

### 7.7.2 Admin Configuration Scope

#### Template Rules
- template name
- seal region
- signature region
- basic field regions

#### Seal Rules
- valid unit whitelist
- unit label text
- optional standard seal sample images
- whether mild defective seals can be manually confirmed

#### Signature Rules
- field/role for each signature region
- candidate signer list for each field/role

#### Rule Settings
- reject directly if no seal
- reject directly if severe defective seal
- reject directly if no signature

---

## 8. Page Requirements

---

## 8.1 Task Dashboard

### 8.1.1 Goal
Allow users to upload files and view task states.

### 8.1.2 Required Content
The page shall include:

- page title
- upload button
- search input
- status filters
- task list / table

### 8.1.3 Task List Fields
The task list shall display at least:

- file name
- upload time
- current status
- seal conclusion
- signature conclusion
- action button: view details

### 8.1.4 Status Filters
The page shall support filtering by:

- All
- Uploaded
- Validating
- Unqualified
- Pending Confirmation
- Confirmed

---

## 8.2 Recognition Result Page

### 8.2.1 Goal
Serve as the core demo page for validation and recognition results.

### 8.2.2 Layout
The page shall use a two-column layout:

- **Left**: document preview with highlighted regions
- **Right**: result confirmation panel

### 8.2.3 Left Panel
The left side shall include:

- original document preview
- highlighted seal region
- highlighted signature region
- highlighted basic field region

### 8.2.4 Right Panel Blocks
The right panel shall contain, in order:

#### A. File Validation Summary
Must show:

- seal presence
- seal conclusion
- signature presence
- final file conclusion

#### B. Seal Recognition Block
Must show:

- cropped seal image
- seal status
- model raw recognition result
- whitelist match result
- recommended unit
- candidate unit dropdown
- final confirmed unit

#### C. Signature Recognition Block
Must show:

- cropped signature image
- signature detected or not
- OCR raw result
- recommended signer
- candidate signer dropdown
- final confirmed signer

#### D. Basic OCR Fields Block
Must show a few basic fields, such as:

- date
- document number
- a few simple OCR fields

#### E. Action Area
Must include these buttons:

- Save Current Confirmation
- Confirm Result
- Reject File

---

## 8.3 Admin Configuration Page

### 8.3.1 Goal
Allow admin to maintain template rules and recognition rules.

### 8.3.2 Required Sections
The page shall include:

#### A. Template Region Configuration
- template name
- seal region
- signature region
- basic field regions

#### B. Seal Rule Configuration
- valid unit whitelist
- unit label text
- optional standard seal sample images
- mild defective seal manual confirmation rule

#### C. Signature Rule Configuration
- signature region role/field
- candidate signer lists

#### D. Rule Configuration
- reject if no seal
- reject if severe defective seal
- reject if no signature

---

## 9. Status Definitions

The system shall support the following task states:

- **Uploaded**
- **Validating**
- **Unqualified**
- **Pending Confirmation**
- **Confirmed**

### 9.1 State Meanings

- **Uploaded**: file has entered the system
- **Validating**: system is performing validation and recognition
- **Unqualified**: file was rejected because it failed entry conditions
- **Pending Confirmation**: system produced a result that requires user confirmation
- **Confirmed**: user has confirmed the final result

---

## 10. Non-Functional Requirements

### 10.1 Configurability
The system must support configuration of template regions, unit whitelist, signer candidates, and rules.

### 10.2 Explainability
The system should clearly show:

- cropped region images
- OCR/model raw results
- recommended candidates
- final conclusions

### 10.3 Maintainability
Admin must be able to maintain rules without code changes.

### 10.4 Demo Quality
The UI and flow must be suitable for stakeholder presentation and project approval demo.

---

## 11. Product Highlights

### 11.1 Vertical Scenario Focus
This is a fixed-template internal document validation system, not a generic OCR product.

### 11.2 Validation-First Flow
The system validates qualification before continuing recognition.

### 11.3 AI-Assisted Seal Recognition
The seal module uses a neural network model as an auxiliary AI engine for unit recognition.

### 11.4 Human-in-the-Loop Confirmation
The system recommends and assists; the user confirms.

---

## 12. Explicitly Excluded in V1

The following are explicitly excluded from V1:

- spreadsheet writeback
- business system integration
- multi-template support
- complex approval workflow
- separate reviewer role
- signature sample library
- handwriting similarity model
- complex table extraction
- multi-seal combined reasoning
- fully automatic no-confirmation processing

---

## 13. Demo Priority Scenarios

The V1 demo should emphasize these scenarios:

1. no seal -> automatic rejection
2. severe defective seal -> automatic rejection
3. mild defective seal -> pending confirmation
4. qualified seal -> successful whitelist unit recognition
5. signature detected -> signer candidate recommendation

---

## 14. Version Conclusion

V1 is a **Fixed Template Document Intelligent Validation and Recognition Demo System**.

It is considered successful if it proves:

1. document qualification validation works
2. seal unit recognition works
3. signer candidate recommendation works