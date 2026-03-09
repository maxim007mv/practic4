function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function validateRegistrationData(body) {
  if (!body || typeof body !== "object") {
    return "Request body is required";
  }

  if (!isNonEmptyString(body.email) || !body.email.includes("@")) {
    return "Valid email is required";
  }

  if (!isNonEmptyString(body.first_name)) {
    return "First name is required";
  }

  if (!isNonEmptyString(body.last_name)) {
    return "Last name is required";
  }

  if (!isNonEmptyString(body.password) || body.password.trim().length < 6) {
    return "Password must be at least 6 characters long";
  }

  return null;
}

function validateLoginData(body) {
  if (!body || typeof body !== "object") {
    return "Request body is required";
  }

  if (!isNonEmptyString(body.email) || !body.email.includes("@")) {
    return "Valid email is required";
  }

  if (!isNonEmptyString(body.password)) {
    return "Password is required";
  }

  return null;
}

function validateProductData(body) {
  if (!body || typeof body !== "object") {
    return "Request body is required";
  }

  if (!isNonEmptyString(body.title)) {
    return "Title is required";
  }

  if (!isNonEmptyString(body.category)) {
    return "Category is required";
  }

  if (!isNonEmptyString(body.description)) {
    return "Description is required";
  }

  const price = Number(body.price);

  if (!Number.isFinite(price) || price <= 0) {
    return "Price must be a number greater than 0";
  }

  return null;
}

module.exports = {
  validateRegistrationData,
  validateLoginData,
  validateProductData
};
