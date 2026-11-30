import { fetchProductos } from "@/actions/productos";
import { PosView } from "@/components/views/PosView";

export const dynamic = "force-dynamic";

export default async function Home() {
  const productos = await fetchProductos();
  console.log("Productos fetched in Home page:", productos);
  return <PosView productos={productos} />;
}