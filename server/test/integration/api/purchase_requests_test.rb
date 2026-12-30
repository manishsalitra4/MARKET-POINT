require "test_helper"

class Api::PurchaseRequestsTest < ActionDispatch::IntegrationTest
  test "participant accounts cannot read purchase requests" do
    sign_in_as(create_user(role: "participant"))

    get "/api/purchase_requests"

    assert_response :forbidden
  end

  test "requester can submit and another internal user can approve" do
    requester = create_user
    sign_in_as(requester)

    post "/api/purchase_requests", params: {
      purchase_request: {
        name: "Replacement equipment",
        reason: "Existing equipment has reached end of life",
        estimated_cost: "1250.00",
        currency: "INR",
        needed_by: "2027-03-15"
      }
    }, as: :json

    assert_response :created
    request_id = json_response.fetch("id")
    assert_equal "draft", json_response.fetch("status")

    post "/api/purchase_requests/#{request_id}/submit"
    assert_response :success
    assert_equal "submitted", json_response.fetch("status")

    post "/api/purchase_requests/#{request_id}/approve"
    assert_response :forbidden

    sign_in_as(create_user)
    post "/api/purchase_requests/#{request_id}/approve"

    assert_response :success
    assert_equal "approved", json_response.fetch("status")
    assert_equal "approved", PurchaseRequest.find(request_id).status
  end

  test "rejected request can be edited and resubmitted, but status cannot be assigned directly" do
    requester = create_user
    sign_in_as(requester)

    post "/api/purchase_requests", params: {
      purchase_request: {
        name: "Replacement equipment",
        reason: "Existing equipment has reached end of life",
        estimated_cost: "1250.00",
        currency: "INR",
        needed_by: "2027-03-15"
      }
    }, as: :json
    request_id = json_response.fetch("id")
    post "/api/purchase_requests/#{request_id}/submit"

    sign_in_as(create_user)
    post "/api/purchase_requests/#{request_id}/reject"
    assert_response :success
    assert_equal "rejected", json_response.fetch("status")

    sign_in_as(requester)
    patch "/api/purchase_requests/#{request_id}", params: {
      purchase_request: { estimated_cost: "1100.00", status: "approved" }
    }, as: :json

    assert_response :success
    assert_equal "rejected", json_response.fetch("status")
    assert_equal "1100.0", json_response.fetch("estimated_cost")

    post "/api/purchase_requests/#{request_id}/submit"
    assert_response :success
    assert_equal "submitted", json_response.fetch("status")
  end
end
