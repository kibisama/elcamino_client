const client = require("./client");

exports.handler = async (event) => {
  try {
    const { headers, body } = event;
    const data = await client.post("/auth/login", body, { headers });
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
  } catch ({ status }) {
    if (status) {
      return {
        statusCode: status,
      };
    }
  }
};
