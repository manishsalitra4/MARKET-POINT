module Api
  class EventsController < ApplicationController
    def index
      render json: Event.order(created_at: :desc)
    end

    def create
      event = Event.new(event_params)

      if event.save
        render json: event, status: :created
      else
        render json: { errors: event.errors.full_messages }, status: :unprocessable_entity
      end
    end

    private

    def event_params
      params.require(:event).permit(
        :name,
        :description,
        event_types: [],
        configuration: {}
      ).to_h
    end
  end
end
