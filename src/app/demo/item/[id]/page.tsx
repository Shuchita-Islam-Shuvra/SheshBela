import { items } from "@/lib/data";
import { ItemDetail } from "./ItemDetail";

// Static export: every item page is generated at build time.
export function generateStaticParams() {
  return items.map((i) => ({ id: i.id }));
}

export const dynamicParams = false;

export default async function ItemPage({ params }: PageProps<"/demo/item/[id]">) {
  const { id } = await params;
  return <ItemDetail id={id} />;
}
