// src/productos/productos.module.ts
import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller.js';
import { ProductosService } from './productos.service.js';
import { CounterService } from '../database/counter.service.js';

@Module({
  controllers: [ProductosController],
  providers: [ProductosService, CounterService],
})
export class ProductosModule {}