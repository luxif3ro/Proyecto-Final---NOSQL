// src/ventas/ventas.service.ts
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Db } from 'mongodb';
import { MONGO_DB } from '../database/database.module.js';
import { CounterService } from '../database/counter.service.js';

export interface DetalleVenta {
  nombreProducto: string;
  cantidad: number;
  subTotal: number;
}

export interface Ventas {
  idVenta: number;
  fecha: string;
  totalFinal: number;
  nombreCliente: string;
  nombreEmpleado: string;
  nombreSucursal: string;
  detalles: DetalleVenta[];
}

export interface VentasPOST {
  idCliente: number;
  idEmpleado: number;
  idSucursal: number;
  productos: { idProducto: number; cantidad: number }[];
}

interface ProductoDoc {
  idProducto: number;
  nombreProducto: string;
  precioUnitario: number;
}
interface ClienteDoc {
  id_cliente: number;
  nombre_cliente: string;
}
interface EmpleadoDoc {
  id_empleado: number;
  nombre_empleado: string;
}
interface SucursalDoc {
  id_sucursal: number;
  nombre_sucursal: string;
}

const redondear = (n: number) => Math.round(n * 100) / 100;

@Injectable()
export class VentasService {
  constructor(
    @Inject(MONGO_DB) private readonly db: Db,
    private readonly counterService: CounterService,
  ) {}

  private collection() {
    return this.db.collection<Ventas>('ventas');
  }

  async findAll(): Promise<Ventas[]> {
    return this.collection()
      .find({}, { projection: { _id: 0 } })
      .sort({ idVenta: 1 })
      .toArray();
  }

  async create(data: VentasPOST): Promise<Ventas> {
    if (!Array.isArray(data.productos) || data.productos.length === 0) {
      throw new BadRequestException('La venta debe incluir al menos un producto');
    }

    const [cliente, empleado, sucursal] = await Promise.all([
      this.db
        .collection<ClienteDoc>('clientes')
        .findOne({ id_cliente: Number(data.idCliente) }),
      this.db
        .collection<EmpleadoDoc>('empleados')
        .findOne({ id_empleado: Number(data.idEmpleado) }),
      this.db
        .collection<SucursalDoc>('sucursales')
        .findOne({ id_sucursal: Number(data.idSucursal) }),
    ]);

    if (!cliente) {
      throw new NotFoundException(`Cliente ${data.idCliente} no encontrado`);
    }
    if (!empleado) {
      throw new NotFoundException(`Empleado ${data.idEmpleado} no encontrado`);
    }
    if (!sucursal) {
      throw new NotFoundException(`Sucursal ${data.idSucursal} no encontrada`);
    }

    const detalles: DetalleVenta[] = [];

    for (const item of data.productos) {
      const cantidad = Number(item.cantidad);
      if (!Number.isFinite(cantidad) || cantidad <= 0) {
        throw new BadRequestException(
          `Cantidad inválida para el producto ${item.idProducto}`,
        );
      }

      const producto = await this.db
        .collection<ProductoDoc>('productos')
        .findOne({ idProducto: Number(item.idProducto) });

      if (!producto) {
        throw new NotFoundException(
          `Producto con idProducto ${item.idProducto} no encontrado`,
        );
      }

      detalles.push({
        nombreProducto: producto.nombreProducto,
        cantidad,
        subTotal: redondear(producto.precioUnitario * cantidad),
      });
    }

    const idVenta = await this.counterService.getNextSequence('venta');

    const nuevaVenta: Ventas = {
      idVenta,
      fecha: new Date().toISOString(),
      totalFinal: redondear(detalles.reduce((acc, d) => acc + d.subTotal, 0)),
      nombreCliente: cliente.nombre_cliente,
      nombreEmpleado: empleado.nombre_empleado,
      nombreSucursal: sucursal.nombre_sucursal,
      detalles,
    };

    await this.collection().insertOne(nuevaVenta);
    const { _id, ...ventaSinId } = nuevaVenta as Ventas & { _id?: unknown };
    void _id;
    return ventaSinId as Ventas;
  }

  async remove(idVenta: number): Promise<{ deleted: boolean; idVenta: number }> {
    const result = await this.collection().deleteOne({ idVenta });

    if (result.deletedCount === 0) {
      throw new NotFoundException(`Venta con idVenta ${idVenta} no encontrada`);
    }

    return { deleted: true, idVenta };
  }
}