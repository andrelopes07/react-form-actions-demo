import {
	hasMinLength,
	isEmail,
	isEqualToOtherValue,
	isNotEmpty,
} from "../util/validation";

export default function signupAction(_prevFormState, formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirm-password");
    const firstName = formData.get("first-name");
    const lastName = formData.get("last-name");
    const role = formData.get("role");
    const acquisitionChannel = formData.getAll("acquisition");
    const terms = formData.get("terms");

    const errors = [];

    if (!isEmail(email)) {
      errors.push("Please enter a valid email.");
    }
    if (!isNotEmpty(password) || !hasMinLength(password, 6)) {
      errors.push("You must provide a password with at least 6 charaters.");
    }
    if (!isEqualToOtherValue(password, confirmPassword)) {
      errors.push("Passwords do not match.");
    }
    if (!isNotEmpty(firstName) || !isNotEmpty(lastName)) {
      errors.push("Please provide both your first and last name.");
    }
    if (!isNotEmpty(role)) {
      errors.push("Please select a role.");
    }
    if (!terms) {
      errors.push("You must agree to the terms and conditions.")
    }
    if (acquisitionChannel.length === 0) {
      errors.push("Please select at least one acquisition channel.")
    }

    if (errors.length > 0) {
      return { errors, enteredValues: {
        email,
        password,
        confirmPassword,
        firstName,
        lastName,
        role,
        acquisitionChannel,
        terms,
      } };
    }

    return { errors: null };
  }
  