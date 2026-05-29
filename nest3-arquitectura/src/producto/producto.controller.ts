import { Body,Controller, Get,Param,Post,Put,Delete } from '@nestjs/common';
import { ProductoService } from './producto.service';
@Controller('producto')
export class ProductoController {
constructor(private productoService:ProductoService){}
 @Get()
 funListar(){
 return ["Teclado", "Monitor"]
 }

 @Post()
 async funGuardar(@Body()prod){
 return await this.productoService.create(prod);
 }
@Get(':id')
 funMostrar (@Param("id") id) {
 return "Mostrando..."+id
 }
 @Put(':id')
 funModificarstrar (@Param("id") id, @Body() prod) {
 return this.productoService.update(id,prod)
 }
 @Delete(':id')
 funEliminar (@Param('id') id) {
 return this.productoService.delete(id)
 }

}
