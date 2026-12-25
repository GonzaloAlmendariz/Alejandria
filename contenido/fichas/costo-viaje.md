---
en: travel cost method
simbolos: ["V", "b"]
alias: [costo de viaje, travel cost method, valor recreativo, valor de un parque, valoración ambiental, bien sin precio]
preguntas: ["¿Cuánto vale un parque que no cobra entrada?", "¿Cómo se valora un lugar natural?"]
respuesta: "Se mira cuánto gasta la gente en llegar a un lugar gratuito. Si desde más lejos van menos, se deduce cuánto pagarían y cuánto ganan con la visita."
formula: |
  $$\text{valor}=\frac{\n{1}{V}^2}{2\,\n{2}{b}}$$
  1 arriba | visitas de hoy
  2 abajo | visitas que se pierden por cada sol más
  lee | el valor es el cuadrado de las visitas, dividido entre dos veces las que se pierden por cada sol más.
figura: costo-viaje
confunde:
  - [disposicion-pagar, "**\"El valor del lugar es lo que gastan los visitantes en llegar.\"** Es falso. Ese gasto se lo llevan el bus y el restaurante. El valor es lo que habrían pagado por encima de eso."]
  - [estadia-visitantes, "Esa mide cuánto dinero dejan en la zona. Aquí se mide cuánto vale el lugar para quien lo visita."]
---
## La idea
Una laguna no cobra entrada. Un proyecto quiere protegerla y le preguntan cuánto vale. **Nadie paga por entrar, pero todos pagan por llegar:** pasaje, comida y horas de viaje.

Los que viven cerca van seguido. Los de lejos, poco. Esa diferencia dice cómo responderían las visitas si llegar costara más, y es lo mismo que una entrada.

Con encuestas a visitantes se obtienen dos datos:

- $V$ | **visitas** | las que hay hoy en un periodo |
- $b$ | **respuesta** | cuántas se pierden si llegar cuesta un sol más |

Si la relación es una recta, las visitas llegan a cero cuando el costo sube $V/b$ soles. Lo que la gente gana es el triángulo que queda: la mitad de $V$ por $V/b$. Es el [[excedente|excedente del consumidor]].

## Un ejemplo resuelto
Datos inventados. Una laguna recibe 1000 visitas al mes. Por cada sol más que cuesta llegar, las visitas bajan en 20.
:::anota
$$\frac{\n{1}{1000}^2}{2\cdot\n{2}{20}}=\n{3}{25\,000}$$
1 arriba | visitas al mes
2 abajo | bajan 20 por cada sol
3 arriba | soles al mes que ganan los visitantes
:::
Son 25 soles por visita. Es el promedio: a algunos les daría casi igual no ir, y otros habrían pagado 50.

En un estudio real en bosques y playas de Florida, con 263 encuestas completas, el valor fue de unos 74 dólares por persona y por día.

## Problemas
### Valor mensual de un parque
Un parque recibe 600 visitas al mes. Por cada sol más se pierden 15. ¿Cuántos soles al mes vale para sus visitantes?
:::respuesta 12000
Correcto.
:::
:::si 24000
Falta dividir entre dos: es un triángulo.
:::
:::si 9000
Multiplicaste las visitas por 15. Eso no mide valor.
:::
:::pista
$600^2$ entre el doble de 15.
:::
:::solución
$360\,000/30=12\,000$.
:::
### Valor por visita
Una playa recibe 800 visitas y pierde 10 por cada sol más. ¿Cuántos soles vale cada visita, en promedio?
:::respuesta 40
Correcto.
:::
:::si 80
Es lo que pagaría quien más la valora. El promedio es la mitad.
:::
:::si 32000
Es el valor de todas las visitas juntas.
:::
:::pista
Valor total entre visitas, o $V$ entre $2b$.
:::
:::solución
$800/(2\cdot10)=40$.
:::
### Viaje a varios sitios
La mitad de los encuestados llegó en un paquete que recorre cuatro lugares. ¿Qué se hace con su gasto?
:::opciones
- Repartirlo entre los lugares, o analizarlos aparte :: Correcto. Cargar todo el viaje a un solo sitio lo infla.
- Contarlo completo, porque sí llegaron :: No viajaron solo por ese lugar.
- Quitarlos y decir que nadie viene en paquete :: Se pueden analizar aparte, pero hay que decir que existen.
:::
:::pista
¿Habrían viajado igual si ese lugar no estuviera en el paquete?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la gente vive al lado,** casi no gasta en llegar y el método no ve su interés.
- **Si se encuesta solo en el lugar,** aparecen más los que van seguido. Hay que corregirlo: ve [[estadia-visitantes|estadía de visitantes]].
- **No incluye a quien no va.** Hay personas a las que les importa que la laguna exista aunque nunca la visiten. Para eso se pregunta la [[disposicion-pagar|disposición a pagar]].
- **El valor del tiempo pesa mucho.** Cambia el resultado y se muestra con más de uno.

## Para el informe
:::anota
"Las visitas valen 25 soles cada una {1:para quien las hace, aparte de lo que gasta en llegar}. {2:No incluye el valor del agua ni de los animales}."
1 arriba | qué mide
2 abajo | qué queda fuera
:::

## Dónde leerlo
- Universidad de Florida, <a href="https://edis.ifas.ufl.edu/pdffiles/UW/UW38600.pdf" target="_blank" rel="noreferrer">The travel cost method</a>, en inglés. Pasos, supuestos y el caso de Florida.
- Economics Network, <a href="https://economicsnetwork.ac.uk/archive/maths_worksheets/environmental_goods.pdf" target="_blank" rel="noreferrer">ejercicio por zonas</a>, en inglés. Cómo hacerlo con visitas agrupadas por distancia.
