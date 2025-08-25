//alert()


//console.log("prueba de array")


let Nombre = prompt("Ingrese su nombre")



function Opciones()
{
  
  
  let Opcion;
  const porcentaje = 0.2;
  let FormaDePago;
  let OpcionesCatalogo;
  let carrito 
  let Papa = 0
  let Lechuga = 0
  let Tomate = 0
  let Calabaza = 0
  let Zanahoria = 0
  let Cebolla = 0 
  let Remolacha = 0 
  let Pimiento = 0
  let Berenjena = 0
  let Total = 0

  function Resultadoporcentaje()
  {
    return Total * porcentaje;
  }

  function TotalConPorcentaje()
  {
    return Total + Resultadoporcentaje();
  }

do
{
  Opcion = prompt
  (
    "Bienvenido " + Nombre + " Porfavor elija una opcion\n" +
    "1.Ver catalogo\n" +
    "2.Ver carrito\n" +
    "3.Pagar\n" +
    "4.Salir"
  );

  switch(Opcion)
  {
    
    case "1":{
      OpcionesCatalogo = prompt
      (
        "1.1kg de Papa\n" +
        "2.1kg de Lechuga\n" +
        "3.1kg de Tomate\n" +
        "4.1kg de Calabaza\n" +
        "5.1kg de Zanahoria\n" +
        "6.1kg de Cebolla\n" +
        "7.1kg de Remolacha\n" +
        "8.1kg de Pimiento\n" +
        "9.1kg de Berenjena"
        
      )
      
      
      
      switch(OpcionesCatalogo)

      
      {
        case "1":
          Papa++;
          Total += 900;
          alert("Usted a comprado 1kg de papa");
          break;

        case "2":
          Lechuga++;
          Total += 700;
          alert("Usted a comprado 1kg de lechuga");
          break;

        case "3":
          Tomate++;
          Total += 2000;
          alert("Usted a comprado 1kg de tomate");
          break;

        case "4":
          Calabaza++;
          Total += 2000;
          alert("Usted a comprado 1kg de calabaza");
          break;

        case "5":
          Zanahoria++;
          Total += 600;
          alert("Usted a comprado 1kg de zanahoria");
          break;

        case "6":
          Cebolla++;
          Total += 500;
          alert("Usted a comprado 1kg de cebolla");
          break;

        case "7":
          Remolacha++;
          Total += 1000;
          alert("Usted a comprado 1kg de remolacha");
          break;

        case "8":
          Pimiento++;
          Total += 2500;
          alert("Usted a comprado 1kg de pimiento");
          break;

        case "9":
          Berenjena++;
          Total += 1400;
          alert("Usted a comprado 1kg de berenjena");
          break;

        default:
          alert("Elija una opcion valida");
          break;
          
        }
          break;
      }
      

      

      case "2":
        alert
        (
          "Carrito:\n" + "\n" +
          "Papa:" + Papa + "\n" +
          "Lechuga" + Lechuga + "\n" +
          "Tomate" + Tomate + "\n" +
          "Calabaza" + Calabaza + "\n" +
          "Zanahoria" + Zanahoria + "\n" +
          "Cebolla" + Cebolla + "\n" +
          "Remolacha" + Remolacha + "\n" +
          "Pimiento" + Pimiento + "\n" +
          "Berenjena" + Berenjena + "\n" + "\n" +
          "Total: " + Total + " pesos"

         
        );
        break;
        
        case "3":{FormaDePago = prompt
        (
          "1.Pagar con efectivo\n" +
          "2.Pagar con tarjeta de credito (20% de recargo)" 
        )
        
      
        
        switch(FormaDePago)
        {
          case "1":
            alert("Usted a pagado " + Total + " pesos")
            break;

          case "2":
            alert
            ("Usted a pagado " + Total +  " $"+ " + " + Resultadoporcentaje() + " $ " + " 20% De recargo\n" +
            "El total es de " + TotalConPorcentaje() + " $ "
            )

            break;

        }
        break;

      }
    
          

        case "4":
          alert("Hasta luego " + Nombre)
          break;

          default:
            alert("Elija una opcion valida")
            break;
  }

}while(Opcion !=4)


}

Opciones();

