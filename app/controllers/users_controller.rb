class UsersController < ApplicationController
  %w(index create new).each do |action_name|
    define_method action_name do
      send("#{action_name}_action")
    end
  end

  private

  def new_action
    render json: User.validate_password_strength(params[:inputValue], params[:emailField]) if params[:inputValue] && params[:emailField]
  end

  def create_action
    user = User.new(user_params)

    user.save && success_response || failed_response(user)
  end

  def render_error(message)
    render json: { error: message }, status: :unprocessable_entity
  end

  def success_response
    redirect_to new_user_path
    flash[:success] = "User Created Successfully."
  end

  def failed_response(user)
    flash[:danger] = user.errors.full_messages.join(', ')
    redirect_to new_user_path
  end

  def user_params
    params.require(:user).permit(:email, :password)
  end
end

