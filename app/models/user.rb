class User < ApplicationRecord
  PASSWORD_COMPLEXITY_REGEX = /\A
  (?=.{8,})         # At least 8 characters long
  (?=.*[a-z])       # Must contain a lowercase letter
  (?=.*[A-Z])       # Must contain an uppercase letter
  (?=.*[[:digit:]]) # Must contain a digit (0-9)
  (?=.*[[:punct:]]) # Must contain a special character
/x

  validates :password, presence: true, format: { with: PASSWORD_COMPLEXITY_REGEX,
                                                 message: 'does not meet password complexity requirements' 
                                                }
  validates :email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }

  def self.validate_password_strength(password, email)
    {
      length: password.length >= 8,
      lower_case: password.match?(/[a-z]/),
      upper_case: password.match?(/[A-Z]/),
      special_character: password.match?(/[!@#\$%^&*()_+{}\[\]:;<>,.?~\-]/),
      number: password.match?(/[0-9]/),
      no_repeated_letters: !password.match?(/([a-zA-Z])\1/),
      same_email_password: password != email
    }
    
  end
end
