const crypto = require("crypto");
const publicKey = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAosKYTUlkRo3ZMXNLxRLt
9o8GIUON9Taax5FpnBKuy87zbrTJvPQ+F7A3oX5ltcmeoy11Zwv5l/QkDG7SjBHZ
VtGq3wmt+xDhE2KRYg2nsPDL4s8Kqr2WDxw1kvpKq8b+3Ts2mynX157SYZY6reZ8
418Dtk64fS84rQPlFvQqutvxq5ZMAUiYuGwhkIErwFuNw5t/4JMP1UnqC8cDBXKH
msl0+9Fj9P2fFkQ4EVLvbFRoErZ3xZzK7zDO+ArX5wUW+9HruJFMDRvfuQuKvT9k
09PKrfUJypt2SUnulo2stD75/59J+TV+BUZ3eqBDiocDN+bcFMuFPitQ1sdk32TR
2wIDAQAB
-----END PUBLIC KEY-----
`;
const privateKey = process.env.PRIVATE_KEY.replace(/\\n/g, "\n");

exports.encrypt = (data) => {
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-ctr", key, iv);
  const encryptedData = Buffer.concat([cipher.update(data), cipher.final()]);
  const encryptedKey = crypto.publicEncrypt({ key: publicKey }, key);
  return {
    data: encryptedData.toString("hex"),
    key: encryptedKey.toString("hex"),
    iv: iv.toString("hex"),
  };
};

exports.decrypt = (data, encryptedKey, iv) =>
  new Promise((resolve, reject) => {
    try {
      const decryptedKey = crypto.privateDecrypt(
        { key: privateKey },
        Buffer.from(encryptedKey, "hex")
      );
      const decipher = crypto.createDecipheriv(
        "aes-256-ctr",
        decryptedKey,
        Buffer.from(iv, "hex")
      );
      const decrypted = Buffer.concat([
        decipher.update(Buffer.from(data, "hex")),
        decipher.final(),
      ]);
      return resolve(JSON.parse(decrypted.toString()));
    } catch (error) {
      reject(error);
    }
  });
