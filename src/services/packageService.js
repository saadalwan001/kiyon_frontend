import axiosInstance from "./axios";

export const packageService = {
  // Get paginated packages
  getPaginatedPackages: async (page = 1, perPage = 3) => {
    try {
      const response = await axiosInstance.get("/packages", {
        params: { page, per_page: perPage },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching packages:", error);
      throw error;
    }
  },

  // Get single package details
  getPackageById: async (id) => {
    try {
      const response = await axiosInstance.get(`/packages/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching package details:", error);
      throw error;
    }
  },

  // Get latest packages
  getLatestPackages: async () => {
    try {
      const response = await axiosInstance.get("/latest-packages");
      return response.data;
    } catch (error) {
      console.error("Error fetching latest packages:", error);
      throw error;
    }
  },
};
