import { NestFactory } from '@nestjs/core';
import * as serverless from 'serverless-http';
import { ExpressAdapter } from '@nestjs/platform-express';
import helmet from 'helmet';
import * as express from 'express';
import { AppModule } from './app.module';
// import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const expressApp = express();
  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter(expressApp),
  );

  // const configService = app.get(ConfigService);

  // const port = configService.get('APP_PORT') || 4000;

  // app.enableCors({ origin: true });
  app.enableCors();

  app.use(helmet());

  await app.init();
  return serverless(expressApp);
}

let server: any;

export const handler = async (event: any, context: any) => {
  if (!server) {
    server = await bootstrap();
  }
  return server(event, context);
};
