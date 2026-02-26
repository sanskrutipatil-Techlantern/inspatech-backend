import swaggerJsdoc from "swagger-jsdoc"

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Inspatech Inspection API",
      version: "1.0.0",
      description: "API documentation for Inspatech Inspection Platform"
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Local development server"
      }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    security: [
      {
        BearerAuth: []
      }
    ]
  },
  apis: [
    "src/modules/**/*.routes.ts",
    "src/modules/**/*.controller.ts"
  ]
});
