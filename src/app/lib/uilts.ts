export const IMAGES = {
  LOGO: "/assets/images/bharat_bharti_logo.webp",
  LOGO1: "/assets/images/Bharat-Bharati-logo1.png",
  Footer: "/assets/images/Footer.webp",
  MODIJI: "/assets/images/modiji.webp",
  Ek_Bharat: "/assets/images/ek_bharat.webp",
  SardaPatel: "/assets/images/sardar.webp",
  THK: "/assets/images/thk.webp",
  VISION: "/assets/images/ourvision.webp",
  MISSION: "/assets/images/ourmission.webp",
  NATURAL_CALAMITIES: "/assets/images/natural-calamities.webp",
  LOADER_IMAGE: "/assets/images/ashoka-chakra-7904695_1280.png"
};


export const MESSAGES = {
  APPOINTMENT_SUCCESS: "Appointment booked!",
  APPOINTMENT_FAILURE: "Booking failed. Try again.",
  VALIDATION_ERROR: "Form has errors. Fix and retry.",
  SERVER_ERROR: "Server error. Please retry later.",
  NETWORK_ERROR: "No internet. Check connection.",
};



export const nbasectionimages = [
  { img: "/assets/images/2.webp" },
  { img: "/assets/images/5.webp" },
  { img: "/assets/images/8.webp" },
  { img: "/assets/images/9.webp" },
  { img: "/assets/images/10.webp" },
  { img: "/assets/images/13.webp" },
  { img: "/assets/images/16.webp" },
  { img: "/assets/images/20.webp" },
  { img: "/assets/images/27.webp" },
];


export const nationalExecutiveBody = [
  {
    id: 1,
    name: "Shri Vinay Patrale",
    designation: "Rastriya Karyakari Adhyaksh (Pune)",
  },
  { id: 2, name: "Sri Subhashji Dhawan", designation: "" },
  {
    id: 3,
    name: "Shri Rudranarayan Tiwari",
    designation: "Rastriya Sachiv (Surat)",
  },
  {
    id: 4,
    name: "Shrimati Sadhana Rao",
    designation: "Rastriya Sah-Sachiv (Surat)",
  },
  {
    id: 5,
    name: "Dr. Arvind Panwar",
    designation: "Rastriya Sah-Sachiv (Surat)",
  },
  {
    id: 6,
    name: "Shri Jagannath Kunj Bihari",
    designation: "Rastriya Sanghatan Mantri (Ahmedabad)",
  },
  {
    id: 7,
    name: "Shri Prakash Saraf",
    designation: "Rastriya Sadasya (Jaipur)",
  },
  {
    id: 8,
    name: "Shri Dattaji Salunke",
    designation: "Rastriya Sadasya (Baroda)",
  },
  { id: 9, name: "Shri Avinash Patil", designation: "Koshaadhyaksh (Surat)" },
];

export const nationalCommitteeMembers = [
  { id: 1, name: "Shri Prakash Saraf (RJ)" },
  { id: 2, name: "Shri Dattaji Salunke (GJ)" },
  { id: 3, name: "Shri Shobhan Vyas (AS)" },
  { id: 4, name: "Shri Alpaben Shah (GJ)" },
  { id: 5, name: "Shri Bhavin Bhatt (KN)" },
  { id: 6, name: "Shri Krushna Bhatt (KN)" },
  { id: 7, name: "Shri Irfan Ahmed (DL)" },
  { id: 8, name: "Smt. Reena Gehlot (HR)" },
  { id: 9, name: "Smt. Gitaben Agrawal (RJ)" },
  { id: 10, name: "Shri Radha Krishna Nair (KL)" },
  { id: 11, name: "Shri Atulji Shevade (MH)" },
  { id: 12, name: "Shri Ishwar bhai Jha (BH)" },
  { id: 13, name: "Shri Sanjay Dungrani (GJ)" },
  { id: 14, name: "Shri Meenakshi Padmanabhan (AP)" },
  { id: 15, name: "Shri Sudarshan ji (DL)" },
  { id: 16, name: "Shri Bharat Patel (GJ)" },
  { id: 17, name: "Shri Roshanlal Agrawal (UK)" },
  { id: 18, name: "Shri Devashish Panda (OD)" },
];

export const createSlug = (title: string, fallback?: string | number) => {
  const cleanedTitle = title
    ?.normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  const slug = cleanedTitle
    ?.toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || (fallback !== undefined ? String(fallback) : "item");
};

export const unwrapListPayload = <T = any>(payload: any): T[] => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.rows)) return payload.rows;
  if (Array.isArray(payload?.value)) return payload.value;
  return [];
};

export const unwrapRecordPayload = <T = any>(payload: any): T | null => {
  if (!payload) return null;
  if (payload.data && !Array.isArray(payload.data)) return payload.data;
  if (payload.item && !Array.isArray(payload.item)) return payload.item;
  if (payload.result && !Array.isArray(payload.result)) return payload.result;
  return payload;
};

