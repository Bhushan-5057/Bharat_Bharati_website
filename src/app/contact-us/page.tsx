"use client";

import { useEffect } from "react";
import {
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import HeroSection from "@/app/components/HeroSection";
import AppointmentSection from "@/app/components/AppoinmentSection/AppointmentSection";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchContactDetails } from "@/store/redux/slices/contactDetailsSlice";

const contactPageStatic = {
  hero: {
    eyebrow: "BHARAT BHARTI",
    title: "Get in Touch With Us",
    description:
      "We would be happy to hear from you. Whether you have a question, suggestion, collaboration idea, or would like to connect with Bharat Bharti, our team is here to listen.",
  },
  officeHours: [
    { day: "Monday - Friday", time: "10:00 AM - 6:00 PM" },
    { day: "Saturday", time: "10:00 AM - 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  whyContact: [
    {
      title: "Ask a Question",
      description:
        "Have questions about Bharat Bharti, our initiatives, activities or upcoming events? Reach out to us.",
    },
    {
      title: "Collaborate With Us",
      description:
        "We welcome meaningful collaborations that support unity, inclusion, cultural awareness and social development.",
    },
    {
      title: "Share Your Ideas",
      description:
        "Your ideas and suggestions can help us improve our initiatives and create a greater impact.",
    },
    {
      title: "Meet Our Team",
      description:
        "You can schedule an appointment if you would like to discuss an idea, initiative or opportunity with our team.",
    },
  ],
  footerMessage: {
    title: "Your Voice Matters",
    description:
      "Every conversation is an opportunity to learn, connect and build a stronger community together.",
  },
};

export default function ContactUsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { contact, loading } = useSelector(
    (state: RootState) => state.contactDetails
  );

  useEffect(() => {
    dispatch(fetchContactDetails());
  }, [dispatch]);

  const contactInfo = [
    {
      id: "phone",
      title: "Call Us",
      description: "Have a question or want to speak with our team?",
      value: contact?.phone || (loading ? "Loading..." : "Not available"),
      action: contact?.phone ? `tel:${contact.phone}` : undefined,
      Icon: Phone,
    },
    {
      id: "email",
      title: "Email Us",
      description: "Send us your questions, suggestions or enquiries.",
      value: contact?.email || (loading ? "Loading..." : "Not available"),
      action: contact?.email ? `mailto:${contact.email}` : undefined,
      Icon: Mail,
    },
    {
      id: "location",
      title: "Visit Us",
      description: "We welcome visitors who would like to connect with our trust.",
      value: contact?.address || (loading ? "Loading..." : "Not available"),
      action: "#office-location",
      Icon: MapPin,
    },
    {
      id: "appointment",
      title: "Schedule a Meeting",
      description: "Book an appointment with our team at a convenient time.",
      value: "Book an Appointment",
      action: "#appointment-form",
      Icon: CalendarDays,
    },
  ];

  return (
    <main className="w-full bg-cream">
      <HeroSection
        subtitle={contactPageStatic.hero.eyebrow}
        title={contactPageStatic.hero.title}
        description={contactPageStatic.hero.description}
        icon={<Mail className="h-5 w-5 text-navy" aria-hidden />}
      />

      <section className="section-shell bg-white">
        <div className="container-trust">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((item) => {
              const Icon = item.Icon;
              const content = (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-trust transition-colors group-hover:bg-green-trust group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-lg font-bold text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <p className="mt-4 break-words text-sm font-semibold text-crimson">
                    {item.value}
                  </p>
                </>
              );

              return item.action ? (
                <a key={item.id} href={item.action} className="card-trust group p-6">
                  {content}
                </a>
              ) : (
                <div key={item.id} className="card-trust group p-6">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell bg-cream-dark">
        <div className="container-trust grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">CONNECT WITH BHARAT BHARTI</p>
            <h2 className="heading-section mt-3">How Can We Help You?</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Bharat Bharti believes that meaningful conversations can create meaningful change.
              Whether you want to ask a question, share an idea or explore a collaboration, we
              are always open to hearing from you.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {contactPageStatic.whyContact.map((item, index) => {
              const icons = [MessageCircle, Users, Send, CalendarDays];
              const Icon = icons[index] || MessageCircle;
              return (
                <div key={item.title} className="card-trust p-6">
                  <Icon className="h-6 w-6 text-crimson" />
                  <h3 className="mt-4 font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="appointment-form">
        <AppointmentSection />
      </section>

      <section id="office-location" className="section-shell bg-white">
        <div className="container-trust grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">VISIT OR CONNECT</p>
            <h2 className="heading-section mt-3">We Are Here to Listen</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Whether you prefer to contact us online or schedule a visit, we encourage you to
              get in touch with our team.
            </p>
            {contact?.address ? (
              <p className="mt-4 text-base font-medium text-ink">{contact.address}</p>
            ) : null}
          </div>
          <div className="card-trust p-6 md:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                <Clock className="h-6 w-6 text-green-trust" />
              </div>
              <div>
                <h3 className="font-bold text-ink">Office Hours</h3>
                <p className="text-sm text-muted">Our usual availability</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {contactPageStatic.officeHours.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3 last:border-0"
                >
                  <span className="text-sm font-medium text-ink">{item.day}</span>
                  <span className="text-sm text-muted">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="container-trust px-4 py-14 text-center sm:px-6">
          <h2 className="text-3xl font-bold !text-white sm:text-4xl">
            {contactPageStatic.footerMessage.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/80">
            {contactPageStatic.footerMessage.description}
          </p>
        </div>
      </section>
    </main>
  );
}
