import axiosInstance from "./axios";

export const attractionService = {
  // Get all attractions
  getAllAttractions: async () => {
    try {
      const response = await axiosInstance.get("/attractions");
      return response.data;
    } catch (error) {
      console.error("Error fetching attractions:", error);
      throw error;
    }
  },

  // Get latest 6 attractions
  getLatestAttractions: async () => {
    try {
      const response = await axiosInstance.get("/attractions/latest");
      return response.data;
    } catch (error) {
      console.error("Error fetching latest attractions:", error);
      throw error;
    }
  },

  // Get single attraction by ID
  getAttractionById: async (id) => {
    try {
      const response = await axiosInstance.get(`/attractions/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching attraction details:", error);
      throw error;
    }
  },

  // Get tour packages linked to attraction
  getAttractionTourPackages: async (id) => {
    try {
      const response = await axiosInstance.get(
        `/attractions/${id}/tour-packages`
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching attraction tour packages:", error);
      throw error;
    }
  },
};
