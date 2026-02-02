import axios from "axios";

const API_URL =
  "https://restcountries.com/v3.1/all?fields=name,flags,region,cca3,borders,independent";

export const getAllCountries = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
