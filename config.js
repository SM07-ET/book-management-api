const rawPort = process.env.PORT || 3000;
const port = Number(rawPort);

if (isNaN(port) || port <= 0) {
  throw new Error("Port must be a valid number!");
}

export const config = {
  port: port
};