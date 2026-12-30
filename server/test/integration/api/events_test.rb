require "test_helper"

class Api::EventsTest < ActionDispatch::IntegrationTest
  test "signed-in user can create, list, and update a persisted event" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: {
        name: "Quarterly RFQ",
        description: "Initial sourcing event",
        event_types: ["RFQ"],
        configuration: { rfq: { deadline: "2027-01-31" } }
      }
    }, as: :json

    assert_response :created
    event_id = json_response.fetch("id")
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
    assert_equal "2027-01-31", event.configuration.dig("rfq", "deadline")
    assert_equal "Delivery", event.configuration.dig("questionnaire_questions", 0, "title")
  end

  test "event validation errors return field messages" do
    sign_in_as(create_user)

    post "/api/events", params: {
      event: { name: "", event_types: ["Unsupported"] }
    }, as: :json

    assert_response :unprocessable_entity
    assert json_response.fetch("errors").any?
    assert_equal 0, Event.count
  end
end
