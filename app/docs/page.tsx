"use client";

import dynamic from "next/dynamic";

const SwaggerUI = dynamic(() => import("swagger-ui-react"), {
  ssr: false,
});

const spec = {
  openapi: "3.0.0",
  info: {
    title: "Duo Lessons API",
    version: "1.0.0",
  },
  servers: [{ url: "http://localhost:3000" }],
  paths: {
    "/api/lessons": {
      get: {
        summary: "Get all lessons",
        responses: { 200: { description: "OK" } },
      },
      post: {
        summary: "Create lesson",
        responses: { 201: { description: "Created" } },
      },
      put: {
        summary: "Update lesson",
        responses: { 200: { description: "Updated" } },
      },
      delete: {
        summary: "Delete lesson",
        responses: { 200: { description: "Deleted" } },
      },
    },
  },
};

export default function DocsPage() {
  return <SwaggerUI spec={spec} />;
}