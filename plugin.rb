# frozen_string_literal: true
# name: verify-requests
# about: A sample plugin showing how to add a plugin route
# version: 0.1
# authors: aec software ltd

add_admin_route "verify_requests.title", "verify-requests"

Discourse::Application.routes.append do
  get "/admin/plugins/verify-requests" => "admin/plugins#index", :constraints => StaffConstraint.new
end
