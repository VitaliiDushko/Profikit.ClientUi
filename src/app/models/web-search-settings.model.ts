export interface WebSearchSettings {
  countries: Country[];
  maxCompetitorsPerProduct: number;
}

export interface Country {
  id: string;
  name: string;
}
