import { BUSINESS } from '../data/business';

export function GoogleMark() {
  return <img src="/assets/google-g.png" width="18" height="18" alt="" className="shrink-0" />;
}

export function GoogleStudioLink() {
  const query = encodeURIComponent(BUSINESS.name + ', ' + BUSINESS.city);
  return (
    <a href={`https://www.google.com/maps/search/?api=1&query=${query}`}
       target="_blank" rel="noopener noreferrer"
       className="mt-4 inline-flex items-center gap-2 text-sm text-[#E0C383] hover:text-white">
      <GoogleMark /> Find ASN on Google Maps
    </a>
  );
}
