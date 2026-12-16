export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  /** What the visitor typed, so a failed send doesn't lose it. */
  values?: Record<ContactField, string>;
  errors?: Partial<Record<ContactField, string>>;
};

export const initialContactState: ContactState = { status: "idle", message: "" };
