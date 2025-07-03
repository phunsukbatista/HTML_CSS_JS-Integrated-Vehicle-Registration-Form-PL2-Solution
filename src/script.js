(function initVehicleForm() {
  function getEl(id) {
    return typeof document !== "undefined" ? document.getElementById(id) : null;
  }

  const elements = {
    form: getEl("registerForm"),
    ownerName: getEl("ownerName"),
    makeModel: getEl("makeModel"),
    regNumber: getEl("regNumber"),
    regDate: getEl("regDate"),
    vehicleType: getEl("vehicleType"),
    terms: getEl("terms"),

    ownerNameError: getEl("ownerNameError"),
    makeModelError: getEl("makeModelError"),
    vehicleTypeError: getEl("vehicleTypeError"),
    regNumberError: getEl("regNumberError"),
    regDateError: getEl("regDateError"),
    termsError: getEl("termsError"),
    outputMessage: getEl("outputMessage"),
    submitBtn: getEl("submitBtn")
  };

  const touchedFields = {
    ownerName: false,
    makeModel: false,
    vehicleType: false,
    regNumber: false,
    regDate: false,
    terms: false
  };

  function showFieldError(field, message) {
    const errorEl = getEl(field.id + "Error");
    if (errorEl) {
      errorEl.textContent = message;
      field.classList.add("highlight-error");
    }
  }

  function clearFieldError(field) {
    const errorEl = getEl(field.id + "Error");
    if (errorEl) {
      errorEl.textContent = "";
      field.classList.remove("highlight-error");
    }
  }

  function validateField(field, message, force = false) {
    const fieldId = field.id;
    if (!touchedFields[fieldId] && !force) return true;

    if (!field.value.trim()) {
      showFieldError(field, message);
      return false;
    } else {
      clearFieldError(field);
      return true;
    }
  }

  function validateTerms(force = false) {
    if (!touchedFields.terms && !force) return true;

    if (!elements.terms.checked) {
      elements.termsError.textContent = "You must accept terms";
      return false;
    } else {
      elements.termsError.textContent = "";
      return true;
    }
  }

  function showTermsError() {
    elements.termsError.textContent = "You must accept terms";
    return false;
  }

  function isFormValid(force = false) {
    const validations = [
      { field: elements.ownerName, message: "Owner Name is required" },
      { field: elements.makeModel, message: "Make and Model is required" },
      { field: elements.vehicleType, message: "Vehicle Type is required" },
      { field: elements.regNumber, message: "Registration Number is required" },
      { field: elements.regDate, message: "Registration Date is required" }
    ];

    let allValid = true;

    for (const { field, message } of validations) {
      const isTouched = touchedFields[field.id];
      const shouldValidate = force || isTouched;
      const filled = field.value.trim() !== "";

      if (shouldValidate) {
        if (!filled) {
          showFieldError(field, message);
          allValid = false;
        } else {
          clearFieldError(field);
        }
      }

      if (!filled) {
        allValid = false; // required field is empty
      }
    }

    const termsValid = elements.terms.checked || (force ? showTermsError() : true);
    return allValid && termsValid;
  }

  function updateSubmitState() {
    const allFieldsFilled = elements.ownerName.value.trim() &&
      elements.makeModel.value.trim() &&
      elements.vehicleType.value.trim() &&
      elements.regNumber.value.trim() &&
      elements.regDate.value.trim() &&
      elements.terms.checked;

    elements.submitBtn.disabled = !allFieldsFilled || !isFormValid(false);
  }

  function validateOnSubmit() {
    const valid = isFormValid(true); // force all validations
    elements.outputMessage.textContent = valid
      ? "Vehicle registration successful!"
      : "Please fix the errors above.";
    elements.outputMessage.className = valid ? "success" : "error";
  }

  function clearForm() {
    elements.form.reset();
    elements.outputMessage.textContent = "";
    elements.submitBtn.disabled = true;

    Object.keys(touchedFields).forEach(key => touchedFields[key] = false);
    document.querySelectorAll(".highlight-error").forEach(el => el.classList.remove("highlight-error"));
    document.querySelectorAll(".error").forEach(el => (el.textContent = ""));
  }

  function setupRealTimeValidation() {
    const fieldList = [
      { field: elements.ownerName, message: "Owner Name is required" },
      { field: elements.makeModel, message: "Make and Model is required" },
      { field: elements.vehicleType, message: "Vehicle Type is required" },
      { field: elements.regNumber, message: "Registration Number is required" },
      { field: elements.regDate, message: "Registration Date is required" }
    ];

    fieldList.forEach(({ field, message }) => {
      const id = field.id;

      field.addEventListener("input", () => {
        validateField(field, message);
        updateSubmitState();
      });

      field.addEventListener("blur", () => {
        touchedFields[id] = true;
        validateField(field, message);
        updateSubmitState();
      });
    });

    elements.terms.addEventListener("change", () => {
      touchedFields.terms = true;
      validateTerms();
      updateSubmitState();
    });

    elements.form.addEventListener("submit", function (e) {
      e.preventDefault();
      validateOnSubmit();
    });
  }

  function init() {
    setupRealTimeValidation();
    elements.submitBtn.disabled = true;
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
    window.validateOnSubmit = validateOnSubmit;
    window.clearForm = clearForm;
  }
})();
