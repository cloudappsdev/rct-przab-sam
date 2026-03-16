import type { APIGatewayProxyHandler } from "aws-lambda";
import { prisma } from "../shared/prisma";
import { safeQuery } from "../shared/prisma-safe";

export const handler: APIGatewayProxyHandler = async () => {
  const { data, error } = await safeQuery(() =>
    prisma.author.findMany({ include: { books: true } }),
  );

  if (error) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error }),
    };
  }

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };
};
