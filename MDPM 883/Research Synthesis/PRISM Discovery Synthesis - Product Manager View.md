# PRISM Discovery Synthesis: A Product Manager's View

**MDPM 883 · Designing the Digital Product**
**Source:** the shared ChatGPT working session "Asset Management Analysis Report" (21 generated reports from uploaded meeting transcripts), read in full on December 9, 2026
**Companion to:** *PRISM Furniture Request – Requirements Documents* (Milestone 2)

---

## 1. Bottom line

1. **Eight research sessions describe one problem.** The work gets done, but the record of it doesn't travel with the work. People, not systems, carry information between WORTS, Snap Tracker, OneGX, email, Teams and Word documents. The reports call this "human middleware".
2. **Start with the Furniture Request journey.** It comes up in five of the eight sessions and has the most pain. It has a clear primary user (the CMAC) and a boundary we have already drawn in Milestone 2.
3. **Release 1 should make a request easy to follow. It should not replace any system.** That means guided intake, one request record with a stage timeline, an owner and a next step, request-linked messages, and separate milestones for *installed*, *accepted* and *closed*. WORTS, Snap Tracker, OneGX and PRISM Core keep authority over their own data.
4. **Some things are off the table for now:** replacing WORTS PM, one shared workflow for property management and furniture, live two-way WORTS and Snap Tracker sync, and AI features. The evidence doesn't support them yet. Connecting systems or adding AI before the source data is fixed would spread bad data faster.
5. **The biggest risks aren't in the interface.** They are:
   - no one owns the data and rules after the project ends;
   - nobody has settled which way information should flow between WORTS and Snap Tracker;
   - staff don't fully trust the inventory and floor-plan data.
6. **The evidence is thinner than the report volume suggests.** The corpus is eight sessions, mostly with Infrastructure staff. Only one CMAC was heard, and through a summary rather than a transcript. Nothing has a measured baseline. Every priority score, savings figure and calculator output in the reports is illustrative.

---

## 2. What this synthesis covers

The ChatGPT session produced a new Word report for every upload. Several uploads were re-exports of a meeting already analyzed. ChatGPT correctly refused to count those as new interviews, but it still produced a longer version each time. The asset-management analysis alone went through five versions, ending at 76 pages and 126 tables from a single 231-line transcript. In total there are 21 reports and roughly 770 pages, and the latest version of each comes to about 310 pages.

With the duplicates removed, the research consists of eight sessions:

| # | Date (2026) | Session | Who was heard | What it adds |
|---|---|---|---|---|
| 1 | Mar 11 | Foundational PM and Furniture (CFR) overview | WORTS property management and furniture teams | WORTS dates from 2003. PM and CFR share a platform but not a business model |
| 2 | Mar 25 | Demo 1: WORTS Property Management | One experienced facilities representative | PM works and is relied on ("a workhorse"). Portfolio access, funding rules and spending thresholds are deliberate controls |
| 3 | Mar 26 | Demo 2: WORTS Furniture | Furniture request coordinator, furniture coordinator, furniture manager | Furniture work is coordination across many parties, not a work-order form. *Transcript covers about 90 of 111 minutes* |
| 4 | Apr 2 | Demo 3: Snap Tracker inventory | Furniture coordinators and warehouse staff | Recycled-furniture reservations and pick tickets, all bridged to WORTS by hand |
| 5 | Apr 9 | Demo 4: WORTS alignment | Furniture coordinators, WORTS stakeholders, PRISM team | Three quick wins, plus the data-ownership and process-accountability problem |
| 6 | Apr 16 | Demo 3.1: Warehouse receiving | Warehouse practitioner | Inventory errors start at receiving. *Warehouse lead not heard directly* |
| 7 | Jul 15 | Asset management: VFA and CMMS/FMS | Asset-management subject-matter expert | Condition planning and maintenance history aren't connected. *Presenter had no current FMS access* |
| 8 | Aug 24 | CMAC interview (Kai So, Milestone 1) | One client-side requester | No direction, no transparency, no guidance. *Analyzed from a six-page summary, not a transcript* |

---

## 3. The problem, restated

A furniture request touches at least six systems and as many teams: request intake, spatial planning, recycled inventory, procurement, financial approval, movers and installers, and sign-off. Each system holds one slice of the request. The furniture coordinator is the integration layer. They copy contact details from email into warehouse tickets, type WORTS references into Snap Tracker, rebuild furniture options in Word for the client, and re-enter purchasing data in OneGX.

