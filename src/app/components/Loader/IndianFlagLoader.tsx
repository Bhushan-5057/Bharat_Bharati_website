"use client";
import { IMAGES } from "@/app/lib/uilts";
import Image from "next/image";

export default function IndianFlagLoader() {
  return (
    <div className="loader-wrapper">
      <Image
        src={IMAGES.LOADER_IMAGE}
        alt="Ashoka Chakra"
        width={200}
        height={200}
        priority
        className="chakra-img"
      />
    </div>
  );
}
