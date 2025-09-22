import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "src/app.module";

const start = async ()=>{
    const app = await NestFactory.create(AppModule);
    const PORT = process.env.PORT ?? 3030
    app.setGlobalPrefix('api/v1')
    app.useGlobalPipes(new ValidationPipe());

    app.listen(PORT,()=>console.log(`Server is running on PORT: ${PORT}`))
}

start();