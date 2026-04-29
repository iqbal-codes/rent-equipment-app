export type EquipmentOperationalStatus =
  | "available"
  | "maintenance"
  | "inactive";
export type BlockingBookingStatus =
  | "draft"
  | "quoted"
  | "confirmed"
  | "cancelled";

export type AvailabilityBooking = {
  rentalStart: Date;
  rentalEnd: Date;
  bookingStatus: BlockingBookingStatus;
};

export type AvailabilityResult =
  | { ok: true }
  | {
      ok: false;
      reason: "invalid_period" | "equipment_unavailable" | "booking_overlap";
    };

export function periodsOverlap(
  firstStart: Date,
  firstEnd: Date,
  secondStart: Date,
  secondEnd: Date,
) {
  return firstStart < secondEnd && secondStart < firstEnd;
}

export function canBookEquipment(input: {
  equipmentStatus: EquipmentOperationalStatus;
  requestedStart: Date;
  requestedEnd: Date;
  existingBookings: AvailabilityBooking[];
}): AvailabilityResult {
  if (input.requestedStart >= input.requestedEnd) {
    return { ok: false, reason: "invalid_period" };
  }
  if (input.equipmentStatus !== "available") {
    return { ok: false, reason: "equipment_unavailable" };
  }
  const hasOverlap = input.existingBookings.some((booking) => {
    if (booking.bookingStatus === "cancelled") return false;
    return periodsOverlap(
      input.requestedStart,
      input.requestedEnd,
      booking.rentalStart,
      booking.rentalEnd,
    );
  });
  if (hasOverlap) {
    return { ok: false, reason: "booking_overlap" };
  }
  return { ok: true };
}
