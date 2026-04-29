export type BookingStatus =
  | "draft"
  | "quoted"
  | "confirmed"
  | "cancelled"
  | "completed";
export type PickupStatus = "not_picked_up" | "picked_up";
export type ReturnStatus =
  | "not_returned"
  | "late"
  | "returned"
  | "damaged_lost";
export type InvoiceStatus =
  | "draft"
  | "sent"
  | "accepted"
  | "paid"
  | "cancelled";

const bookingTransitions: Record<BookingStatus, BookingStatus[]> = {
  draft: ["quoted", "cancelled"],
  quoted: ["confirmed", "cancelled"],
  confirmed: ["cancelled", "completed"],
  cancelled: [],
  completed: [],
};
const pickupTransitions: Record<PickupStatus, PickupStatus[]> = {
  not_picked_up: ["picked_up"],
  picked_up: [],
};
const returnTransitions: Record<ReturnStatus, ReturnStatus[]> = {
  not_returned: ["late", "returned", "damaged_lost"],
  late: ["returned", "damaged_lost"],
  returned: [],
  damaged_lost: [],
};
const invoiceTransitions: Record<InvoiceStatus, InvoiceStatus[]> = {
  draft: ["sent", "cancelled"],
  sent: ["accepted", "cancelled"],
  accepted: ["paid", "cancelled"],
  paid: [],
  cancelled: [],
};

export function canChangeBookingStatus(from: BookingStatus, to: BookingStatus) {
  return bookingTransitions[from].includes(to);
}
export function canChangePickupStatus(from: PickupStatus, to: PickupStatus) {
  return pickupTransitions[from].includes(to);
}
export function canChangeReturnStatus(from: ReturnStatus, to: ReturnStatus) {
  return returnTransitions[from].includes(to);
}
export function canChangeInvoiceStatus(from: InvoiceStatus, to: InvoiceStatus) {
  return invoiceTransitions[from].includes(to);
}
