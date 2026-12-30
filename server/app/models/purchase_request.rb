class PurchaseRequest < ApplicationRecord
  STATUSES = %w[draft submitted approved rejected].freeze

  belongs_to :requester, class_name: "User"

  validates :name, :reason, :currency, :needed_by, presence: true
  validates :estimated_cost, numericality: { greater_than_or_equal_to: 0 }
  validates :status, inclusion: { in: STATUSES }

  def editable?
    %w[draft rejected].include?(status)
  end

  def submit!
    transition_to!("submitted", from: %w[draft rejected])
  end

  def approve!(by:)
    ensure_different_user!(by)
    transition_to!("approved", from: %w[submitted])
  end

  def reject!(by:)
    ensure_different_user!(by)
    transition_to!("rejected", from: %w[submitted])
  end

  private

  def ensure_different_user!(user)
    unless user&.persisted?
      raise ArgumentError, "An existing user must approve or reject the purchase request."
    end

    return unless user.id == requester_id

    raise ArgumentError, "The requester cannot approve or reject their own purchase request."
  end

  def transition_to!(next_status, from:)
    unless from.include?(status)
      raise ArgumentError, "Cannot change purchase request from #{status} to #{next_status}."
    end

    update!(status: next_status)
  end
end
