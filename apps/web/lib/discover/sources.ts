export const discoverSources = [
  {
    id: "valmiki-iitk",
    work: "Valmiki Ramayana",
    edition: "IIT Kanpur edition",
  },
  {
    id: "valmiki-valmikiramayan-net",
    work: "Valmiki Ramayana",
    edition: "valmikiramayan.net edition",
  },
  {
    id: "ramcharitmanas-iitk",
    work: "Ramcharitmanas",
    edition: "IIT Kanpur edition",
  },
] as const;

export type DiscoverSourceId = (typeof discoverSources)[number]["id"];

export const allDiscoverSourceIds = discoverSources.map(
  (source) => source.id,
) as DiscoverSourceId[];
