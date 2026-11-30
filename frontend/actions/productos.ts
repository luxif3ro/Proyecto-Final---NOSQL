"use server";

import { Producto, ProductoPOST } from "@/types/Productos";

function getApiUrl(): string | null {
  if (!process.env.API_URL) {
    console.error("API_URL no está definida en las variables de entorno.");
    return null;
  }
  return process.env.API_URL;
}

export async function fetchProductos(): Promise<Producto[]> {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return [];
  }

  try {
    const response = await fetch(`${apiUrl}/api/productos`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching productos:", error);
    return [];
  }
}

export async function searchProductosByName(nombre: string): Promise<Producto[]> {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return [];
  }

  try {
    const query = encodeURIComponent(nombre.trim());
    const response = await fetch(`${apiUrl}/api/productos/buscar?nombre=${query}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error searching productos:", error);
    return [];
  }
}

export async function createProducto(producto: ProductoPOST): Promise<boolean> {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return false;
  }

  console.log("Creando producto:", producto);
  try {
    const response = await fetch(`${apiUrl}/api/productos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });

    return response.ok;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function updateProducto(producto: Producto): Promise<boolean> {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return false;
  }

  try {
    const response = await fetch(
      `${apiUrl}/api/productos/${producto.idProducto}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      }
    );

    return response.ok;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function deleteProducto(idProducto: number): Promise<boolean> {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return false;
  }

  try {
    const response = await fetch(`${apiUrl}/api/productos/${idProducto}`, {
      method: "DELETE",
    });

    return response.ok;
  } catch (error) {
    console.error(error);
    return false;
  }
}