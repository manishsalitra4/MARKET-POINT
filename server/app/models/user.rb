require "uri"

class User < ApplicationRecord
  ROLES = %w[user participant].freeze

  has_secure_password

  has_many :purchase_requests,
    class_name: "PurchaseRequest",
    foreign_key: :requester_id,
    dependent: :restrict_with_exception

  before_validation :normalize_email

  validates :name, presence: true
  validates :email,
    presence: true,
    uniqueness: { case_sensitive: false },
    format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :role, inclusion: { in: ROLES }
  validates :password, length: { minimum: 8 }, if: -> { password.present? }

  private

  def normalize_email
    self.email = email.to_s.strip.downcase
  end
end
