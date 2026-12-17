class Event < ApplicationRecord
  EVENT_TYPES = %w[Questionnaire RFQ Auction].freeze

  validates :name, presence: true
  validate :event_types_are_supported

  private

  def event_types_are_supported
    return if event_types.is_a?(Array) && (event_types - EVENT_TYPES).empty?

    errors.add(:event_types, "must contain supported event types")
  end
end
