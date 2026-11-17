import { getImageSource } from "@/app/lib/uilts";

export const FALLBACK_CITY_IMAGE = "/assets/images/2.webp";

export function activityOrEventImageUrl(item: any): string | null {
  if (item?.main_image?.url) return item.main_image.url;
  if (item?.url) return item.url;
  if (item?.cloudinary_url) return item.cloudinary_url;
  const images = Array.isArray(item?.images) ? item.images : [];
  const main = images.find((img: any) => img?.is_main) || images[0];
  return main?.url || null;
}

export const getRecordImages = (record: any, fallbackKey = "record") => {
  const images = Array.isArray(record?.images)
    ? record.images
    : Array.isArray(record?.gallery)
      ? record.gallery
      : [];

  return images
    .map((image: any, index: number) => {
      const imageSrc =
        typeof image === "string"
          ? image
          : getImageSource(image) || image?.image || image?.src || image?.path || "";

      if (!imageSrc) return null;

      return {
        ...image,
        id: image?.id ?? `${record?.id ?? record?.slug ?? fallbackKey}-image-${index + 1}`,
        url: imageSrc,
        is_main: Boolean(image?.is_main),
      };
    })
    .filter(Boolean);
};

export const getMainRecordImage = (record: any, fallbackImage = FALLBACK_CITY_IMAGE) => {
  if (record?.main_image?.url) return record.main_image.url;

  const images = getRecordImages(record);
  const mainImage =
    images.find((image: any) => image.is_main) ||
    images[0];

  if (!mainImage) {
    return record?.image || getImageSource(record) || fallbackImage;
  }

  return mainImage.url || fallbackImage;
};

export const getGalleryRecordImages = (record: any) => {
  const images = getRecordImages(record);
  const mainUrl = record?.main_image?.url;
  return images.filter((image: any) => {
    if (image.is_main) return false;
    if (mainUrl && image.url === mainUrl) return false;
    return true;
  });
};

export const getCityImages = (city: any) => getRecordImages(city, "city");

export const getCityMainImage = (city: any) => {
  return getMainRecordImage(city, FALLBACK_CITY_IMAGE);
};

export const getCityGalleryImages = (city: any) => {
  return getGalleryRecordImages(city);
};

export const getCityImage = getCityMainImage;
