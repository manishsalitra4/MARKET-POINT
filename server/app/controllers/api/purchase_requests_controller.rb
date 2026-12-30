module Api
  class PurchaseRequestsController < ApplicationController
    before_action :authenticate_user!
    before_action :require_internal_user!
    before_action :set_purchase_request, only: %i[show update submit approve reject]

    def index
      requests = PurchaseRequest.includes(:requester).order(created_at: :desc)
      render json: requests.map { |request| purchase_request_payload(request) }
    end

    def show
      render json: purchase_request_payload(@purchase_request)
    end

    def create
      request = current_user.purchase_requests.build(purchase_request_params)

      if request.save
        render json: purchase_request_payload(request), status: :created
      else
        render json: { errors: request.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def update
      return unless require_requester!
      return unless require_editable_request!

      if @purchase_request.update(purchase_request_params)
        render json: purchase_request_payload(@purchase_request)
      else
        render json: { errors: @purchase_request.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def submit
      return unless require_requester!
      return unless require_editable_request!

      if @purchase_request.submit!
        render json: purchase_request_payload(@purchase_request)
      else
        render json: { errors: @purchase_request.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def approve
      return unless require_different_user!
      return unless require_submitted_request!

      @purchase_request.approve!(by: current_user)
      render json: purchase_request_payload(@purchase_request)
    end

    def reject
      return unless require_different_user!
      return unless require_submitted_request!

      @purchase_request.reject!(by: current_user)
      render json: purchase_request_payload(@purchase_request)
    end

    private

    def require_internal_user!
      return if current_user&.role == "user"

      render json: { error: "You are not allowed to access purchase requests." }, status: :forbidden
    end

    def set_purchase_request
      @purchase_request = PurchaseRequest.includes(:requester).find_by(id: params[:id])
      return if @purchase_request

      render json: { error: "Purchase request not found." }, status: :not_found
    end

    def require_requester!
      return true if @purchase_request.requester_id == current_user.id

      render json: { error: "Only the requester can change this request." }, status: :forbidden
      false
    end

    def require_different_user!
      return true if @purchase_request.requester_id != current_user.id

      render json: { error: "You cannot approve or reject your own request." }, status: :forbidden
      false
    end

    def require_editable_request!
      return true if @purchase_request.editable?

      render json: { error: "Only draft or rejected requests can be edited or submitted." }, status: :conflict
      false
    end

    def require_submitted_request!
      return true if @purchase_request.status == "submitted"

      render json: { error: "Only submitted requests can be approved or rejected." }, status: :conflict
      false
    end

    def purchase_request_params
      params.require(:purchase_request).permit(
        :name,
        :reason,
        :estimated_cost,
        :currency,
        :needed_by
      )
    end

    def purchase_request_payload(request)
      request.as_json(
        only: %i[id requester_id name reason estimated_cost currency needed_by status created_at updated_at]
      ).merge(
        requester: { id: request.requester_id, name: request.requester.name }
      )
    end
  end
end
