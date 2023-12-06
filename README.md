**Password Validation Feature**\
Overview\
The Password Validation Feature aims to enhance user experience by
providing real-time feedback to customers when creating a password after
providing their email. This README document outlines the project
requirements, specifications, technology stack, considerations, and
guidelines for implementing the password validation feature.

**Requirements**\
Functional Requirements

-   Allow users to input their email address.

-   Provide a form for users to create a password.

-   Implement real-time feedback to assist users in creating a secure
    password.

    -   Backend validation for password criteria:

    -   Minimum length of 8 characters.

    -   Must contain at least one lowercase letter, one uppercase
        letter, and one special character or number.

    -   No repeated consecutive characters.

    -   Ensure the password is not the same as the email address.\

```
-   Frontend: (HTML, Tailwind, Stimulus)

-   **Backend:** (Rails 7) (Ruby 3.2.0)

-   **Packages/Libraries:** (None)\

```
<!-- -->
 ### SETUP:

 ```cd password-validator```

 ```bundle install```

 ``` rails db:setup ```

 ``` rails s```