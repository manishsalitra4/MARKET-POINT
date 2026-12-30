Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    resources :events, only: %i[index create update]
    resources :purchase_requests, only: %i[index show create update] do
      member do
        post :submit
        post :approve
        post :reject
      end
    end
    post "signup", to: "users#create"
    post "signin", to: "sessions#create"
    get "session", to: "sessions#show"
    delete "signout", to: "sessions#destroy"
  end

  # Defines the root path route ("/")
  # root "posts#index"
end
