import { useEffect } from "react";

export const FYDDR_CALENDAR_URL = "https://go.fyddr.com/yoga-mit-isabell/kalender?weeks=4";

export function FyddrCalendar() {
  useEffect(() => {
    // FYDDR observes new calendar containers, including after page navigation.
    if (document.querySelector('script[src="https://go.fyddr.com/widget/kalender.js"]')) return;
    const script = document.createElement("script");
    script.src = "https://go.fyddr.com/widget/kalender.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-[480px] overflow-hidden rounded-md border border-ink/10 bg-bone/40" aria-label="FYDDR-Kurskalender">
      <div data-fyddr-kalender="yoga-mit-isabell" data-query="weeks=4" />
    </div>
  );
}