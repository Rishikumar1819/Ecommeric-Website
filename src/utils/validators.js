export function isValidEmail(email = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidName(name = "") {
  return /^[a-zA-Z][a-zA-Z\s.'-]{1,59}$/.test(name.trim());
}

export function isValidPhone(phone = "") {
  return /^[6-9][0-9]{9}$/.test(phone.trim()) || /^[0-9]{10}$/.test(phone.trim());
}

export function isValidPincode(pincode = "") {
  return /^[0-9]{6}$/.test(pincode.trim());
}

export function validateDeliveryDetails(data = {}) {
  const errors = {};
  if (!data.name?.trim() || data.name.trim().length < 2) {
    errors.name = "Enter your full name (at least 2 characters).";
  }
  if (!isValidEmail(data.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!isValidPhone(data.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (!data.address?.trim() || data.address.trim().length < 5) {
    errors.address = "Enter your street address (house/flat, road, area).";
  }
  if (!data.city?.trim()) {
    errors.city = "Enter your city.";
  }
  if (!data.state?.trim()) {
    errors.state = "Enter your state.";
  }
  if (!isValidPincode(data.pincode)) {
    errors.pincode = "Enter a valid 6-digit PIN code.";
  }
  return errors;
}
