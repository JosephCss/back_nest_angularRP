import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
// swagger
const config = new DocumentBuilder()
  .setTitle('Productos')
  .setDescription('Descripción de la API Productos')
  .setVersion('1.0')
  .addTag('productos')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api', app, document);
// end swagger




  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
