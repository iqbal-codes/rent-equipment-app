import { describe, expect, it } from "vitest";
import { z } from "zod";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2).optional(),
  setupToken: z.string().min(16).optional(),
});

describe("auth schemas", () => {
  describe("signInAction validation (email + password only)", () => {
    it("rejects invalid email format", () => {
      const result = credentialsSchema
        .omit({ name: true, setupToken: true })
        .safeParse({
          email: "not-email",
          password: "12345678",
        });
      expect(result.success).toBe(false);
    });

    it("rejects empty password", () => {
      const result = credentialsSchema
        .omit({ name: true, setupToken: true })
        .safeParse({
          email: "test@example.com",
          password: "",
        });
      expect(result.success).toBe(false);
    });

    it("rejects password shorter than 8 characters", () => {
      const result = credentialsSchema
        .omit({ name: true, setupToken: true })
        .safeParse({
          email: "test@example.com",
          password: "1234567",
        });
      expect(result.success).toBe(false);
    });

    it("accepts valid email and 8-char password", () => {
      const result = credentialsSchema
        .omit({ name: true, setupToken: true })
        .safeParse({
          email: "test@example.com",
          password: "12345678",
        });
      expect(result.success).toBe(true);
    });
  });

  describe("createFirstStaffAction validation (all fields required)", () => {
    it("rejects empty name", () => {
      const result = credentialsSchema
        .required({ name: true, setupToken: true })
        .omit({ setupToken: true })
        .safeParse({
          name: "",
          email: "admin@example.com",
          password: "12345678",
        });
      expect(result.success).toBe(false);
    });

    it("rejects invalid email format", () => {
      const result = credentialsSchema
        .required({ name: true, setupToken: true })
        .omit({ setupToken: true })
        .safeParse({
          name: "Admin",
          email: "not-email",
          password: "12345678",
        });
      expect(result.success).toBe(false);
    });

    it("rejects password shorter than 8 characters", () => {
      const result = credentialsSchema
        .required({ name: true, setupToken: true })
        .omit({ setupToken: true })
        .safeParse({
          name: "Admin",
          email: "admin@example.com",
          password: "1234567",
        });
      expect(result.success).toBe(false);
    });

    it("rejects setupToken shorter than 16 characters", () => {
      const result = credentialsSchema.safeParse({
        name: "Admin",
        email: "admin@example.com",
        password: "12345678",
        setupToken: "short",
      });
      expect(result.success).toBe(false);
    });

    it("accepts valid complete input", () => {
      const result = credentialsSchema.safeParse({
        name: "Admin",
        email: "admin@example.com",
        password: "12345678",
        setupToken: "1234567890123456",
      });
      expect(result.success).toBe(true);
    });
  });
});
