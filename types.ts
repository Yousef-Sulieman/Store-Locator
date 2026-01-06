
export interface Store {
  id: string;
  name: string;
  neighborhood: string;
  city: string;
  addressDetails?: string;
  googleMapsUrl: string;
}

export interface AppState {
  searchQuery: string;
  selectedCity: string;
}
