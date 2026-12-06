import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReservasService {
  constructor(private readonly prisma: PrismaService) {}

  async obtenerReservaPorId(id: number) {
    const reserva = await this.prisma.reserva.findUnique({
      where: { id },
    });

    if (!reserva) {
      throw new NotFoundException(`La reserva con id ${id} no existe`);
    }

    return reserva;
  }

  async actualizarHoraInicio(id: number, horaInicio: number) {
    const reservaActual = await this.obtenerReservaPorId(id); // Valida 404

    if (
      typeof horaInicio !== 'number' ||
      horaInicio < 0 ||
      horaInicio > 23
    ) {
      throw new BadRequestException(
        'Debe enviar una horaInicio numérica válida (0-23)',
      );
    }

    // Verificar que el nuevo horario no choque con otra reserva en esa cancha y fecha (409)
    const otrasReservas = await this.prisma.reserva.findMany({
      where: {
        canchaId: reservaActual.canchaId,
        fecha: reservaActual.fecha,
        id: { not: id },
      },
    });

    const nuevaInicio = horaInicio;
    const nuevaFin = horaInicio + reservaActual.duracion;

    const hayCruce = otrasReservas.some((r) => {
      const existenteInicio = r.horaInicio;
      const existenteFin = r.horaInicio + r.duracion;
      return nuevaInicio < existenteFin && nuevaFin > existenteInicio;
    });

    if (hayCruce) {
      throw new ConflictException(
        `No se puede cambiar la hora: el horario de ${nuevaInicio}:00 a ${nuevaFin}:00 ya está ocupado`,
      );
    }

    return this.prisma.reserva.update({
      where: { id },
      data: { horaInicio },
    });
  }

  async cancelarReserva(id: number) {
    await this.obtenerReservaPorId(id); // Valida 404 si ya no existe
    await this.prisma.reserva.delete({
      where: { id },
    });
  }
}