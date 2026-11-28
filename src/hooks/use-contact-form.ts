import { useCallback, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ALERT_DURATION,
  CONTACT_SUCCESS_MESSAGE,
  INITIAL_FORM_STATE,
  REQUIRED_FIELDS,
} from "../constants/contact";
import { CONTACT } from "../portfolio-data";
import type {
  AlertState,
  ContactField,
  ContactFormData,
} from "../types";

const HIDDEN_ALERT: AlertState = {
  visible: false,
  type: "success",
  message: "",
};

export const useContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>(HIDDEN_ALERT);
  const alertTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const update = useCallback((key: ContactField, value: string) => {
    setFormData((previous) => ({ ...previous, [key]: value }));
  }, []);

  const completion = useMemo(() => {
    const filled = REQUIRED_FIELDS.filter((key) => formData[key].trim()).length;
    return filled / REQUIRED_FIELDS.length;
  }, [formData]);

  const showAlert = useCallback((type: AlertState["type"], message: string) => {
    if (alertTimer.current) clearTimeout(alertTimer.current);
    setAlert({ visible: true, type, message });
    alertTimer.current = setTimeout(() => setAlert(HIDDEN_ALERT), ALERT_DURATION);
  }, []);

  const handleSubmit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      setIsLoading(true);

      const subject = encodeURIComponent(
        `Project enquiry from ${formData.name || "your portfolio"}`,
      );
      const body = encodeURIComponent(
        [
          `Name: ${formData.name}`,
          `Email: ${formData.email}`,
          formData.budget ? `Budget: ${formData.budget}` : "",
          "",
          formData.message,
        ]
          .filter(Boolean)
          .join("\n"),
      );

      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      setFormData(INITIAL_FORM_STATE);
      showAlert("success", CONTACT_SUCCESS_MESSAGE);
      setIsLoading(false);
    },
    [formData, showAlert],
  );

  return { formData, update, completion, isLoading, alert, handleSubmit };
};
