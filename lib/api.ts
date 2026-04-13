import axios from "axios";
import type { ApiResponse, Character, Location } from "@/types/api";

const BASE_URL = "https://rickandmortyapi.com/api";

export const fetchCharacters = async (): Promise<Character[]> => {
  const { data } = await axios.get<ApiResponse<Character>>(
    `${BASE_URL}/character`
  );
  return data.results;
};

export const fetchLocations = async (): Promise<Location[]> => {
  const { data } = await axios.get<ApiResponse<Location>>(
    `${BASE_URL}/location`
  );
  return data.results;
};
