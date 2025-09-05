import { Field, useFormikContext } from "formik";
import React from "react";
import Select from "react-select"; // Import react-select

import { FormValidators } from "@/lib/utils";
import { StepperFormValues } from "@/types/hook-stepper";

import { FloatingLabelInput } from "../ui/floating-input";

const Configuration = () => {
  const { setFieldValue } = useFormikContext<StepperFormValues>();

  const connectionTypeOptions = [
    { value: "wifi", label: "WiFi" },
    { value: "ethernet", label: "Ethernet" },
    { value: "mobile", label: "Mobile" },
  ];

  const autoRefreshIntervalOptions = [
    { value: "5", label: "5 seconds" },
    { value: "10", label: "10 seconds" },
    { value: "30", label: "30 seconds" },
    { value: "60", label: "1 minute" },
  ];

  const llmProviderOptions = [
    { value: "gemini", label: "Gemini" },
    { value: "openai", label: "OpenAI" },
    { value: "cohere", label: "Cohere" },
  ];

  const llmModelOptions = [
    { value: "gemini-l5-pro", label: "gemini-l5-pro" },
    { value: "gpt-4", label: "GPT-4" },
    { value: "cohere-command", label: "Cohere Command" },
  ];

  return (
    <div>
      <div className="stepper_step_container grid grid-cols-2 gap-4">
        <Field name="domainName" validate={FormValidators.required}>
          {({
            field,
            meta,
          }: {
            field: any;
            meta: { touched: boolean; error?: string };
          }) => (
            <FloatingLabelInput
              {...field}
              id="domainName"
              label="Domain Name"
              error={meta.touched && meta?.error}
            />
          )}
        </Field>
        <Field name="tags" validate={FormValidators.required}>
          {({ field, meta }) => (
            <FloatingLabelInput
              {...field}
              id="tags"
              label="Tags"
              error={meta.touched && meta?.error}
            />
          )}
        </Field>
        <Field name="connectionType" validate={FormValidators.required}>
          {({ field, meta }) => (
            <div>
              <label
                htmlFor="connectionType"
                className="block text-sm font-medium text-gray-700"
              >
                Connection Type
              </label>
              <Select
                id="connectionType"
                options={connectionTypeOptions}
                onChange={(option) =>
                  setFieldValue("connectionType", option?.value)
                }
                className={meta.touched && meta.error ? "border-red-500" : ""}
              />
              {meta.touched && meta.error && (
                <p className="text-red-500 text-sm mt-1">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
        <Field name="autoRefreshInterval" validate={FormValidators.required}>
          {({ field, meta }) => (
            <div>
              <label
                htmlFor="autoRefreshInterval"
                className="block text-sm font-medium text-gray-700"
              >
                Auto Refresh Interval
              </label>
              <Select
                id="autoRefreshInterval"
                options={autoRefreshIntervalOptions}
                onChange={(option) =>
                  setFieldValue("autoRefreshInterval", option?.value)
                }
                className={meta.touched && meta.error ? "border-red-500" : ""}
              />
              {meta.touched && meta.error && (
                <p className="text-red-500 text-sm mt-1">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      </div>
      <div className="mt-4">
        <Field name="description" validate={FormValidators.required}>
          {({ field, meta }) => (
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-800"
              >
                Description
              </label>
              <textarea
                {...field}
                id="description"
                rows={4}
                className={`mt-1 block w-full rounded-md border-gray-800 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
                  meta.touched && meta.error ? "border-red-500" : ""
                }`}
              />
              {meta.touched && meta.error && (
                <p className="text-red-500 text-sm mt-1">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      </div>
      <div className="mt-4">
        <Field name="purpose" validate={FormValidators.required}>
          {({ field, meta }) => (
            <div>
              <label
                htmlFor="purpose"
                className="block text-sm font-medium text-gray-700"
              >
                Purpose
              </label>
              <textarea
                {...field}
                id="purpose"
                rows={4}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${
                  meta.touched && meta.error ? "border-red-500" : ""
                }`}
              />
              {meta.touched && meta.error && (
                <p className="text-red-500 text-sm mt-1">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      </div>
      <div className="mt-4 mb-8 grid grid-cols-2 gap-4">
        <Field name="llmProvider" validate={FormValidators.required}>
          {({ field, meta }) => (
            <div>
              <label
                htmlFor="llmProvider"
                className="block text-sm font-medium text-gray-700"
              >
                LLM Provider
              </label>
              <Select
                id="llmProvider"
                options={llmProviderOptions}
                onChange={(option) =>
                  setFieldValue("llmProvider", option?.value)
                }
                className={meta.touched && meta.error ? "border-red-500" : ""}
              />
              {meta.touched && meta.error && (
                <p className="text-red-500 text-sm mt-1">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
        <Field name="llmModel" validate={FormValidators.required}>
          {({ field, meta }) => (
            <div>
              <label
                htmlFor="llmModel"
                className="block text-sm font-medium text-gray-700"
              >
                LLM Model
              </label>
              <Select
                id="llmModel"
                options={llmModelOptions}
                onChange={(option) => setFieldValue("llmModel", option?.value)}
                className={meta.touched && meta.error ? "border-red-500" : ""}
              />
              {meta.touched && meta.error && (
                <p className="text-red-500 text-sm mt-1">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      </div>
    </div>
  );
};

export default Configuration;
