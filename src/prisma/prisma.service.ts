import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const adapter = new PrismaPg(pool);
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    await this.seedDatosIniciales();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  // Precarga los datos mínimos requeridos por la guía si aún no existen
  private async seedDatosIniciales() {
    const totalCanchas = await this.cancha.count();
    if (totalCanchas === 0) {
      await this.cancha.createMany({
        data: [
          { nombre: 'Cancha sintética 1', deporte: 'futbol', precioHora: 25 },
          { nombre: 'Cancha sintética 2', deporte: 'futbol', precioHora: 25 },
          { nombre: 'Coliseo', deporte: 'voley', precioHora: 15 },
        ],
      });

      await this.reserva.create({
        data: {
          cliente: 'Liga barrial Sauces',
          fecha: '2026-11-28',
          horaInicio: 18,
          duracion: 2,
          canchaId: 1,
        },
      });
    }
  }
}