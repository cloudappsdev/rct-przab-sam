import type { APIGatewayProxyHandler } from "aws-lambda";
import { prisma } from "../shared/prisma.js";
import { safeQuery } from "../shared/prisma-safe.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  const id = parseInt(event.pathParameters?.id ?? "");
  if (isNaN(id)) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Invalid id" }),
    };
  }

  const { data, error } = await safeQuery(() =>
    prisma.author.findUniqueOrThrow({
      where: { id },
      include: { books: true },
    }),
  );

  if (error) {
    return {
      statusCode: 404,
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
