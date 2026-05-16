import {
    WebSocketGateway,
    WebSocketServer,
} from '@nestjs/websockets';

import { Server } from 'socket.io';
import { DoctorQueue } from '../types/queue.type';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class QueueGateway {
    @WebSocketServer()
    server: Server;

    emitQueueUpdate(doctorId: string, data: DoctorQueue) {
        this.server.emit(
            `queue:${doctorId}`,
            data,
        );
    }

    emitPatientCalled(patientId: string, data: DoctorQueue) {
        this.server.emit(
            `patient:${patientId}`,
            data,
        );
    }
}