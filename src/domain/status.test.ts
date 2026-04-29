import { describe, expect, it } from "vitest";
import {
  canChangeBookingStatus,
  canChangePickupStatus,
  canChangeReturnStatus,
} from "./status";

describe("booking status transitions", () => {
  it("allows draft to quoted", () => {
    expect(canChangeBookingStatus("draft", "quoted")).toBe(true);
  });
  it("blocks cancelled to confirmed", () => {
    expect(canChangeBookingStatus("cancelled", "confirmed")).toBe(false);
  });
});

describe("fulfillment status transitions", () => {
  it("allows not picked up to picked up", () => {
    expect(canChangePickupStatus("not_picked_up", "picked_up")).toBe(true);
  });
  it("allows late to returned", () => {
    expect(canChangeReturnStatus("late", "returned")).toBe(true);
  });
});
