import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["stepIndicator", "step", "prevBtn", "nextBtn", "email"];

  connect() {
    this.showTab(0); // Display the initial tab
  }

  get currentTab() {
    return parseInt(this.data.get("currentTab"), 10) || 0;
  }

  set currentTab(value) {
    this.data.set("currentTab", value);
  }

  showTab(n) {
    this.stepTargets.forEach((step, index) => {
      step.style.display = index === n ? "block" : "none";
    });

    this.prevBtnTarget.style.display = n === 0 ? "none" : "inline" 

    this.nextBtnTarget.innerHTML = n === this.stepTargets.length - 1 ? "Submit" : "Next"

    this.fixStepIndicator(n);
  }


  generateValidationResults(data) {
    return [
      { id: 'lengthResult', condition: data.length, message: 'Length: Must be at least 8 characters long.' },
      { id: 'lowerCaseResult', condition: data.lower_case, message: 'Lowercase: Must contain a lowercase letter.' },
      { id: 'upperCaseResult', condition: data.upper_case, message: 'Uppercase: Must contain an uppercase letter.' },
      { id: 'specialCharacterResult', condition: data.special_character, message: 'Special Character: Must contain a special character.' },
      { id: 'repeativeAlphabets', condition: data.no_repeated_letters, message: 'Repeating Alphabets: Password should not contain repeating characters.' },
      { id: 'emailAsPassword', condition: data.same_email_password, message: 'Same Email As Password: Password should not be the same as the email.' },
      { id: 'number', condition: data.number, message: 'Number: Must contain numbers.' }
    ];
  }

  sendRequest(event) {
    const inputField = event.target;
    const emailField = this.emailTarget.value.trim() 
    const inputValue = inputField.value.trim()
    if (inputValue.length > 0 || event.key != "") {
      const url = `/users/new?inputValue=${encodeURIComponent(inputValue || event.key)}&emailField=${encodeURIComponent(emailField)}`;
      
      fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]').content
        },
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok.');
        }
        return response.json(); // Parse response body as JSON
      })
      .then(data => {
        const validationResults = this.generateValidationResults(data); 

        validationResults.forEach(result => {
          const element = document.getElementById(result.id);
          element.innerText = result.condition ? '' : result.message;
          this.toggleClasses(element, result.condition)
        });
      })
      .catch(error => {
        console.error('There was an error fetching validation:', error);
      });
    }
  }

  toggleClasses(element, condition) {
    if (condition) {
      element.classList.remove('fas', 'fa-square', 'fa-times', 'padding-before');
    } else {
      element.classList.add('fas', 'fa-square', 'fa-times', 'padding-before');
    }
  }

  next() {
    if (this.validateForm()) {
      this.hideCurrentTab();
      this.currentTab += 1;

      if (this.currentTab >= this.stepTargets.length) {
        this.element.submit();
        return false;
      }
      this.showTab(this.currentTab);
    }
  }

 
  previous() {
    this.hideCurrentTab();
    this.currentTab -= 1;
    this.showTab(this.currentTab);
  }

  validateForm() {
    const inputs = this.stepTargets[this.currentTab].querySelectorAll("input");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valid =  emailRegex.test(this.emailTarget.value);
    inputs.forEach(input => {
      if (input.value.trim() === "" || !valid) {
        input.classList.add("invalid");
        valid = false;
      }
    });

    if (valid) { this.stepIndicatorTargets[this.currentTab].classList.add("finish") }

    return valid;
  }

  fixStepIndicator(n) {
    this.stepIndicatorTargets.forEach(step => {
      step.classList.remove("active");
    });

    this.stepIndicatorTargets[n].classList.add("active");
  }

  hideCurrentTab() {
    this.stepTargets[this.currentTab].style.display = "none";
  }
}
