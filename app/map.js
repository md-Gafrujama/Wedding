import { MAP } from "./map-data";

/** Hand-styled map drawn from real OpenStreetMap roads. Units are metres from the venue. */
export default function VenueMap() {
  return (
    <svg className="map-art" viewBox="-1420 -690 1900 1240" role="img" aria-label="Map: Function Garden is on a lane just south of the Ramnagar to Narkatiaganj road, east of Harinagar station">
      <rect x="-1420" y="-690" width="1900" height="1240" fill="#f8ead2" />
      <path className="m-water" d={MAP.canal + MAP.river} />
      <path className="m-lane" d={MAP.lane} />
      <path className="m-edge" d={MAP.main} />
      <path className="m-main" d={MAP.main} />
      <path className="m-rail" d={MAP.rail} />
      <path className="m-tie" d={MAP.rail} />
      <path className="m-route" pathLength="1" d={MAP.route} />
      <g className="m-text">
        <text x="-1390" y="380">Harinagar station</text>
        <text x="-1390" y="-400">↑ Ramnagar</text>
        <text x="-790" y="-205">Narkatiaganj Road</text>
      </g>
      <circle cx="-1264" cy="250" r="24" fill="#fff8ea" stroke="#6b1127" strokeWidth="12" />
      <text className="m-text m-here" y="112">Function Garden</text>
      <circle className="m-ring" r="70" />
      <g className="m-pin">
        <path d="M0 0C-26-62-92-104-92-178A92 92 0 0 1 92-178C92-104 26-62 0 0Z" />
        <path className="m-heart" d="M0-128C-44-158-54-176-50-196C-44-222-12-224 0-200C12-224 44-222 50-196C54-176 44-158 0-128Z" />
      </g>
    </svg>
  );
}
