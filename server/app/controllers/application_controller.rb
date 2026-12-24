class ApplicationController < ActionController::API
  private

  def current_user
    @current_user ||= User.find_by(id: session[:user_id]) if session[:user_id]
  end

  def authenticate_user!
    return if current_user

    render json: { error: "Not signed in." }, status: :unauthorized
  end

end
