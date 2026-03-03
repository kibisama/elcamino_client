const client = require("./client");

exports.handler = async (event) => {
  try {
    const { headers } = event;
    await client.get("/auth/logout", { headers });
    return {
      statusCode: 200,
    };
  } catch ({ status }) {
    if (status) {
      return {
        statusCode: status,
      };
    }
  }
};
