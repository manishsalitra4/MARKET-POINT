ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"

module ApiTestHelpers
  def create_user(role: "user")
    @user_number = @user_number.to_i + 1
    User.create!(
      name: "Test User #{@user_number}",
      email: "test-#{@user_number}-#{SecureRandom.hex(4)}@example.com",
      password: "password123",
      password_confirmation: "password123",
      role: role
    )
  end

  def sign_in_as(user)
    post "/api/signin", params: { email: user.email, password: "password123" }, as: :json
    assert_response :success
  end

  def json_response
    JSON.parse(response.body)
  end
end

class ActionDispatch::IntegrationTest
  include ApiTestHelpers
end
