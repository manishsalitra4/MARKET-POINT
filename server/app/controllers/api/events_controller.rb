module Api
  class EventsController < ApplicationController
    before_action :authenticate_user!

    def index
      render json: Event.order(created_at: :desc).map { |event| event_payload(event) }
    end

    def create
      return render_invalid_event_types unless event_types_param_is_an_array?
      return render_invalid_configuration unless configuration_param_is_an_object?

      event = Event.new(event_params)
      validation_errors = configuration_validation_errors(event, event.event_types)

      if event.valid? && validation_errors.empty? && event.save
        render json: event_payload(event), status: :created
      else
        render_event_errors(event, validation_errors)
      end
    end

    def update
      event = Event.find(params[:id])
      return render_invalid_event_types unless event_types_param_is_an_array?
      return render_invalid_configuration unless configuration_param_is_an_object?

      attributes = event_params
      submitted_configuration = attributes["configuration"]
      types_to_validate = if attributes.key?("event_types")
        Array(attributes["event_types"])
      else
        configured_event_types(submitted_configuration)
      end

      if attributes.key?("configuration")
        attributes["configuration"] = event.configuration.deep_merge(attributes["configuration"])
      end

      event.assign_attributes(attributes)
      validation_errors = configuration_validation_errors(event, types_to_validate)

      if event.valid? && validation_errors.empty? && event.save
        render json: event_payload(event)
      else
        render_event_errors(event, validation_errors)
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

    def event_types_param_is_an_array?
      raw_event_params = params.require(:event)
      !raw_event_params.key?(:event_types) || raw_event_params[:event_types].is_a?(Array)
    end

    def configuration_param_is_an_object?
      raw_event_params = params.require(:event)
      return true unless raw_event_params.key?(:configuration)

      configuration = raw_event_params[:configuration]
      configuration.is_a?(Hash) || configuration.is_a?(ActionController::Parameters)
    end

    def render_invalid_event_types
      render json: {
        validation_version: EventConfigurationValidator::VERSION,
        errors: [{ field: "event_types", message: "must be a list" }]
      }, status: :unprocessable_entity
    end

    def render_invalid_configuration
      render json: {
        validation_version: EventConfigurationValidator::VERSION,
        errors: [{ field: "configuration", message: "must be an object" }]
      }, status: :unprocessable_entity
    end

    def configured_event_types(configuration)
      return [] unless configuration.is_a?(Hash)

      configuration.keys.filter_map do |key|
        Event::EVENT_TYPES.find { |type| type.casecmp?(key.to_s) }
      end
    end

    def configuration_validation_errors(event, types_to_validate)
      EventConfigurationValidator.new(
        event_types: event.event_types,
        configuration: event.configuration,
        types_to_validate: types_to_validate
      ).validate
    end

    def event_payload(event)
      event.as_json.merge(validation_version: EventConfigurationValidator::VERSION)
    end

    def render_event_errors(event, configuration_errors)
      model_errors = event.errors.map do |error|
        { field: error.attribute.to_s, message: error.full_message }
      end

      render json: {
        validation_version: EventConfigurationValidator::VERSION,
        errors: model_errors + configuration_errors
      }, status: :unprocessable_entity
    end
  end
end
