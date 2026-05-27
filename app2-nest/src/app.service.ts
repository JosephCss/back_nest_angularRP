import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getListaProductos(){
    return [
      {
        nombre: "Teclado",
        precio:250,
        stock:40,
        imagen: "https://www.steren.com.ec/media/catalog/product/cache/0236bbabe616ddcff749ccbc14f38bf2/image/1693608bf/teclado-usb.jpg"
      },
      {
        nombre:"Monitor",
        precio:250,
        stock:20,
        imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR77_02fpFM2RO9QV0loYrJRK3lWwl4s564A&s" 
      },
      {nombre:"Mouse",precio:25,stock:10,imagen:"https://www.steren.com.ec/media/catalog/product/cache/295a12aacdcb0329a521cbf9876b29e7/image/2298149a5/mouse-usb-1000-dpi.jpg"},
      {nombre:"Parlante",precio:30,stock:10,imagen:"https://orellanaelec.com/wp-content/uploads/2022/03/parlante_pc_rgb_1.jpg"},

    ];
  }
}
