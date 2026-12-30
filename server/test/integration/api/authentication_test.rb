require "test_helper"

class Api::AuthenticationTest < ActionDispatch::IntegrationTest
  test "session lookup and protected event endpoints reject anonymous requests" do
    get "/api/session"
    assert_response :unauthorized

    get "/api/events"
    assert_response :unauthorized

    post "/api/events", params: { event: { name: "Anonymous event", event_types: ["RFQ"] } }, as: :json
    assert_response :unauthorized
  end

  test "signup starts a session, signin restores it, and signout clears it" do
    post "/api/signup", params: {
      user: {
        name: "New User",
        email: "new-user@example.com",
        password: "password123",
        password_confirmation: "password123"
      }
    }, as: :json

    assert_response :created
    assert_equal "user", json_response.dig("user", "role")

    get "/api/session"
    assert_response :success
    assert_equal "new-user@example.com", json_response.dig("user", "email")

    delete "/api/signout"
    assert_response :no_content

    get "/api/session"
    assert_response :unauthorized

    post "/api/signin", params: { email: "new-user@example.com", password: "password123" }, as: :json
    assert_response :success
    assert_equal "new-user@example.com", json_response.dig("user", "email")
  end

  test "invalid credentials do not start a session" do
    user = create_user

    post "/api/signin", params: { email: user.email, password: "incorrect-password" }, as: :json
    assert_response :unauthorized

    get "/api/session"
    assert_response :unauthorized
  end
end
