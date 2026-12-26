/**
 * Data shape reserved for future jeweller listings. Nothing on the site uses it
 * yet and no personal or financial information is collected.
 */
export interface JewellerListing {
  name: string;
  city: string;
  address: string;
  website?: string;
  /** Paid placements must be labelled "Sponsored" wherever they appear. */
  sponsored: boolean;
}
