import axios from "axios";

const instance = axios.create({});

instance.interceptors.request.use(
  (config) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (userInfo?.access_token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${userInfo.access_token}`,
      };
    }

    // ----------------------------------------
    // 2) Base URL for every request
    // ----------------------------------------
    config.baseURL = process.env.NEXT_PUBLIC_API_URL;

    // ----------------------------------------
    // 3) Extra headers (ngrok + Accept)
    // ----------------------------------------
    config.headers = {
      ...config.headers,                    // keep anything already set above
      accept: "*/*",
      "ngrok-skip-browser-warning": "true", // tells ngrok to skip the banner
    };

    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error); 
  }
);

instance.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      localStorage.removeItem("userInfo");
      document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      window.location.href = "/login";
    }

    return Promise.reject({
      ...error,
      code: status || error.code || "UNKNOWN_ERROR",
    });
  }
);

instance.CancelToken = axios.CancelToken;
instance.isCancel = axios.isCancel;

export default instance;