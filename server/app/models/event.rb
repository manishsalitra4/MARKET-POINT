class Event < ApplicationRecord
  EVENT_TYPES = %w[Questionnaire RFQ Auction].freeze

  validates :name, presence: true
  validate :event_types_are_supported

  private

  def event_types_are_supported
    unless event_types.is_a?(Array)
      errors.add(:event_types, "must be a list")
      return
    end

    if event_types.empty?
      errors.add(:event_types, "must include at least one event type") if new_record? || will_save_change_to_event_types?
      return
    end

    unsupported_types = event_types - EVENT_TYPES
    errors.add(:event_types, "contains unsupported event types") if unsupported_types.any?
    errors.add(:event_types, "must not contain duplicates") if event_types.uniq.length != event_types.length
  end
end
