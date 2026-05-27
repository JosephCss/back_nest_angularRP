import { Body,Controller, Get,Param,Post,Put,Delete } from '@nestjs/common';

@Controller('producto')
export class ProductoController {
 @Get()
 funListar(){
 return ["Teclado", "Monitor"]
 }

 @Post()
 funGuardar(@Body()prod){
 return prod;
 }
@Get(':id')
 funMostrar (@Param("id") id) {
 return "Mostrando..."+id
 }
 @Put(':id')
 funModificarstrar (@Param("id") id, @Body() prod) {
 return "Modificando..."+id
 }
 @Delete(':id')
 funEliminar (@Param('id') id) {
 return "Eliminando..."+id
 }

}
