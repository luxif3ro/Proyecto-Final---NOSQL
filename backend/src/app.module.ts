// src/app.module.ts
import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { ProductosModule } from './productos/productos.module.js';
import { VentasModule } from './ventas/ventas.module.js';

@Module({
  imports: [DatabaseModule, ProductosModule, VentasModule],
})
export class AppModule {}