import { useEffect } from "react";

const FYDDR_QUERY = "locationId=0a3f94da-360b-4cd5-b2e5-60f4e8cf5af4&weeks=17&theme=custom&bg=fff2e6&font=inter&cards=d8c6d9,d5e2d3,e8c5c1,f2dfb9,c9dde5&spots=off";

export const FYDDR_CALENDAR_URL = `https://go.fyddr.com/yoga-mit-isabell/kalender?${FYDDR_QUERY}`;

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
      <div data-fyddr-kalender="yoga-mit-isabell" data-query={FYDDR_QUERY} />
    </div>
  );
}