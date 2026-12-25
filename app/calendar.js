const HOURS = 4; // calendars need an end time; the card only says "onwards"

const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function addToCalendar(event) {
  const from = Date.parse(event.start);
  const start = stamp(from);
  const end = stamp(from + HOURS * 3600e3);
  const title = `${event.name} · Gafrujama & Sanjeeda`;
  const place = event.place || "";

  // Apple devices open .ics files directly in Calendar; elsewhere Google Calendar is the safer bet.
  if (/iPhone|iPad|Macintosh/.test(navigator.userAgent)) {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Gafrujama and Sanjeeda//Wedding//EN",
      "BEGIN:VEVENT",
      `UID:${event.id}-2027@wedding-invitation`,
      `DTSTAMP:${stamp(Date.now())}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${title}`,
      ...(place ? [`LOCATION:${place.replace(/,/g, "\\,")}`] : []),
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${event.id}.ics`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return;
  }

  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    location: place
  });
  window.open(`https://calendar.google.com/calendar/render?${query}`, "_blank", "noopener");
}
