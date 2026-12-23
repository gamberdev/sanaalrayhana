import { createServerFn } from "@tanstack/react-start";

import { contactMessageSchema, quoteRequestSchema } from "./leads-schema";
import { saveContactMessage, saveQuoteRequest } from "./leads.server";

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => quoteRequestSchema.parse(d))
  .handler(async ({ data }) => saveQuoteRequest(data));

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactMessageSchema.parse(d))
  .handler(async ({ data }) => saveContactMessage(data));
