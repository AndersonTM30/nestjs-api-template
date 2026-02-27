import { INestApplication, Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { basicAuthMiddleware } from './config/swagger/basic-auth.middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(new ValidationPipe());

  app.enableCors();

  setupOpenAPI(app);

  await app.listen(process.env.PORT ?? 3000); // TODO: change port
}

// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();

function setupSwaggerAuth(app: INestApplication): void {
  const swaggerUser = process.env.SWAGGER_USER;
  const swaggerPassword = process.env.SWAGGER_PASSWORD;

  if (!swaggerUser || !swaggerPassword) {
    throw new Error(
      'SWAGGER_ENABLED is true but SWAGGER_USER or SWAGGER_PASSWORD is not set.',
    );
  }

  app.use(
    ['/api/v1/docs', '/api/v1/docs-json', '/api/v1/docs-yaml'],
    basicAuthMiddleware({ [swaggerUser]: swaggerPassword }),
  );
}

function setupOpenAPI(app: INestApplication): void {
  if (process.env.SWAGGER_ENABLED !== 'true') {
    return;
  }

  setupSwaggerAuth(app);

  const config = new DocumentBuilder().setTitle('NestJS API Template').build(); // TODO: change title
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, { useGlobalPrefix: true });

  Logger.log('OpenAPI is running on http://localhost:3012/api/v1/docs'); // TODO: change port
}
