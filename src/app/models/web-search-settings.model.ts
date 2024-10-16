export interface WebSearchSettings {
  countries: Country[];
  maxCompetitorsPerProduct: number;
}

export interface Country {
  id: number;
  name: string;
}
