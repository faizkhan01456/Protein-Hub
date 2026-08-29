export const STORE = {
  name: "Guddu Food Supplement House",
  shortName: "Guddu Supplements",
  phone: "9267361070",
  whatsapp: "919267361070",

  address:
    "305, Galib Nagar, near Hindi School, Hajipura Road, Jatavpuri, Firozabad, Uttar Pradesh - 283203",

  hours: "Open daily until 9:00 PM",

  instagram: "https://www.instagram.com/gfs_house_trader/",

  maps:
    "https://www.google.com/maps/search/?api=1&query=Guddu+Food+Supplement+House+Jatavpuri+Firozabad",
};

export function getWhatsAppLink(message = "") {
  const defaultMessage =
    "Hello Guddu Food Supplement House, I want to enquire about your supplements.";

  return `https://wa.me/${
    STORE.whatsapp
  }?text=${encodeURIComponent(message || defaultMessage)}`;
}

export function getMapsLink() {
  return STORE.maps;
}