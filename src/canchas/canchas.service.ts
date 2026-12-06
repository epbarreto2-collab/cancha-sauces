import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CanchasService {
  constructor(private readonly prisma: PrismaService) {}

  // Normaliza texto (quita tildes y pasa a minúsculas) para comparar "fútbol" y "futbol"
  private normalizarDeporte(texto: string): string {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  async listarCanchas(deporte?: string) {
    const canchas = await this.prisma.cancha.findMany({
      orderBy: { id: 'asc' },
    });

    if (!deporte) return canchas;

    const filtro = this.normalizarDeporte(deporte);
    return canchas.filter((c) => this.normalizarDeporte(c.deporte) === filtro);
  }

  async obtenerCanchaPorId(id: number) {
    const cancha = await this.prisma.cancha.findUnique({
      where: { id },
    });

    if (!cancha) {
      throw new NotFoundException(`La cancha con id ${id} no existe`);
    }

    return cancha;
  }

  async obtenerReservasDeCancha(canchaId: number, fecha?: string) {
    await this.obtenerCanchaPorId(canchaId); // Valida 404 si la cancha no existe

    return this.prisma.reserva.findMany({
      where: {
        canchaId,
        ...(fecha ? { fecha } : {}),
      },
      orderBy: { horaInicio: 'asc' },
    });
  }

  async crearReserva(
    canchaId: number,
    datos: {
      cliente: string;
      fecha: string;
      horaInicio: number;
      duracion: number;
    },
  ) {
    await this.obtenerCanchaPorId(canchaId); // Valida 404 si la cancha no existe

    // Validación básica de campos requeridos (400 Bad Request)
    if (
      !datos.cliente ||
      !datos.fecha ||
      typeof datos.horaInicio !== 'number' ||
      typeof datos.duracion !== 'number' ||
      datos.duracion <= 0 ||
      datos.horaInicio < 0 ||
      datos.horaInicio > 23
    ) {
      throw new BadRequestException(
        'Datos de reserva inválidos. Revise cliente, fecha (AAAA-MM-DD), horaInicio y duracion.',
      );
    }

    // Verificar solapamiento de horarios en la misma cancha y fecha (409 Conflict)
    const reservasExistentes = await this.prisma.reserva.findMany({
      where: { canchaId, fecha: datos.fecha },
    });

    const nuevaInicio = datos.horaInicio;
    const nuevaFin = datos.horaInicio + datos.duracion;

    const hayCruce = reservasExistentes.some((r) => {
      const existenteInicio = r.horaInicio;
      const existenteFin = r.horaInicio + r.duracion;
      return nuevaInicio < existenteFin && nuevaFin > existenteInicio;
    });

    if (hayCruce) {
      throw new ConflictException(
        `Horario ocupado: la cancha ${canchaId} ya tiene una reserva que se cruza entre las ${nuevaInicio}:00 y ${nuevaFin}:00`,
      );
    }

    return this.prisma.reserva.create({
      data: {
        cliente: datos.cliente,
        fecha: datos.fecha,
        horaInicio: datos.horaInicio,
        duracion: datos.duracion,
        canchaId,
      },
    });
  }
}