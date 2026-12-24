/* Names and addresses of the city pages, without their text: the service
   pages, /locations and the sitemap page link to them and should not download
   locationPagesData.js to do it. */
export const CITY_NAMES = {
  ahmedabad: "Ahmedabad",
  surat: "Surat",
  rajkot: "Rajkot",
  jamnagar: "Jamnagar",
  morbi: "Morbi",
  vadodara: "Vadodara",
  gandhinagar: "Gandhinagar",
};

/* `path`: the main page of the service, which links to its city pages */
export const CITY_SERVICES = {
  software: { label: "Software Development", slugPart: "software-development-company", path: "/services/custom-software-development" },
  app: { label: "Mobile App Development", slugPart: "mobile-app-development-company", path: "/services/application-development" },
  website: { label: "Website Development", slugPart: "website-development-company", path: "/services/web-development" },
  erp: { label: "ERP Development", slugPart: "erp-development-company", path: "/products/modulerse" },
};

export const locationSlug = (serviceKey, cityKey) => `best-${CITY_SERVICES[serviceKey].slugPart}-in-${cityKey}`;
