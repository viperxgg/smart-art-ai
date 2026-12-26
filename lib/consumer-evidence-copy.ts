/** Rephrase only explicit workflow boilerplate. Source records remain unchanged. */
const replacements: readonly [string, string][] = [
  ["Bildrättigheter och butiksvarianter återstår.", "Kontrollera att butikens modell och förpackning stämmer. Vi har ännu inte bekräftat de exakta butiksvarianterna eller rättigheterna till en produktbild."],
  ["Bildrättigheter och butiksvariant återstår.", "Kontrollera butikens exakta modell och förpackning. Vi har ännu inte bekräftat butiksvarianten eller rättigheterna till en produktbild."],
  ["Bildrättigheter och butiksmatchning återstår.", "Kontrollera modellkoden i butiken. Vi har ännu inte bekräftat att butikens produkt matchar underlaget eller att vi får visa en tillhörande produktbild."],
  ["Bildrättigheter och exakt butiksvariant återstår.", "Vi har ännu inte bekräftat butikens exakta variant eller rättigheterna till en produktbild. Kontrollera modellkoden före köp."],
  ["Bildrättigheter och aktuella svenska erbjudanden återstår.", "Aktuella svenska erbjudanden och rättigheter till en produktbild är inte bekräftade."],
  ["Bildrättigheter och erbjudande återstår.", "Aktuellt erbjudande och rättigheten att visa en produktbild är inte bekräftade."],
  ["Bildrättigheter och erbjudandematchning återstår.", "Vi har ännu inte bekräftat att erbjudandet gäller exakt rätt variant eller att vi får visa en produktbild."],
  ["Bildrättigheter och erbjudanden återstår.", "Aktuella erbjudanden och rättigheter till en produktbild är inte bekräftade."],
  ["Bildrättigheter och aktuellt butikspaket återstår.", "Kontrollera vad som ingår i butikens paket. Vi har ännu inte bekräftat det aktuella paketet eller rättigheterna till en produktbild."],
  ["Bildrättigheter och fullständig variantmatchning återstår.", "Vi har inte bekräftat en exakt variantmatchning eller rättigheten att visa en produktbild."],
  ["Bildrättigheter och båda butikspaketen återstår.", "Kontrollera vad som ingår i respektive butikspaket. Vi har inte bekräftat paketen eller rättigheterna till produktbilder."],
];
export function consumerEvidenceCopy(text: string): string {
  return replacements.reduce((result, [from, to]) => result.replaceAll(from, to), text);
}
