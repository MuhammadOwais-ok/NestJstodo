import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';



async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());


  const config = new DocumentBuilder()
    .setTitle('TODO API Documentation')
    .setDescription('API documentation for todo application')
    .setVersion('1.0')
    .addBearerAuth({
      type:"http",
      scheme: "bearer",
      bearerFormat: "JWT",
      name: "JWT",
      description:"JWT_SECRETKEY",
      in: "header"
    },
       "JWT-auth",)
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);


  await app.listen(process.env.PORT ?? 3353);
  
  
}
  



bootstrap();
