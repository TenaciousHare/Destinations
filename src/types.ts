import { z } from "zod";
export const AirportSchema = z.enum(["KTW", "KRK", "LS"]);
export type Airport = z.infer<typeof AirportSchema>;

export const ZoneSchema = z.enum(["Schengen", "Non-Schengen"]);
export type Zone = z.infer<typeof ZoneSchema>;

export const DestinationSchema = z.object({
  abbreviation: z.string(), // kod IATA, np. "WAW"
  expansion: z.string(), // miasto
  country: z.string(), // państwo
  zone: ZoneSchema, // strefa np. Schengen
  airport: AirportSchema, // lotnisko
});

export type Destination = z.infer<typeof DestinationSchema>;
export interface DestinationWithId extends Destination {
  id: string;
}
