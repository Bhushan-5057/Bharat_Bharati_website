"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FileCheck } from "lucide-react";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchCertificates } from "@/store/redux/slices/certificateSlice";
import SectionHeading from "@/app/ui/SectionHeading";

export default function TrustCertificates() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: certificates } = useSelector((state: RootState) => state.certificate);

  useEffect(() => {
    dispatch(fetchCertificates());
  }, [dispatch]);

  return (
    <section className="section-shell bg-cream-dark">
      <div className="container-trust">
        <SectionHeading
          eyebrow="TRUST DOCUMENTATION"
          title="Certificates & Registrations"
          description="Bharat Bharti's institutional documents and certificates are presented here to provide visitors with transparent information about the Trust and its formal registrations."
        />

        {certificates?.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate: any) => (
              <article key={certificate.id} className="card-trust p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-crimson">
                  <FileCheck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-ink sm:text-xl">
                  {certificate.file_name?.split(".").slice(0, -1).join(".")}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  Official document associated with Bharat Bharti Trust.
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-muted">
            Certificate information is currently unavailable.
          </div>
        )}
      </div>
    </section>
  );
}
