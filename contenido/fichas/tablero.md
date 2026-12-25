---
en: dashboard
alias: [tablero de indicadores, tablero de control, dashboard, semáforo, panel de indicadores, reporte mensual, cuadro de mando]
preguntas: ["¿Qué pongo en un tablero de indicadores?", "¿Por qué nadie usa el tablero?"]
respuesta: "Es una sola pantalla con lo que alguien necesita ver para decidir. Cada número lleva con qué compararlo: su meta, su historia o sus pares."
figura: tablero
confunde:
  - [grafico, "Allí se elige la forma de un gráfico. Aquí, qué números van juntos en una pantalla y con qué se comparan."]
  - [grafico-control, "**\"El rojo dice que algo va mal y el verde, que va bien.\"** Es falso si el color solo compara con la meta. Un indicador puede pasar de verde a rojo por azar. El gráfico de control separa el azar del cambio."]
---
## La idea
"Cobertura: 71 %." ¿Es bueno? Nadie puede saberlo. Falta con qué comparar.

Un **tablero** (*dashboard*) sirve cuando una persona concreta lo mira y decide algo. Antes de dibujarlo se contesta: **quién** lo mirará, **cada cuánto** y **qué puede hacer** si un número está mal.

**Cada número necesita al menos una compañía:**

| Compañía | Qué responde |
|:--|:--|
| Su meta | ¿Cuánto falta? |
| Su historia, doce meses o más | ¿Va mejor o es lo de siempre? |
| Lugares parecidos | ¿Es un problema de aquí o de todos? |
| Cuántos casos hay detrás | ¿Le creo? |

**Reglas que casi siempre ayudan:**

1. **Una sola pantalla.** Si hay que bajar, lo de abajo no se ve.
1. **Entre cinco y nueve indicadores.** Lo demás va en otra página, para quien quiera buscar.
1. **Gris para lo normal y un color para lo que pide atención.** Si todo tiene color, nada llama.
1. **Sin velocímetros ni adornos.** Ocupan mucho y dicen un número.
1. **Fecha y fuente** a la vista. Un dato de hace seis meses que parece de hoy es un error.

## Un ejemplo resuelto
El tablero de una región dice "cobertura: 70 %", el promedio de sus dos distritos:

| Distrito | Niños | Cobertura |
|:--|--:|--:|
| A | 1000 | 90 % |
| B | 4000 | 50 % |

El promedio de los dos porcentajes es 70 %. La cobertura de la región es otra:
:::anota
$$\frac{\n{1}{900+2000}}{\n{2}{1000+4000}}=\n{3}{58\,\%}$$
1 arriba | niños con cobertura en cada distrito
2 abajo | todos los niños
3 arriba | 12 puntos menos
:::
El distrito grande pesa cuatro veces más. En un tablero este error es frecuente, porque la herramienta promedia sola las filas que tiene.

## Problemas
### El total de dos centros
Un centro atiende a 200 personas y el 80 % queda satisfecho. Otro atiende a 800 y el 60 %. ¿Qué parte del total quedó satisfecha?
:::respuesta 0.64
Correcto.
:::
:::si 0.7
Promediaste los dos porcentajes como si los centros fueran del mismo tamaño.
:::
:::si 0.76
Intercambiaste los pesos de los centros.
:::
:::pista
¿Cuántas personas satisfechas hay en cada centro?
:::
:::solución
$(160+480)/1000=0.64$.
:::
### Un semáforo que salta
Un indicador se pinta verde si llega a 65 % y rojo si no. En doce meses estuvo entre 60 y 67 y cambió de color siete veces. ¿Qué cambias?
:::opciones
- Mostrar los doce meses con sus límites en lugar del semáforo :: Correcto. Se ve que el proceso es el mismo todo el año, y que la meta se alcanza a veces.
- Bajar la meta a 60 para que esté siempre verde :: El tablero se calma y el servicio sigue igual.
- Agregar un color amarillo entre 62 y 65 :: Saltará entre tres colores en lugar de dos.
:::
:::pista
¿Qué cambió en el servicio las siete veces?
:::
:::solución
La primera.
:::
### Cuarenta indicadores
Un director pide un tablero con los 40 indicadores del programa. ¿Qué preguntas primero?
:::opciones
- Qué decidió el mes pasado y con qué números :: Correcto. Con eso se eligen los pocos que van en la pantalla principal.
- Qué colores prefiere :: Es lo último.
- Si quiere un velocímetro o una barra por indicador :: Con 40, ninguna forma ayuda.
:::
:::pista
Un indicador que no cambia ninguna decisión puede ir en otra página.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un tablero no explica.** Dice dónde mirar. El porqué sale de conversar, visitar o analizar.
- **Si el dato llega tarde,** un tablero que se actualiza cada minuto muestra cada minuto lo mismo.
- **Comparar lugares sin ajustar** castiga al que atiende casos más difíciles. Y en lugares chicos, los extremos son [[distritos-chicos|puro azar]].
- **Un solo cociente por lugar** deja fuera lo demás que hace. Con varios productos se usa la [[comparar-centros|comparación entre centros]].

## Para el informe
:::anota
"{1:Cobertura de setiembre: 58 %} (meta: 65 %). {2:En los últimos doce meses estuvo entre 55 y 61 %}. El distrito B, {3:con cuatro de cada cinco niños}, explica casi toda la distancia."
1 arriba | el número con su fecha y su meta
2 abajo | su historia
3 abajo | dónde mirar
:::

## Dónde leerlo
- Stephen Few, <a href="https://blogs.ischool.berkeley.edu/i247s13/files/2013/02/WhyMostDashboardsFail.pdf" target="_blank" rel="noreferrer">Why Most Dashboards Fail</a>, corto y en inglés. Explica por qué una sola pantalla y para qué sirve el color.
