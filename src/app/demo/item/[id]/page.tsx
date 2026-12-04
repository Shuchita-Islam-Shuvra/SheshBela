import { ItemDetail } from "./ItemDetail";

// Static export: list every item page at build time. Only one item has a
// detail view in the Round 1 mockup.
export function generateStaticParams() {
  return [{ id: "black-forest" }];
}

export const dynamicParams = false;

export default async function ItemPage({ params }: PageProps<"/demo/item/[id]">) {
  const { id } = await params;
  return <ItemDetail id={id} />;
}
