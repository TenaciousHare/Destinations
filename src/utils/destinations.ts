import { DestinationSchema, type DestinationWithId } from "../types";

// wystarczy to, czego używamy z dokumentu Firestore: id i data()
type Dokument = { id: string; data: () => unknown };

// Dokument, który nie pasuje do schematu (np. dodany ręcznie w konsoli bez strefy),
// jest pomijany z ostrzeżeniem, zamiast udawać pełne Destination.
export function toDestinations(docs: Dokument[]): DestinationWithId[] {
  const wynik: DestinationWithId[] = [];
  for (const doc of docs) {
    const sprawdzone = DestinationSchema.safeParse(doc.data());
    if (sprawdzone.success) {
      wynik.push({ id: doc.id, ...sprawdzone.data });
    } else {
      console.warn(`Pominięto destynację ${doc.id}:`, sprawdzone.error.issues);
    }
  }
  return wynik;
}
