require "test_helper"

class Api::EventsTest < ActionDispatch::IntegrationTest
  test "signed-in user can create, list, and update a persisted event" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: {
        name: "Quarterly RFQ",
        description: "Initial sourcing event",
        event_types: ["RFQ"],
        configuration: { RFQ: [{ Deadline: "2027-01-31T10:00" }] }
      }
    }, as: :json

    assert_response :created
    event_id = json_response.fetch("id")
    assert_equal 1, json_response.fetch("validation_version")
    assert_equal "Quarterly RFQ", Event.find(event_id).name

    get "/api/events"
    assert_response :success
    listed_event = json_response.find { |event| event.fetch("id") == event_id }
    assert_equal "Initial sourcing event", listed_event.fetch("description")

    patch "/api/events/#{event_id}", params: {
      event: { configuration: { questionnaire_questions: [{ title: "Delivery" }] } }
    }, as: :json

    assert_response :success
    event = Event.find(event_id)
    assert_equal "2027-01-31T10:00", event.configuration.dig("RFQ", 0, "Deadline")
    assert_equal "Delivery", event.configuration.dig("questionnaire_questions", 0, "title")
  end

  test "event validation errors identify invalid fields" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: { name: "", event_types: ["Unsupported"] }
    }, as: :json

    assert_response :unprocessable_entity
    assert_equal 1, json_response.fetch("validation_version")
    fields = json_response.fetch("errors").map { |error| error.fetch("field") }
    assert_includes fields, "name"
    assert_includes fields, "event_types"
    assert_equal 0, Event.count
  end

  test "questionnaire, RFQ, and auction payloads pass the version 1 contract" do
    sign_in_as(create_user)

    payloads = [
      {
        name: "Questionnaire setup",
        event_types: ["Questionnaire"],
        configuration: { Questionnaire: [{ name: "Supplier details", Deadline: "2027-01-31T10:00" }] }
      },
      {
        name: "RFQ setup",
        event_types: ["RFQ"],
        configuration: { RFQ: [{ Deadline: "2027-02-01T10:00" }] }
      },
      {
        name: "Auction setup",
        event_types: ["Auction"],
        configuration: {
          Auction: [{
            Deadline: "2027-02-02T10:00",
            EventDirection: "Forward",
            EventDurationValue: "1",
            EventDurationUnit: "minutes",
            MinBidChanges: "2",
            MaxBidChanges: "5"
          }]
        }
      }
    ]

    payloads.each do |event_payload|
      post "/api/events", params: { event: event_payload }, as: :json

      assert_response :created
      assert_equal [event_payload.fetch(:event_types).first], json_response.fetch("event_types")
      assert_equal 1, json_response.fetch("validation_version")
    end

    assert_equal 3, Event.count
  end

  test "invalid deadlines and auction settings return field-level errors without saving" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: {
        name: "Invalid RFQ",
        event_types: ["RFQ"],
        configuration: { RFQ: [{ Deadline: "not-a-date" }] }
      }
    }, as: :json

    assert_response :unprocessable_entity
    error = json_response.fetch("errors").find do |item|
      item.fetch("field") == "configuration.RFQ[0].Deadline"
    end
    assert_equal "must be a valid date and time", error.fetch("message")
    assert_equal 0, Event.count
  end

  test "unsupported auction rules return errors for their exact fields" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: {
        name: "Invalid auction",
        event_types: ["Auction"],
        configuration: {
          Auction: [{
            Deadline: "2027-02-02T10:00",
            EventDirection: "Sideways",
            EventDurationValue: "0",
            EventDurationUnit: "seconds",
            MinBidChanges: "5",
            MaxBidChanges: "2"
          }]
        }
      }
    }, as: :json

    assert_response :unprocessable_entity
    fields = json_response.fetch("errors").map { |error| error.fetch("field") }
    assert_includes fields, "configuration.Auction[0].EventDirection"
    assert_includes fields, "configuration.Auction[0].EventDurationValue"
    assert_includes fields, "configuration.Auction[0].EventDurationUnit"
    assert_includes fields, "configuration.Auction[0].MaxBidChanges"
    assert_equal 0, Event.count
  end

  test "event type parameter must be an array" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: { name: "Malformed event", event_types: "RFQ" }
    }, as: :json

    assert_response :unprocessable_entity
    assert_equal "event_types", json_response.fetch("errors").first.fetch("field")
    assert_equal 0, Event.count
  end

  test "event type list cannot be empty" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: { name: "No setup type", event_types: [], configuration: {} }
    }, as: :json

    assert_response :unprocessable_entity
    assert_equal "event_types", json_response.fetch("errors").first.fetch("field")
    assert_equal 0, Event.count
  end

  test "configuration must be a JSON object" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: { name: "Malformed configuration", event_types: ["RFQ"], configuration: "invalid" }
    }, as: :json

    assert_response :unprocessable_entity
    assert_equal "configuration", json_response.fetch("errors").first.fetch("field")
    assert_equal 0, Event.count
  end

  test "legacy event configuration remains patchable when questionnaire data changes" do
    sign_in_as(create_user)
    legacy_event = Event.create!(
      name: "Legacy event",
      event_types: ["RFQ"],
      configuration: { "rfq" => { "deadline" => "2025-01-01" } }
    )

    patch "/api/events/#{legacy_event.id}", params: {
      event: { configuration: { questionnaire_questions: { "Supplier" => [] } } }
    }, as: :json

    assert_response :success
    legacy_event.reload
    assert_equal "2025-01-01", legacy_event.configuration.dig("rfq", "deadline")
    assert_equal [], legacy_event.configuration.dig("questionnaire_questions", "Supplier")
  end
end
