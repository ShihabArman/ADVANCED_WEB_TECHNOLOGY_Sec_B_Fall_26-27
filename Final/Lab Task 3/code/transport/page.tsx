
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

import validate from "./validate";
import type { FormValues, FormFaults } from "./validate";

const TRANSIT_KEY = "AWT-26";
const STORAGE_KEY = "awt-26-last-application";

type SavedApplication = Omit<FormValues, "password" | "confirmPassword">;

function TransportPage() {
  const [formValues, setFormValues] = useState<FormValues>({
    fullName: "",
    studentId: "",
    email: "",
    mobile: "",
    route: "",
    pickupSlot: "",
    months: "",
    password: "",
    confirmPassword: "",
    terms: false
  });

  const [formFaults, setFormFaults] = useState<FormFaults>({});
  const [touched, setTouched] = useState<FormFaults>({});
  const [submitted, setSubmitted] = useState(false);

  // Load the last saved application when the page opens
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      try {
        const savedApplication = JSON.parse(savedData) as SavedApplication;

        setFormValues({
          ...savedApplication,
          password: "",
          confirmPassword: ""
        });

        setSubmitted(true);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const currentFaults = validate(formValues);

  const handleChange = (name: string, value: string) => {
    setFormValues({
      ...formValues,
      [name]: value
    });
  };

  const handleBlur = (name: string) => {
    setTouched({
      ...touched,
      [name]: "true"
    });
  };

  const handleTermsChange = (checked: boolean) => {
    setFormValues({
      ...formValues,
      terms: checked
    });

    setTouched({
      ...touched,
      terms: "true"
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const faults = validate(formValues);

    setFormFaults(faults);

    setTouched({
      fullName: "true",
      studentId: "true",
      email: "true",
      mobile: "true",
      route: "true",
      pickupSlot: "true",
      months: "true",
      password: "true",
      confirmPassword: "true",
      terms: "true"
    });

    if (Object.keys(faults).length === 0) {
      // Do not save password or confirm password
      const { password, confirmPassword, ...savedApplication } = formValues;

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(savedApplication)
        );
      } catch {
        // The pass card can still be displayed if storage is unavailable
      }

      setSubmitted(true);
    }
  };

  const handleApplyAgain = () => {
    setFormValues({
      fullName: "",
      studentId: "",
      email: "",
      mobile: "",
      route: "",
      pickupSlot: "",
      months: "",
      password: "",
      confirmPassword: "",
      terms: false
    });

    setFormFaults({});
    setTouched({});
    setSubmitted(false);

    // Remove the previous saved application
    localStorage.removeItem(STORAGE_KEY);
  };

  let errorCount = 0;

  Object.keys(currentFaults).forEach((key) => {
    if (touched[key]) {
      errorCount++;
    }
  });

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <div className="w-full max-w-md">
          <PassCard
            fullName={formValues.fullName}
            studentId={formValues.studentId}
            route={formValues.route}
            pickupSlot={formValues.pickupSlot}
            months={formValues.months}
            onApplyAgain={handleApplyAgain}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto w-full max-w-xl rounded-lg bg-white p-6 shadow-md">

        <h1 className="mb-1 text-center text-2xl font-bold text-gray-800">
          AIUB Transport Application
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <FormField
            label="Full Name"
            name="fullName"
            type="text"
            value={formValues.fullName}
            placeholder="Enter your name"
            error={currentFaults.fullName || ""}
            touched={!!touched.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="Student ID"
            name="studentId"
            type="text"
            value={formValues.studentId}
            placeholder="23-53398-3"
            error={currentFaults.studentId || ""}
            touched={!!touched.studentId}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="AIUB Email"
            name="email"
            type="email"
            value={formValues.email}
            placeholder=".....@student.aiub.edu"
            error={currentFaults.email || ""}
            touched={!!touched.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="Mobile Number"
            name="mobile"
            type="text"
            value={formValues.mobile}
            placeholder="11 digits number"
            error={currentFaults.mobile || ""}
            touched={!!touched.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div>
            <label htmlFor="route" className="mb-1 block text-sm font-medium text-gray-700">
              Route
            </label>

            <div className="flex items-center gap-2">
              <select
                id="route"
                value={formValues.route}
                onChange={(e) => handleChange("route", e.target.value)}
                onBlur={() => handleBlur("route")}
                className="w-full min-w-0 rounded-md border border-gray-300 px-3 py-2 text-sm outline-none"
              >
                <option value="">Select your route</option>
                <option value="Uttara">Uttara</option>
                <option value="Mirpur">Mirpur</option>
                <option value="Dhanmondi">Dhanmondi</option>
                <option value="Mohammadpur">Mohammadpur</option>
              </select>

              {touched.route && currentFaults.route && (
                <p className="w-36 shrink-0 text-xs text-red-600">
                  {currentFaults.route}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Pickup Slots
            </label>

            <div className="flex items-center gap-4">
              {["1st", "2nd", "3rd"].map((slot) => (
                <label key={slot} className="flex items-center gap-1 text-sm text-gray-700">
                  <input
                    type="radio"
                    name="pickupSlot"
                    value={slot}
                    checked={formValues.pickupSlot === slot}
                    onChange={(e) => handleChange("pickupSlot", e.target.value)}
                    onBlur={() => handleBlur("pickupSlot")}
                  />
                  {slot}
                </label>
              ))}

              {touched.pickupSlot && currentFaults.pickupSlot && (
                <p className="text-xs text-red-600">
                  {currentFaults.pickupSlot}
                </p>
              )}
            </div>
          </div>

          <FormField
            label="Months"
            name="months"
            type="number"
            value={formValues.months}
            placeholder="Enter 1 to 6"
            error={currentFaults.months || ""}
            touched={!!touched.months}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div>
            <FormField
              label="Password"
              name="password"
              type="password"
              value={formValues.password}
              placeholder="Enter your password"
              error={currentFaults.password || ""}
              touched={!!touched.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <StrengthMeter password={formValues.password} />
          </div>

          <FormField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={formValues.confirmPassword}
            placeholder="Confirm your password"
            error={currentFaults.confirmPassword || ""}
            touched={!!touched.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={formValues.terms}
                onChange={(e) => handleTermsChange(e.target.checked)}
              />
              I accept the transport rules
            </label>

            {touched.terms && currentFaults.terms && (
              <p className="text-xs text-red-600">
                {currentFaults.terms}
              </p>
            )}
          </div>

          {errorCount > 0 && (
            <p className="text-base text-red-600">
              {errorCount} error(s) found. Please check the form.
            </p>
          )}

          <button
            type="submit"
            className="w-half rounded-md bg-green-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Submit Application
          </button>

        </form>
      </div>
    </main>
  );
}

export default TransportPage;