import { fetchProductos } from "@/actions/productos";
import { AlmacenView } from "@/components/views/AlmacenView";

export const dynamic = "force-dynamic";


export default async function Almacen() {
  const productos = await fetchProductos();
  return <AlmacenView productos={productos} />;
}