import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "./lib/uilts";

export default function NotFound() {
  return (
    <div
      data-not-found
      className="flex min-h-screen flex-col items-center justify-center bg-cream p-6 text-center"
    >
      <Image
        src={IMAGES.LOGO1}
        alt="Bharat Bharati Logo"
        width={220}
        height={220}
        className="mb-4"
        priority
      />
      <div
        className="mx-auto mt-4 h-1 w-24 rounded-full"
        style={{
          background:
            "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
        }}
      />
      <h1 className="heading-page mb-4">This Page Does Not Exist</h1>
      <p className="mb-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
        The page you are trying to reach is not available or may have been moved. Please check
        the URL or return to the official{" "}
        <span className="font-semibold text-ink">Bharat Bharati Trust</span> homepage.
      </p>
      <Link href="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