The requester sees the start and the end of the request but not the middle. In the CMAC interview, the requester said they routinely delete working correspondence on the assumption that WORTS holds the record. WORTS doesn't hold the middle of the story.

> **Problem statement (product view).** CMACs and furniture coordinators can't see one current, shared record of a furniture request. The information that moves a request forward lives in email, Teams, Word, Snap Tracker and OneGX instead of with the request. As a result:
> - coordinators spend their time copying and chasing;
> - requesters can't tell progress from silence;
> - the organization can't later reconstruct what was decided or why.

This matches the Milestone 2 problem statement. The research adds two points: the cost falls heavily on coordinators as well as requesters, and the gap is also a records and accountability issue, not only a convenience issue.

---

## 4. Six cross-cutting insights

### 4.1 People are the integration layer
**What we heard.** Coordinators bridge WORTS and Snap Tracker through work-order numbers typed into comments, exported reports, email and shared documents. They re-type delivery contacts, rebuild client-facing furniture offers in Word, and re-enter purchasing data. Coordinator assignment happens outside the system (Mar 26, Apr 2, Apr 9).
**So what.** The first gains come from removing re-typing and making the links between records structured. New transactions aren't needed for that.

### 4.2 Requesters can't tell activity from progress
**What we heard.** The furniture team may be doing exactly the right work, but the CMAC can't see it. The CMAC's three themes were *no clear direction, no transparency, no guidance*. Notification status in WORTS can be misleading (Mar 26, Aug 24).
**So what.** The request timeline, showing owner, stage and next step, is the core of the product, not a feature. It maps to FR-13, FR-14 and NFR-07.

### 4.3 One status field hides many different events
**What we heard.** The research kept separating things a single status field merges:
- a shopping cart, a reservation, a commitment, a pick ticket, a stock issue, installation, client acceptance and closure (Apr 2);
- request approval and expenditure authorization;
- reported completion and client acceptance;
- rejection and service failure;
- cancellation and successful closure (Mar 25).

**So what.** Model these as distinct events, each with its own owner. Some consequences:
- Generating a client offer must never reserve stock.
- A cancelled request must never count as completed in reporting.
- "Installed" and "accepted" are different milestones.

### 4.4 Connecting bad data spreads it faster
**What we heard.**
- Receiving is posted as a stock adjustment, so duplicate receipts and wrong product IDs go unnoticed until a shortage (Apr 16).
- Floor plans go out of date after renovations, so coordinators measure on site. That practice has reduced misfit installations (Mar 26).
- VFA and FMS identify assets differently (Jul 15).

**So what.** Don't promise CMACs live inventory or stored floor plans until those sources are trustworthy. Keep the physical verification steps. Treat "connect the data" and "make the data accurate" as two separate pieces of work.

### 4.5 Not every silo is a bug
**What we heard.**
- PM portfolio access restrictions and spending thresholds are deliberate controls.
- PM and furniture share a platform but differ in funding, turnaround (about five days for simple PM jobs versus weeks for furniture), stakeholders and what "done" means.
- One change to a shared FAMIS record can affect several business groups and is hard to reverse.
- An earlier attempt to retire WORTS met management resistance (Mar 11, Mar 25, Jul 15).

**So what.** Use one front door and keep the business logic separate. Let users see across systems without letting them change records across systems: being able to see a record isn't the same as being allowed to change it.

### 4.6 Ownership is the missing product
**What we heard.** The Apr 9 session reached the most important conclusion in the corpus: a technically integrated system can still be institutionally fragmented. Access control answers "who may act?". Workflow control answers "what must happen first?". PRISM needs both. A pilot can succeed and still not last if no one owns the rules, the data and the exceptions once the project team leaves.
**So what.** Name a business owner for each shared data field and business rule before building any integration. Make "who maintains this after launch?" an exit criterion for every release.

---

## 5. Who we're building for

