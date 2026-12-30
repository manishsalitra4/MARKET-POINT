class CreatePurchaseRequests < ActiveRecord::Migration[8.1]
  def change
    create_table :purchase_requests do |t|
      t.references :requester, null: false, foreign_key: { to_table: :users }
      t.string :name, null: false
      t.text :reason, null: false
      t.decimal :estimated_cost, precision: 12, scale: 2, null: false
      t.string :currency, null: false
      t.date :needed_by, null: false
      t.string :status, null: false, default: "draft"

      t.timestamps
    end

    add_index :purchase_requests, [:status, :created_at]
  end
end
