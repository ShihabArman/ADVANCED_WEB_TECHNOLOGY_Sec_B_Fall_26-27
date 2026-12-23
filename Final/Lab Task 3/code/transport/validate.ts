export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormFaults = {
  [key: string]: string;
};

const validate = (values: FormValues): FormFaults => {
  const faults: FormFaults = {};

 //Full Name
  if (
    !/^[A-Za-z ]{3,}$/.test(values.fullName.trim())
  ) {
    faults.fullName = "Enter full name (only letters)";
  }
    // Student ID
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    faults.studentId = "ID must look like 23-53398-3";
  }
  // AIUB Email
  if (!values.email.endsWith("@student.aiub.edu")) {
    faults.email = "Use AIUB student email";
  }
    // Mobile
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    faults.mobile = "Enter valid BD mobile number";
  }
  // Route
  if (!values.route) {
    faults.route = "Select a route";
  }

   // Pickup Slot
  if (!values.pickupSlot) {
    faults.pickupSlot = "Choose a pickup slot";
  }

  // Months
  const months = Number(values.months);

  if (
    !Number.isInteger(months) ||
    months < 1 ||
    months > 6
  ) {
    faults.months = "Months must be 1 to 6";
  }
   // Password
  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    faults.password = "Weak password";
  }
// Confirm Password
  if (values.confirmPassword !== values.password) {
    faults.confirmPassword = "Passwords do not match";
  }
   // Terms
  if (!values.terms) {
    faults.terms = "You must accept the transport rules";
  }
  return faults;
};

export default validate;