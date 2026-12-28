import wellhub from "@/assets/wellhub.png.asset.json";
import epassi from "@/assets/epassi.png.asset.json";
import urbanSportsClub from "@/assets/urban-sports-club.jpg.asset.json";

export function FitnessPartners() {
  return (
    <div className="space-y-3">
      <p className="text-sm">Wir sind Partner von</p>
      <div className="flex flex-wrap items-center gap-3" aria-label="Fitnesspartner">
        <div className="flex h-16 w-24 items-center justify-center rounded-md bg-bone">
          <img src={wellhub.url} alt="Wellhub" width={1920} height={375} loading="lazy" className="h-auto w-20" />
        </div>
        <div className="flex h-16 w-24 items-center justify-center rounded-md bg-bone">
          <img src={epassi.url} alt="Epassi" width={1920} height={467} loading="lazy" className="h-auto w-[4.5rem]" />
        </div>
        <div className="flex h-16 w-24 items-center justify-center overflow-hidden rounded-md bg-bone">
          <img src={urbanSportsClub.url} alt="Urban Sports Club Firmenfitness" width={1920} height={1406} loading="lazy" className="h-16 w-24 object-cover" />
        </div>
      </div>
    </div>
  );
}