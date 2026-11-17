import { redirect } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EducationDetailRedirect({ params }: PageProps) {
  const { id } = await params;
  redirect(`/achievements/${id}`);
}
