const { encrypt, decrypt } = require("./crypto");
const axios = require("axios");
const client = axios.create();
client.defaults.baseURL = process.env.BACKEND_URL;
client.interceptors.request.use((config) => {
  const { data } = config;
  if (data) {
    const encrypted = JSON.stringify(encrypt(data));
    config.data = encrypted;
    config.headers["Content-Length"] = encrypted.length;
  }
  return config;
});
client.interceptors.response.use(async ({ data }) => {
  const { data: encryptedData, key, iv } = data;
  if (key && iv) {
    return await decrypt(encryptedData, key, iv);
  }
});

module.exports = client;
