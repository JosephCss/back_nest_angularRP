import { Body,Controller, Get,Param,Post,Put,Delete } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ApiOperation, ApiResponse,ApiTags}  from '@nestjs/swagger';

@ApiTags('CRUD API Productos')
@Controller('producto')
export class ProductoController {


constructor(private productoService:ProductoService){}
@ApiOperation({summary:'Obtener Listar productos'})
@ApiResponse({status:201,description:'retorna Lista de productos'})
@Get()

 funListar(){
    let productos = this.productoService.findAll();
 return productos;
 }

 @Post()
 funGuardar(@Body()prod){
  let respuesta = this.productoService.create(prod);
  return respuesta;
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
