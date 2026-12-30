class EventConfigurationValidator
  VERSION = 1
  EVENT_DIRECTIONS = %w[Forward Reverse].freeze
  EVENT_DURATION_UNITS = %w[minutes hours days weeks months years].freeze

  attr_reader :errors

  def initialize(event_types:, configuration:, types_to_validate:)
    @event_types = event_types
    @configuration = configuration
    @types_to_validate = types_to_validate
    @errors = []
  end

  def validate
    return add_error("configuration", "must be an object") unless @configuration.is_a?(Hash)

    @types_to_validate.each do |type|
      next unless Event::EVENT_TYPES.include?(type)
      next unless @event_types.is_a?(Array) && @event_types.include?(type)

      entries = config_value(type)
      validate_entries(type, entries)
    end

    errors
  end

  private

  def validate_entries(type, entries)
    unless entries.is_a?(Array) && entries.any?
      add_error("configuration.#{type}", "must contain at least one configuration")
      return
    end

    entries.each_with_index do |entry, index|
      field_prefix = "configuration.#{type}[#{index}]"
      unless entry.is_a?(Hash)
        add_error(field_prefix, "must be an object")
        next
      end

      validate_required_value(entry, "Deadline", field_prefix, datetime: true)

      case type
      when "Questionnaire"
        validate_required_value(entry, "name", field_prefix)
      when "Auction"
        validate_auction(entry, field_prefix)
      end
    end
  end

  def validate_required_value(entry, field, field_prefix, datetime: false)
    value = entry_value(entry, field)
    path = "#{field_prefix}.#{field}"

    if value.blank?
      add_error(path, "is required")
    elsif datetime && !valid_datetime?(value)
      add_error(path, "must be a valid date and time")
    end
  end

  def validate_auction(entry, field_prefix)
    direction = entry_value(entry, "EventDirection")
    unless EVENT_DIRECTIONS.include?(direction)
      add_error("#{field_prefix}.EventDirection", "must be Forward or Reverse")
    end

    duration_value = entry_value(entry, "EventDurationValue")
    duration_number = integer_value(duration_value)
    unless duration_number&.between?(1, 60)
      add_error("#{field_prefix}.EventDurationValue", "must be an integer from 1 to 60")
    end

    duration_unit = entry_value(entry, "EventDurationUnit")
    unless EVENT_DURATION_UNITS.include?(duration_unit)
      add_error("#{field_prefix}.EventDurationUnit", "is not a supported duration unit")
    end

    minimum = optional_bid_change(entry, "MinBidChanges", field_prefix)
    maximum = optional_bid_change(entry, "MaxBidChanges", field_prefix)
    if minimum && maximum && minimum > maximum
      add_error("#{field_prefix}.MaxBidChanges", "must be greater than or equal to the minimum")
    end
  end

  def optional_bid_change(entry, field, field_prefix)
    value = entry_value(entry, field)
    return if value.blank?

    number = integer_value(value)
    unless number&.between?(1, 100)
      add_error("#{field_prefix}.#{field}", "must be an integer from 1 to 100")
      return
    end

    number
  end

  def valid_datetime?(value)
    !Time.zone.parse(value.to_s).nil?
  rescue ArgumentError, TypeError
    false
  end

  def integer_value(value)
    Integer(value.to_s, 10)
  rescue ArgumentError, TypeError
    nil
  end

  def config_value(type)
    @configuration.find { |key, _value| key.to_s.casecmp?(type) }&.last
  end

  def entry_value(entry, field)
    entry.find { |key, _value| key.to_s.casecmp?(field) }&.last
  end

  def add_error(field, message)
    errors << { field: field, message: message }
  end
end
