// src/ventas/ventas.module.ts
import { Module } from '@nestjs/common';
import { VentasController } from './ventas.controller.js';
import { VentasService } from './ventas.service.js';
import { CounterService } from '../database/counter.service.js';

@Module({
  controllers: [VentasController],
  providers: [VentasService, CounterService],
})
export class VentasModule {}