const client = require("./client");

exports.handler = async (event) => {
  try {
    const { headers, queryStringParameters } = event;
    const { station, date } = queryStringParameters;
    if (!(station && date)) {
      return {
        statusCode: 422,
      };
    }
    const data = await client.get(`/delivery/${station}/${date}`, { headers });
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
