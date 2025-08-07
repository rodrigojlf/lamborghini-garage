import { fetchCarData } from "../../api/getCars";
import { CarModel } from "./props";

export const loadCarData = async (
  id: number,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  try {
    await fetchCarData(id, setCarData);
  } catch (error) {
    console.error("Failed to fetch data from the API:", error);
  }
};

export const handlePreviousItem = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  if (carData && carData.id > 1) {
    await fetchCarData(carData.id - 1, setCarData);
  }
};

export const handleNextItem = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  if (carData && carData.id < 10) {
    await fetchCarData(carData.id + 1, setCarData);
  }
};
