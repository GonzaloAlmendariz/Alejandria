---
en: judge leniency design, examiner design
simbolos: ["r", "s"]
alias: [evaluadores asignados al azar, diseño de jueces, instrumento por evaluador, diferencias de severidad, judge leniency design, examiner design, leniency instrument]
preguntas: ["¿Cómo se usa que unos evaluadores aprueban más que otros?", "¿Se puede medir el efecto de un subsidio que nadie sorteó?"]
respuesta: "Si los expedientes se reparten al azar entre evaluadores, comparar a los que aprueban mucho con los que aprueban poco muestra qué hace la aprobación."
formula: |
  $$\text{efecto}=\frac{\n{1}{r}}{\n{2}{s}}$$
  1 arriba | diferencia en el resultado
  2 abajo | diferencia en lo aprobado
  lee | el efecto es lo que cambia el resultado entre los dos evaluadores, dividido entre lo que cambia la parte aprobada.
figura: evaluador-azar
confunde:
  - [iv, "**\"Comparo a los aprobados con los rechazados y listo.\"** Es falso que eso mida el efecto. A los mejores proyectos los aprueba cualquiera. Aquí se comparan evaluadores, y cada uno recibió expedientes parecidos."]
  - [rd, "Allá decide un puntaje con un corte. Aquí decide una persona, y a cada expediente le tocó una distinta."]
---
## La idea
Un fondo entrega capital a pequeños negocios. Cada solicitud la revisa una sola persona, según el turno. Hay una evaluadora exigente que aprueba el 40 % y otra generosa que aprueba el 60 %.

**Nadie sorteó el dinero, pero sí quién lo decidía.** Las dos reciben solicitudes parecidas. A 20 de cada 100 negocios les cambió la suerte por la persona que les tocó. Si las solicitudes de la generosa venden más al año, esos 20 son la explicación.

**El efecto es de los casos dudosos.** Al negocio excelente lo aprueban las dos y al inviable lo rechazan las dos. Lo que se mide vale para los que están en el medio. Para decidir si conviene aprobar un poco más, esa es justo la gente que interesa.

**Hacen falta cuatro cosas:**

1. El reparto es como un sorteo, al menos dentro de cada oficina y mes.
1. Los evaluadores difieren de verdad en cuánto aprueban.
1. El evaluador solo influye por su decisión. Si además asesora mejor, ya hay otra vía.
1. A quien aprueba la exigente también lo aprobaría la generosa.

En la cuenta, $r$ es la diferencia en el resultado y $s$ la diferencia en la parte aprobada.

## Un ejemplo resuelto
Con datos inventados, ventas al año siguiente:

| Le tocó | Aprobados | Venta promedio |
|:--|--:|--:|
| Evaluadora generosa | 60 % | 52 000 |
| Evaluadora exigente | 40 % | 50 000 |

:::anota
$$\frac{\n{1}{52\,000-50\,000}}{\n{2}{0.60-0.40}}=\n{3}{10\,000}$$
1 arriba | 2000 soles, entre todos
2 abajo | solo a 20 de cada 100
3 arriba | lo que ganó cada uno
:::
El capital sube las ventas en 10 000 soles al año, en los negocios dudosos. Si se comparara a los aprobados con los rechazados, saldría más, porque los aprobados ya eran mejores.

**Un caso real.** En Estados Unidos se usó el revisor de patentes que le tocó a cada empresa: 32 514 primeras solicitudes. Se quería saber si obtener la patente lleva a pedir otras. La respuesta cambió con el método de cálculo, y un artículo de 2025 dedicado a este diseño explica por qué: con muchos evaluadores y pocos casos de cada uno, el método usual se acerca a la comparación simple y parece más preciso de lo que es.

:::nota El propio caso no cuenta
La tasa de cada evaluador se calcula **sin** el expediente que se analiza. Si no, su propia aprobación infla la tasa de quien lo aprobó.
:::

## Problemas
### Efecto en los casos dudosos
A unos jóvenes les tocó una consejera que deriva a capacitación al 55 % y a otros, una que deriva al 30 %. Un año después trabajan el 53 % y el 48 %. ¿En cuántos puntos sube el empleo la capacitación?
:::respuesta 20 0.1 puntos
Correcto. Vale para los jóvenes que una derivaría y la otra no.
:::
:::si 5
Es la diferencia entre todos. Solo 25 de cada 100 cambiaron de situación.
:::
:::si 1.25
Multiplicaste. Se divide entre 0.25.
:::
:::pista
5 puntos, entre la diferencia de derivaciones.
:::
:::solución
$(53-48)/(0.55-0.30)=20$.
:::
### Tasa sin el propio caso
Un evaluador vio 10 solicitudes y aprobó 6. Una de las aprobadas es la que estás analizando. ¿Qué parte aprobó, sin contarla?
:::respuesta 0.556 0.005
Correcto: 5 de 9.
:::
:::si 0.6
Todavía incluye el caso que analizas.
:::
:::si 0.5
Quitaste la aprobada de arriba y no de abajo. Quedan 9 solicitudes.
:::
:::pista
Quita uno arriba y uno abajo.
:::
:::solución
$5/9=0.556$. Con 200 casos por evaluador, el cambio casi no se nota. Con 10, sí.
:::
### Qué lo arruina
¿Cuál de estos hechos impide usar el diseño?
:::opciones
- Los proyectos grandes van siempre al evaluador con más experiencia :: Correcto. Los expedientes de cada uno ya no son parecidos, y la diferencia en ventas puede venir de ahí.
- Un evaluador aprueba mucho más que otro :: Eso es lo que hace falta. Si aprobaran lo mismo, no habría nada que comparar.
- El efecto solo vale para los casos dudosos :: Es un límite de lo que se concluye y hay que decirlo. No invalida el cálculo.
:::
:::pista
¿Cuál rompe el reparto al azar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si los evaluadores tienen criterios distintos,** y no solo distinta severidad, uno puede aprobar a quien el generoso rechaza. El promedio que sale es difícil de interpretar.
- **Con pocos casos por evaluador,** su tasa es puro azar y el resultado se acerca a la comparación simple. Hay estimadores que lo corrigen, y conviene pedirlos.
- **No dice nada de los casos claros.** El efecto en un proyecto excelente queda sin medir.

## Para el informe
:::anota
"Las solicitudes se reparten por turno entre evaluadores. {1:Donde tocó la evaluadora que más aprueba, las ventas son 2000 soles mayores}. Eso equivale a {2:10 000 soles por negocio financiado}, {3:en los casos que una aprueba y otra no}."
1 arriba | lo que se compara
2 abajo | dividido entre 0.20
3 abajo | para quiénes vale
:::

## Dónde leerlo
- Goldsmith-Pinkham, Hull y Kolesár, 2025, <a href="https://arxiv.org/html/2511.03572v2" target="_blank" rel="noreferrer">Leniency Designs: An Operator's Manual</a>, en inglés. Trae los supuestos, los errores frecuentes, las comprobaciones y el caso de las patentes.
