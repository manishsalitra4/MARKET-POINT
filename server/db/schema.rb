# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_23_130000) do
  create_table "events", force: :cascade do |t|
    t.string "name", null: false
    t.text "description"
    t.json "event_types", default: [], null: false
    t.json "configuration", default: {}, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["created_at"], name: "index_events_on_created_at"
  end

  create_table "purchase_requests", force: :cascade do |t|
    t.integer "requester_id", null: false
    t.string "name", null: false
    t.text "reason", null: false
    t.decimal "estimated_cost", precision: 12, scale: 2, null: false
    t.string "currency", null: false
    t.date "needed_by", null: false
    t.string "status", default: "draft", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["requester_id"], name: "index_purchase_requests_on_requester_id"
    t.index ["status", "created_at"], name: "index_purchase_requests_on_status_and_created_at"
  end

  create_table "users", force: :cascade do |t|
    t.string "name", null: false
    t.string "email", null: false
    t.string "password_digest", null: false
    t.string "role", default: "user", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "purchase_requests", "users", column: "requester_id"
end
