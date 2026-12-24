# MVP Decisions

**Status:** Accepted for the first version on 2026-12-23.

## Organization and workflow

- Market Point will support one shared organization in the first version.
- A user can submit a purchase request.
- A different user must approve or reject the request; the requester cannot approve their own request.
- A request must include a name, reason, estimated cost, currency, and needed-by date.
- If a request is rejected, its requester can edit it and submit it again.
- After approval, someone on the team creates an RFQ.
- Team members record supplier quotes manually. Suppliers will not submit quotes through the app in this version.

## Workflow summary

```text
User submits request -> another user approves or rejects
                         rejected -> requester edits and resubmits
                         approved -> team creates RFQ and records quotes
```

## Details still to decide during implementation planning

- Which users are allowed to approve requests and create RFQs.
- Which users can view each request and its quotes within the shared organization.
- Supported currencies and any tax or amount rules.
- What quote details are stored and how quotes are compared.
