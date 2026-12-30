# Event configuration API contract (v1)

Event creation and setup updates are validated by `EventConfigurationValidator`. Event responses and validation failures include `validation_version: 1` so clients can identify the rules applied by the server.

## Base fields

- `name` is required.
- `event_types` must be a non-empty array containing unique values from `Questionnaire`, `RFQ`, and `Auction`.
- `configuration` must be an object.
- Each selected type must have a non-empty array of configuration objects when the event is created or that type's setup is changed.

## Type configuration

All selected setup entries require a parseable `Deadline` value.

| Type | Required fields | Additional rules |
|---|---|---|
| `Questionnaire` | `name`, `Deadline` | Name must not be blank. |
| `RFQ` | `Deadline` | No additional required values. |
| `Auction` | `Deadline`, `EventDirection`, `EventDurationValue`, `EventDurationUnit` | Direction is `Forward` or `Reverse`; duration is an integer from 1 to 60; unit is one of `minutes`, `hours`, `days`, `weeks`, `months`, or `years`. Optional minimum and maximum bid changes must each be an integer from 1 to 100, and maximum must not be below minimum when both are provided. |

Field names are matched without regard to case to keep previously saved configuration readable. The client currently sends the names shown above.

## Validation response

Invalid input returns HTTP `422` with field paths and messages:

```json
{
  "validation_version": 1,
  "errors": [
    {
      "field": "configuration.RFQ[0].Deadline",
      "message": "is required"
    }
  ]
}
```

An unrelated partial update, such as saving `questionnaire_questions`, does not revalidate legacy setup fields that were not part of that update. Existing configuration values remain in the merged configuration.
