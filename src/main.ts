import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as handlebars from 'handlebars';

async function bootstrap() {
  // const app = await NestFactory.create(AppModule);
  const app = await NestFactory.create<NestExpressApplication>(AppModule,{abortOnError:false});
  
  // پیکربندی موتور تمپلت Handlebars
  app.useStaticAssets(join(__dirname, '..', 'public'));
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  app.setViewEngine('hbs');
  
  // ثبت helperهای Handlebars
  handlebars.registerHelper('eq', function(a, b) {
    return a === b;
  });
  
  handlebars.registerHelper('gte', function(a, b, options) {
    if (Number(a) >= Number(b)) {
      return options.fn(this);
    } else {
      return options.inverse(this);
    }
  });
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
