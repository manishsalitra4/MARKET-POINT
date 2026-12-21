module Api
  class SessionsController < ApplicationController
    def show
      user = User.find_by(id: session[:user_id])
      return render json: { error: "Not signed in." }, status: :unauthorized unless user

      render json: { user: user_payload(user) }
    end

    def create
      user = User.find_by(email: params[:email].to_s.strip.downcase)

      if user&.authenticate(params[:password])
        session[:user_id] = user.id
        render json: { user: user_payload(user) }
      else
        render json: { error: "Email or password is incorrect." }, status: :unauthorized
      end
    end

    def destroy
      reset_session
      head :no_content
    end

    private

    def user_payload(user)
      user.as_json(only: %i[id name email role])
    end
  end
end
