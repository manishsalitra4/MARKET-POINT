class CreateEvents < ActiveRecord::Migration[8.1]
  def change
    create_table :events do |t|
      t.string :name, null: false
      t.text :description
      t.json :event_types, null: false, default: []
      t.json :configuration, null: false, default: {}

      t.timestamps
    end

    add_index :events, :created_at
  end
end
