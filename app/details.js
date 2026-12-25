// Everything a guest reads or taps lives here. Edit this file to change details.

// Digits only with country code, e.g. "919876543210".
// While this is empty the RSVP button stays hidden.
export const RSVP_WHATSAPP = "";

export const WEDDING_AT = "2027-03-24T19:00:00+05:30";
export const VENUE = {
  name: "Function Garden",
  address: "Gumti, Mill Bahuari, Ramnagar, Bihar 845106",
  map: "https://maps.app.goo.gl/yZLJNG36EMU4Nmmw6"
};

// Real photos of the venue; they fade into each other inside one frame.
export const VENUE_PHOTOS = ["/venue/lawn.webp", "/venue/hall.webp", "/venue/garden.webp"];

const at = `${VENUE.name}, ${VENUE.address}`;

export const EVENTS = [
  {
    id: "wedding",
    name: "Nikah",
    also: "The wedding ceremony",
    day: "Wednesday",
    date: "24 March 2027",
    time: "7:00 pm onwards",
    start: WEDDING_AT,
    place: at
  },
  {
    id: "reception",
    name: "Walima",
    also: "The reception",
    day: "Thursday",
    date: "25 March 2027",
    time: "7:00 pm onwards",
    start: "2027-03-25T19:00:00+05:30",
    place: at
  }
];
