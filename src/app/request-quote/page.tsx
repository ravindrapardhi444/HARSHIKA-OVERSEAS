import { redirect } from "next/navigation";

export default function RequestQuoteRedirect({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  const query = searchParams?.product ? `?product=${encodeURIComponent(searchParams.product)}` : "";
  redirect(`/inquire${query}`);
}
