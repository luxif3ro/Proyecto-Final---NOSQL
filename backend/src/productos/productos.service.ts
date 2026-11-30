// src/productos/productos.service.ts
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Db } from 'mongodb';
import { MONGO_DB } from '../database/database.module.js';
import { CounterService } from '../database/counter.service.js';

export interface Producto {
  idProducto: number;
  nombreProducto: string;
  costo: number;
  precioUnitario: number;
  precioPieza: number;
  precioPaquete: number;
  activo: boolean;
  idProveedor: number;
}

export interface ProductoPOST {
  nombreProducto: string;
  costo: number;
  precioUnitario: number;
  precioPieza: number;
  precioPaquete: number;
  activo: boolean;
  idProveedor: number;
}

export type ProductoPATCH = Partial<Omit<Producto, 'idProducto'>>;

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

@Injectable()
export class ProductosService {
  constructor(
    @Inject(MONGO_DB) private readonly db: Db,
    private readonly counterService: CounterService,
  ) {}

  private collection() {
    return this.db.collection<Producto>('productos');
  }

  async findAll(): Promise<Producto[]> {
    return this.collection()
      .find({}, { projection: { _id: 0 } })
      .sort({ idProducto: 1 })
      .toArray();
  }

  async searchByName(nombre: string): Promise<Producto[]> {
    const cleanName = nombre.trim();
    if (!cleanName) {
      return this.findAll();
    }

    const regex = new RegExp(escapeRegex(cleanName), 'i');
    return this.collection()
      .find({ nombreProducto: { $regex: regex } }, { projection: { _id: 0 } })
      .sort({ idProducto: 1 })
      .toArray();
  }

  async findOne(idProducto: number): Promise<Producto> {
    const producto = await this.collection().findOne(
      { idProducto },
      { projection: { _id: 0 } },
    );

    if (!producto) {
      throw new NotFoundException(`Producto con idProducto ${idProducto} no encontrado`);
    }

    return producto;
  }

  async create(data: ProductoPOST): Promise<Producto> {
    const idProducto = await this.counterService.getNextSequence('producto');

    const nuevoProducto: Producto = {
      idProducto,
      nombreProducto: data.nombreProducto.trim(),
      costo: Number(data.costo),
      precioUnitario: Number(data.precioUnitario),
      precioPieza: Number(data.precioPieza),
      precioPaquete: Number(data.precioPaquete),
      activo: data.activo ?? true,
      idProveedor: Number(data.idProveedor),
    };

    await this.collection().insertOne(nuevoProducto);
    return nuevoProducto;
  }

  async update(idProducto: number, data: ProductoPATCH): Promise<Producto> {
    const updateFields: ProductoPATCH = {};

    if (data.nombreProducto !== undefined) {
      updateFields.nombreProducto = data.nombreProducto.trim();
    }
    if (data.costo !== undefined) {
      updateFields.costo = Number(data.costo);
    }
    if (data.precioUnitario !== undefined) {
      updateFields.precioUnitario = Number(data.precioUnitario);
    }
    if (data.precioPieza !== undefined) {
      updateFields.precioPieza = Number(data.precioPieza);
    }
    if (data.precioPaquete !== undefined) {
      updateFields.precioPaquete = Number(data.precioPaquete);
    }
    if (data.activo !== undefined) {
      updateFields.activo = Boolean(data.activo);
    }
    if (data.idProveedor !== undefined) {
      updateFields.idProveedor = Number(data.idProveedor);
    }

    const updated = await this.collection().findOneAndUpdate(
      { idProducto },
      { $set: updateFields },
      { returnDocument: 'after', projection: { _id: 0 } },
    );

    if (!updated) {
      throw new NotFoundException(`Producto con idProducto ${idProducto} no encontrado`);
    }

    return updated;
  }

  async remove(idProducto: number): Promise<{ deleted: boolean; idProducto: number }> {
    const result = await this.collection().deleteOne({ idProducto });

    if (result.deletedCount === 0) {
      throw new NotFoundException(`Producto con idProducto ${idProducto} no encontrado`);
    }

    return { deleted: true, idProducto };
  }
}