import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { CanchasController } from './canchas/canchas.controller';
import { CanchasService } from './canchas/canchas.service';
import { ReservasController } from './reservas/reservas.controller';
import { ReservasService } from './reservas/reservas.service';

@Module({
  imports: [PrismaModule],
  controllers: [CanchasController, ReservasController],
  providers: [CanchasService, ReservasService],
})
export class AppModule {}