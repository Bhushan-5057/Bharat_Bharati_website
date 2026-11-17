"use client";

import React, { useEffect, useState } from "react";
import { Heart, Leaf, Send, Users } from "lucide-react";
import { submitAppointment } from "@/store/redux/slices/appointmentSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/redux/store";
import { appointmentSchema } from "@/store/validation/appointmentSchema";
import { ZodError } from "zod";
import { useToast } from "@/app/ui/toast/ToastProvider";
import { MESSAGES } from "@/app/lib/uilts";
import SectionHeading from "@/app/ui/SectionHeading";

const AppointmentSection = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, success } = useSelector((state: RootState) => state.appointment);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const today = new Date().toISOString().split("T")[0];
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact_number: "",
    date: "",
    time: "",
    reason_of_meeting: "",
    your_expectation: "",
    more_details: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getMinTime = () => {
    if (formData.date === today) {
      return new Date().toTimeString().slice(0, 5);
    }
    return "00:00";
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      contact_number: "",
      date: "",
      time: "",
      reason_of_meeting: "",
      your_expectation: "",
      more_details: "",
    });
    setFormErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      appointmentSchema.parse(formData);
      setFormErrors({});
      dispatch(submitAppointment(formData));
      showToast(MESSAGES.APPOINTMENT_SUCCESS, "success");
      resetForm();
    } catch (err) {
      if (err instanceof ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.issues.forEach((issue) => {
          if (issue.path[0]) {
            fieldErrors[issue.path[0].toString()] = issue.message;
          }
        });
        setFormErrors(fieldErrors);
        showToast(MESSAGES.VALIDATION_ERROR, "error");
      } else {
        showToast(MESSAGES.SERVER_ERROR, "error");
      }
    }
  };

  useEffect(() => {
    if (success) resetForm();
  }, [success]);

  const inputClass = (name: string) =>
    `field-input ${formErrors[name] ? "is-error" : ""}`;

  return (
    <section className="section-shell bg-cream">
      <div className="container-trust">
        <SectionHeading
          align="left"
          eyebrow="BHARAT BHARTI"
          title="Get in Touch With Us"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.2fr] lg:gap-8">
          <div className="card-trust border-l-4 border-green-trust p-6 sm:p-8">
            <h3 className="text-xl font-bold text-ink">Your Voice Matters</h3>
            <p className="mt-4 leading-7 text-muted">
              At Bharat Bharti, we believe in{" "}
              <span className="font-semibold text-ink">Celebrating Unity in Diversity</span>.
              Every message you share contributes to the beautiful mosaic of cultures, voices,
              and ideas that define who we are.
            </p>
            <p className="mt-4 leading-7 text-muted">
              We’re more than just an organization — we’re a movement built on empathy,
              inclusion, and shared purpose. Whether you have a question, suggestion, or
              simply want to connect, we're here to listen and grow together.
            </p>
            <ul className="mt-6 space-y-3 text-muted">
              <li className="flex items-center gap-3">
                <Leaf className="h-5 w-5 text-green-trust" />
                Empowering minds, nurturing harmony
              </li>
              <li className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-crimson" />
                We listen, we care, we grow together.
              </li>
              <li className="flex items-center gap-3">
                <Users className="h-5 w-5 text-navy" />
                Join a family of purpose and peace.
              </li>
            </ul>
          </div>

          <div className="card-trust p-6 sm:p-8">
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                    Your Name <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass("name")}
                  />
                  {formErrors.name ? <span className="mt-1 text-sm text-crimson">{formErrors.name}</span> : null}
                </div>
                <div>
                  <label htmlFor="contact_number" className="mb-1.5 block text-sm font-medium text-ink">
                    Phone Number <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="contact_number"
                    name="contact_number"
                    type="text"
                    placeholder="Enter your phone number"
                    value={formData.contact_number}
                    onChange={handleChange}
                    className={inputClass("contact_number")}
                  />
                  {formErrors.contact_number ? (
                    <span className="mt-1 text-sm text-crimson">{formErrors.contact_number}</span>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email Address <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass("email")}
                  />
                  {formErrors.email ? <span className="mt-1 text-sm text-crimson">{formErrors.email}</span> : null}
                </div>
                <div>
                  <label htmlFor="reason_of_meeting" className="mb-1.5 block text-sm font-medium text-ink">
                    Reason of Meeting <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="reason_of_meeting"
                    name="reason_of_meeting"
                    type="text"
                    placeholder="Enter reason of meeting"
                    value={formData.reason_of_meeting}
                    onChange={handleChange}
                    className={inputClass("reason_of_meeting")}
                  />
                  {formErrors.reason_of_meeting ? (
                    <span className="mt-1 text-sm text-crimson">{formErrors.reason_of_meeting}</span>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-ink">
                    Date <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={today}
                    value={formData.date}
                    onChange={handleChange}
                    className={inputClass("date")}
                  />
                  {formErrors.date ? <span className="mt-1 text-sm text-crimson">{formErrors.date}</span> : null}
                </div>
                <div>
                  <label htmlFor="time" className="mb-1.5 block text-sm font-medium text-ink">
                    Time <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    min={getMinTime()}
                    value={formData.time}
                    onChange={handleChange}
                    className={inputClass("time")}
                  />
                  {formErrors.time ? <span className="mt-1 text-sm text-crimson">{formErrors.time}</span> : null}
                </div>
              </div>

              <div>
                <label htmlFor="your_expectation" className="mb-1.5 block text-sm font-medium text-ink">
                  Your Expectation
                </label>
                <input
                  id="your_expectation"
                  name="your_expectation"
                  type="text"
                  placeholder="Enter your expectation"
                  value={formData.your_expectation}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="more_details" className="mb-1.5 block text-sm font-medium text-ink">
                  More Details
                </label>
                <textarea
                  id="more_details"
                  name="more_details"
                  placeholder="Enter more details"
                  rows={4}
                  value={formData.more_details}
                  onChange={handleChange}
                  className="field-textarea"
                />
              </div>

              <div className="flex justify-end">
                <button type="submit" disabled={loading} className="btn btn-primary">
                  <Send className="h-4 w-4" />
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