| Segment (Milestone 2 persona) | Job to be done | Top pain | What they need first |
|---|---|---|---|
| Occasional or regional CMAC (Elena) | Get a request in correctly without relearning the process | Doesn't know the right portal, the terms or the required attachments. Unsure whether the request went through | In-context guidance, a form that adapts to the request type, clear confirmation |
| Regular or high-volume CMAC (Kevin, Priya) | Know which requests need me this week | Status lives in people's heads and inboxes, so they have to chase | A portfolio view with owner and next step, and notifications only when they need to act |
| Furniture coordinator (Daniel) | Act on a request the day it arrives and hand it on intact | Incomplete requests, re-keying, offline assignment, rebuilding offers in Word | Complete intake, a question thread with the requester on the request, structured references, an offer generator |
| Warehouse staff | Pick and issue the right items and keep stock accurate | Issuing ticket lines one at a time, regenerating tickets, receipt errors | Batch issue with partial fulfilment, versioned tickets, receipt checks *(Snap Tracker roadmap)* |
| Furniture manager | See workload, turnaround and the value of reuse | Reports are manual, and recycling savings and emissions are calculated by hand | Reporting built on recorded events, once those events exist |
| PM client representatives and facility managers | Submit and authorize maintenance within portfolio rules | A training manual that's hard to use. Slow performance with no known cause | Better guidance and a PRISM entry point, without disturbing what works |
| Asset and condition specialists | Make capital decisions informed by maintenance history | VFA and FMS don't exchange data, and their IDs differ | A read-only evidence workspace *(separate track)* |

---

## 6. Posture by domain

| Domain | Posture | Why |
|---|---|---|
| **WORTS Furniture (CFR) and the CMAC experience** | **Build first** | The most pain, the clearest user and a bounded scope. It's our milestone scope |
| Snap Tracker inventory | **Connect lightly** | Link each request to its reservation by ID and generate reviewed client offers. Reservations, commitments and stock issues stay in Snap Tracker |
| Snap Tracker receiving | **Fix the foundation first (owned by the warehouse)** | Any promise to show CMACs inventory availability depends on it |
| WORTS Property Management | **Keep it, and improve the edges** | It works. Add guidance and a PRISM entry point; there's no case for replacing it |
| VFA and CMMS/FMS asset management | **Discover before building** | Current FMS capability is unknown. Consult the system owners, then consider a read-only pilot |

---

## 7. Product strategy

**Vision.** A CMAC can start, follow and close a furniture request in one place. Anyone who picks the request up later can see what was asked for, what was decided and what was delivered.

**Strategy in one line.** One front door for users; every system keeps authority over its own data.

**Principles**, condensed from the four or five principle lists that recur across the reports:
1. **Connect systems before consolidating them.** Establish reliable information exchange before deciding whether any application should go.
2. **Each system of record keeps its authority.** PRISM holds the request. Snap Tracker holds inventory, OneGX holds purchasing, and PRISM Core holds buildings and people.
3. **Automate the copying, not the judgement.** Physical measurement, compatibility checks, client approval and closeout review stay human decisions. Automate the pre-checks around them.
4. **Record distinct events, not just status labels** (see 4.3).
5. **Accurate data before convenience, and before AI.**
6. **Measure public value,** not features shipped or systems retired.

**What we're deliberately not doing:**

| Not doing | Why |
|---|---|
| Replacing WORTS PM | No evidence of better value, PM is stable, and a previous retirement attempt was resisted |
| One workflow for property management and furniture | Funding, timelines and completion criteria differ. Participants warned against it |
| Live two-way WORTS and Snap Tracker sync | The direction of data flow is unresolved (see section 11), so sync would automate inconsistency |
| AI-assisted identification or triage | Data quality and governance come first. Every report ranked it P3 or lower |
| Work-order cloning | The CMAC explicitly ranked it low |
| Creating work orders automatically from VFA deficiencies | A deficiency can mean monitor, defer, repair or renew. These paths must stay separate |

---

## 8. Release 1: the minimum viable service

**Furniture Request Coordination Service.** This merges the two furniture-focused minimum-viable-service proposals in the reports ("Furniture Case Coordination and Assurance" and "Furniture Request Coordination and Information Exchange") with the CMAC's P1 needs.

