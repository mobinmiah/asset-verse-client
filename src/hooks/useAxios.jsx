import axios from "axios";
import React from "react";
import { appConfig } from "../config";

const axiosInstance = axios.create({
  baseURL: appConfig.apiUrl,
});

const useAxios = () => {
  return axiosInstance;
};

export default useAxios;