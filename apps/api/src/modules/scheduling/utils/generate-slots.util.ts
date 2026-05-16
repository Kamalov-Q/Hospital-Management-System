export function generateTimeSlots(
    startTime: string,
    endTime: string,
    durationMinutes: number,
    date: Date,
) {
    const slots: {
        start: Date;
        end: Date;
    }[] = [];

    const start = new Date(date);
    const [sh, sm] = startTime.split(':').map(Number);

    start.setHours(sh, sm, 0, 0);

    const end = new Date(date);
    const [eh, em] = endTime.split(':').map(Number);

    end.setHours(eh, em, 0, 0);

    let current = new Date(start);

    while (current < end) {
        const slotStart = new Date(current);

        const slotEnd = new Date(
            current.getTime() + durationMinutes * 60000,
        );

        if (slotEnd <= end) {
            slots.push({
                start: slotStart,
                end: slotEnd,
            });
        }

        current = slotEnd;
    }

    return slots;
}