| # | Capability | Primary users | Research basis | Milestone 2 trace |
|---|---|---|---|---|
| 1 | **Guided intake by request type.** Fields and mandatory attachments that adapt to the type, field hints, building lookup from PRISM Core, multi-file upload, draft save, a completeness check before submission, and confirmation | Elena, Kevin, Daniel | CMAC: no direction or guidance. Incomplete requests and repeated returns of drafts. The intake checklist lives outside WORTS | FR-01 to FR-09, FR-23; NFR-04 to NFR-09 |
| 2 | **One request record with a stage timeline, current owner and next step** | Priya, Kevin, Elena | CMAC: no transparency. Misleading notification status | FR-13 to FR-15; NFR-07 |
| 3 | **Request-linked messages and action notifications** | All | Work-order communication was a named quick win. Correspondence gets deleted. Scenario 7 | FR-16. *No notification requirement exists (see section 13)* |
| 4 | **Return for correction with a stated reason** | Daniel, Elena | Repeated draft-return cycles. PM research: rejections need reasons and next steps | FR-07, FR-16. *No "returned" state exists* |
| 5 | **Visible assignment and handoff** | Daniel, Priya | Coordinators are assigned offline | FR-13; Assigned Coordinator |
| 6 | **Reviewed client furniture offer** generated from Snap Tracker items. It never reserves stock | Daniel, Kevin | The client-facing offer was a named quick win. Offers are rebuilt by hand in Word | *Not yet in Milestone 2* |
| 7 | **Structured references** to the Snap Tracker reservation and the OneGX purchase order. Validated where possible, typed otherwise | Daniel | References are typed by hand and data is re-entered | FR-17; Purchase Order Reference |
| 8 | **Separate milestones for installed, accepted and closed,** plus issue reporting | Kevin, Daniel | Client confirmation is delayed. Completion isn't the same as acceptance | FR-13, FR-14; Closure Confirmation, Issue Report |
| 9 | **Retrieval of past requests,** including asset and warranty data | Hugh, Priya | Warranty lookups and historical retrieval | FR-18 to FR-21 |

**Not in release 1:**
- live inventory reservation or commitment;
- writing to OneGX;
- managing the floor-plan lifecycle;
- recycling-savings and emissions reporting, which needs recorded events and an agreed method;
- anything for property management or asset management;
- mobile fault video;
- AI.

**Pilot shape.** One coordinator group, serving a mix of central and regional CMACs, running alongside existing WORTS processing.

---

## 9. Roadmap and decision gates

**Now (about three months): close the gaps that would change the design**
- Confirm request-type rules, lead times and stage definitions with the furniture team, and retire the five-type list.
- Map who owns each shared field, and which way it flows, between WORTS, Snap Tracker and OneGX.
- Capture baselines for the metrics in section 10.
- Test intake and timeline prototypes with 6 to 8 CMACs, including occasional and regional requesters from outside Infrastructure.
- Name business owners for request data, stage definitions and notification rules.

> **Gate 1:** baselines captured, owners named, and occasional CMACs complete a standard request in the prototype without help.

**Next: run the release 1 pilot**
> **Gate 2:**
> - more requests are complete the first time;
> - fewer "where is my request?" contacts;
> - no authorization incidents;
> - coordinators report less re-keying;
> - an operating owner is funded.

**Later: connect systems where the evidence supports it**
- Validated lookup from request to reservation, with Snap Tracker progress events shown in the timeline.
- Reviewed purchase-data prefill from OneGX.
- Version-aware floor plans, once someone is accountable for keeping them current.
- Reporting from recorded events: turnaround by request type, workload, reuse value and emissions (once a method is agreed).
- Tracks owned by other teams: receiving accuracy and batch issue in Snap Tracker; guidance and a PRISM entry point for WORTS PM; a read-only evidence workspace for asset management.

> **Gate 3:** build an integration only where pilot data shows the manual step costs more than building and maintaining the integration.

---

## 10. How we'll know it's working

The three outcomes come from the Milestone 2 purpose statement: a request is **prepared correctly the first time**, **followed without chasing**, and **understood later by someone who wasn't involved**.

| Outcome | Metric | Baseline today |
|---|---|---|
| Right the first time | Share of requests accepted without being returned for correction; returns per request | Unknown. Sample WORTS records |
| Followed without chasing | "Where is my request?" contacts per request (email, phone, Teams); share of CMACs who can state status and next step unaided | Unknown. Coordinators keep a contact log for 2 to 4 weeks |
| Understood later | Share of material decisions recorded on the request; time to find warranty details for a closed request | Unknown |
| Speed | Submission to assignment, and submission to client acceptance, by request type | Partly available from WORTS dates |
| Coordinator effort | Active minutes per request spent re-keying and preparing offers | Time study |

**Guardrails, which must not get worse:**
- unauthorized access incidents (target: zero);
- wrong-location and misfit installations;
- inventory accuracy;
- property-management processing.

**Don't count as PRISM benefits:**
- the existing recycling program's savings, which predate PRISM;
- the "50–60% improvement" and "millions in savings" from the asset-management session, which are unverified stakeholder estimates;
- any output from the calculators in the reports.

---

## 11. Risks and assumptions

