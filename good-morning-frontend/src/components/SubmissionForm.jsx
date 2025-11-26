// src/components/SubmissionForm.jsx
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function SubmissionForm({ onSubmit, initialData, submitLabel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      emailAddress: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      // Convert snake_case to camelCase if needed
      reset({
        fullName: initialData.fullName || initialData.full_name || "",
        phoneNumber: initialData.phoneNumber || initialData.phone_number || "",
        emailAddress: initialData.emailAddress || initialData.email_address || "",
      });
    } else {
      reset({
        fullName: "",
        phoneNumber: "",
        emailAddress: "",
      });
    }
  }, [initialData, reset]);

  const onSubmitForm = async (data) => {
    try {
      await onSubmit(data);
      // Reset form after successful submission
      reset({
        fullName: "",
        phoneNumber: "",
        emailAddress: "",
      });
    } catch (error) {
      // Form won't reset on error, allowing user to fix and retry
      console.error("Form submission error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} style={{ marginBottom: 20 }}>
      <div style={{ marginBottom: 10 }}>
        <input
          {...register("fullName", {
            required: "Full name is required",
            minLength: {
              value: 2,
              message: "Full name must be at least 2 characters",
            },
          })}
          placeholder="Full Name"
          style={{ width: "100%", padding: 8 }}
        />
        {errors.fullName && (
          <span style={{ color: "red", fontSize: 12 }}>
            {errors.fullName.message}
          </span>
        )}
      </div>

      <div style={{ marginBottom: 10 }}>
        <input
          {...register("phoneNumber", {
            required: "Phone number is required",
            minLength: {
              value: 10,
              message: "Phone number must be at least 10 digits",
            },
            pattern: {
              value: /^[0-9]+$/,
              message: "Phone number must contain only digits",
            },
          })}
          placeholder="Phone Number"
          style={{ width: "100%", padding: 8 }}
        />
        {errors.phoneNumber && (
          <span style={{ color: "red", fontSize: 12 }}>
            {errors.phoneNumber.message}
          </span>
        )}
      </div>

      <div style={{ marginBottom: 10 }}>
        <input
          type="email"
          {...register("emailAddress", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          placeholder="Email"
          style={{ width: "100%", padding: 8 }}
        />
        {errors.emailAddress && (
          <span style={{ color: "red", fontSize: 12 }}>
            {errors.emailAddress.message}
          </span>
        )}
      </div>

      <button type="submit" style={{ padding: 8, cursor: "pointer" }}>
        {submitLabel}
      </button>
    </form>
  );
}