export const getMimeTypeFromName = (fileName?: string) => {
  const extension = fileName?.split(".").pop()?.toLowerCase();

  switch (extension) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "webp":
      return "image/webp";
    case "gif":
      return "image/gif";
    case "svg":
      return "image/svg+xml";
    default:
      return "image/png";
  }
};

const bytesToBase64 = (bytes: number[] | Uint8Array) => {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  if (typeof window !== "undefined") return window.btoa(binary);
  return Buffer.from(bytes).toString("base64");
};

const getBase64Payload = (data: unknown): string => {
  if (!data) return "";
  if (typeof data === "string") return data.trim();
  if (Array.isArray(data)) return bytesToBase64(data);
  if (data instanceof Uint8Array) return bytesToBase64(data);

  if (typeof data === "object") {
    const payload = (data as { data?: unknown }).data;
    if (payload) return getBase64Payload(payload);
  }

  return "";
};

export const isValidImageSrc = (src?: string | null) => {
  const value = src?.trim();
  if (!value) return false;

  const dataImageMatch = value.match(/^data:image\/[a-zA-Z0-9.+-]+;base64,(.+)$/);
  if (dataImageMatch) {
    const payload = dataImageMatch[1]?.trim();
    return Boolean(payload && payload !== "undefined" && payload !== "null");
  }

  return (
    value.startsWith("/") ||
    value.startsWith("http://") ||
    value.startsWith("https://")
  );
};

export const getImageSource = (record: any) => {
  const direct =
    record?.imageUrl ??
    record?.image_url ??
    record?.cloudinaryUrl ??
    record?.cloudinary_url ??
    record?.url ??
    record?.file_url ??
    record?.fileUrl ??
    record?.media_url ??
    record?.mediaUrl ??
    record?.image ??
    record?.photo ??
    record?.thumbnail ??
    "";

  if (typeof direct === "string" && isValidImageSrc(direct)) return direct.trim();

  const base64Data = getBase64Payload(record?.data);
  if (!base64Data) return "";
  if (isValidImageSrc(base64Data)) return base64Data;

  const imageSrc = `data:${getMimeTypeFromName(record?.file_name ?? record?.fileName)};base64,${base64Data}`;
  return isValidImageSrc(imageSrc) ? imageSrc : "";
};

export const normalizeCityRecord = (city: any, index = 0) => {
  const rawTitle =
    city?.title ??
    city?.name ??
    city?.city_name ??
    city?.cityName ??
    city?.location ??
    `City ${index + 1}`;

  const title = String(rawTitle).trim() || `City ${index + 1}`;
  const id = city?.id ?? city?.city_id ?? city?.cityId ?? index + 1;
  const directSlug =
    city?.slug ??
    city?.slug_name ??
    city?.city_slug ??
    city?.seo_slug ??
    city?.url_slug ??
    city?.path;

  const slug =
    String(directSlug ?? "").trim() || createSlug(title, id);

  const description =
    city?.description ??
    city?.details ??
    city?.summary ??
    city?.content ??
    "Explore this city chapter and its community initiatives.";

  const image =
    getImageSource(
      Array.isArray(city?.images)
        ? city.images.find((image: any) => image?.is_main) ?? city.images[0]
        : city
    ) ||
    city?.image ||
    city?.image_url ||
    city?.imageUrl ||
    city?.banner ||
    city?.banner_url ||
    city?.photo ||
    city?.thumbnail ||
    city?.file_name ||
    "";

  const subtitle =
    city?.subtitle ??
    city?.tagline ??
    city?.short_description ??
    "City chapter";

  const highlights = Array.isArray(city?.highlights)
    ? city.highlights
    : Array.isArray(city?.key_points)
      ? city.key_points
      : Array.isArray(city?.tags)
        ? city.tags
        : [];

  const story = Array.isArray(city?.story)
    ? city.story
    : typeof city?.story === "string" && city.story.length > 0
      ? city.story
      : Array.isArray(city?.details_list)
        ? city.details_list
        : description;

  const stats = Array.isArray(city?.stats) ? city.stats : [];
  const gallery = Array.isArray(city?.images)
    ? city.images
    : Array.isArray(city?.gallery)
      ? city.gallery
      : Array.isArray(city?.photos)
        ? city.photos
        : [];

  return {
    ...city,
    id,
    title,
    slug,
    subtitle,
    description,
    image,
    highlights,
    story,
    stats,
    gallery,
  };
};

export const normalizeCityList = (payload: any) => {
  if (Array.isArray(payload)) return payload.map((city: any, index: number) => normalizeCityRecord(city, index));
  if (Array.isArray(payload?.data)) return payload.data.map((city: any, index: number) => normalizeCityRecord(city, index));
  if (Array.isArray(payload?.cities)) return payload.cities.map((city: any, index: number) => normalizeCityRecord(city, index));
  if (Array.isArray(payload?.value)) return payload.value.map((city: any, index: number) => normalizeCityRecord(city, index));
  return [];
};
