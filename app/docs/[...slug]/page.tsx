
import { redirect } from "next/navigation";

export const instant = false;

const LATEST_VERSION = "v1.0.0";

type Props = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function DocsRedirect({ params }: Props) {
  const { slug } = await params;

  redirect(`/docs/${LATEST_VERSION}/${slug.join("/")}`);
}