| Risk | Evidence | Response |
|---|---|---|
| **Integration built in the wrong direction** | The auto-generated Apr 9 notes say Snap Tracker → WORTS, but the coordinator actually described re-typing contact and delivery details from email *into* the warehouse ticket | Map field ownership before any sync. Start with reviewed, one-way references |
| **No permanent owner** | Apr 9 governance discussion | Require a named owner for each field and rule before a release can ship |
| **Untrusted data shown to CMACs** | Receiving errors; out-of-date floor plans | Show inventory and plans as coordinator-verified only. Keep the physical checks |
| **Gap in the official record** | A CMAC deletes correspondence believing WORTS holds it | Consult records management. Keep material communication on the request (NFR-17). Investigate rather than assume non-compliance |
| **Thin sample** | One CMAC, through a summary; PM from one representative; warehouse lead not heard directly; last ~21 minutes of the Mar 26 recording missing | Recruit CMACs from outside Infrastructure. Observe the warehouse directly |
| **Scope creep into PM and asset management** | Each successive report widened toward an "enterprise ecosystem" | Hold the CFR boundary set in Milestone 2 section 3.4 |
| **Slowness blamed on the application** | PM performance complaints with no known cause | Diagnose application versus network before promising speed |
| **Resistance to change** | The earlier attempt to retire WORTS | Add to WORTS rather than replace it. Design with coordinators |

---

## 12. Open questions, in priority order

1. What are the authoritative stages and statuses for each request type, and who owns them?
2. For each shared field (contact, delivery address, reservation, purchase order), which system is the source, and which way does it flow?
3. Is "Greater than 9 Workstations" a request type or a referral rule? The research describes nine workstations as a *typical* boundary that flexes with inventory, scope, funding and construction needs. FR-01 treats it as a type.
4. What do CMACs outside Infrastructure experience? Only one CMAC has been heard.
5. What does the Government of Alberta records schedule require for request correspondence?
6. Can a CMAC see requests that other authorized requesters raised for the same area? This is the root cause of duplicates (Milestone 2 Scenario 2).
7. How often do receiving errors actually happen? A transaction audit would tell us.
8. What method will be agreed for reuse value and emissions?
9. What was covered in the missing ~21 minutes of the Mar 26 recording?
10. What can FMS actually do today? This belongs to the asset-management track.

---

## 13. Implications for the Milestone 2 deliverable

The Milestone 2 requirements hold up well against the research: most release 1 capabilities trace to an existing requirement. Five gaps and one inconsistency are worth fixing.

1. **Add a notification requirement.** The task model has "Get notified of changes" and the personas ask for notifications only when they need to act, but no FR covers it. Suggested wording: *"The system shall notify the requester when a Furniture Request changes stage or requires the requester's action."*
2. **Add a requirement for a client furniture offer.** Coordinators present recycled or new options for the client to choose from. FR-11 captures the requester's preference, but nothing covers the offer itself.
3. **Separate completion from acceptance in FR-13 and FR-14.** The example statuses stop at "completed". The data dictionary already has Closure Confirmation and Issue Report, so the requirements should name *installed*, *accepted* and *closed* as distinct stages.
4. **Add a "returned for information" state with a reason.** This supports Scenario 7 and the draft-return cycles the coordinators described.
5. **Reconsider "Greater than 9 Workstations" as a type** (see open question 3), or record why it's kept as one.
6. **Fix the Task Descriptions document.** Under *Determine the request type* it still lists the retired five-type set ("new purchase, planning, modification, repair and warranty"). It should match the eight types in FR-01.

---

## 14. A note on the ChatGPT reports

- **Use this synthesis as the summary and the reports as evidence.** Re-uploading the same transcript produced a longer report each time rather than a sharper one.
- **What holds up:**
  - findings tied to specific transcript lines;
  - the consistent separation of what participants said from what the analyst inferred;
  - the distinctions between institutional events;
  - the framing of what to keep versus what to change.
- **What to discount:** priority scores and "confidence-adjusted" indices (assigned by the analyst), the interactive calculators, the financial scenarios, the "17 analytical lenses" and the closing philosophical statements.
- **Priorities drift between reports.** For example, linking WORTS requests to Snap Tracker was rated *Critical* in the first Snap Tracker report and *P2* in two later ones. Don't quote a priority level from a single report.
- **The download links won't work for anyone else.** They point to `sandbox:/mnt/data/...` files inside ChatGPT's session, and those expire. If the team needs the Word files, download them from the original chat while logged in and save them next to this document.
