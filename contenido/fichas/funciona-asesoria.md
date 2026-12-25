---
en: what works, business consulting
simbolos: ["g", "C"]
alias: [qué funciona con empresas, asesoría a empresas, consultoría de gestión, prácticas de gestión, sirve contratar una consultora, management consulting, management practices, business training]
preguntas: ["¿Sirve contratar una consultora?", "¿Cuánto dura lo que deja una asesoría?"]
respuesta: "En un experimento con fábricas de la India, cinco meses de asesoría intensa subieron la productividad 17 %. Nueve años después seguía buena parte de los cambios."
formula: |
  $$\text{retorno}=\frac{\n{1}{g}}{\n{2}{C}}$$
  1 arriba | lo que se gana de más en un año
  2 abajo | lo que cuesta la asesoría
  lee | el retorno es la ganancia de un año entre el costo de la asesoría.
figura: funciona-asesoria
confunde:
  - [diagnostico-organizacion, "Esa dice cómo encontrar qué falla. Aquí el grupo de comparación recibió solo eso, un diagnóstico, y mejoró menos."]
  - [regresion-media, "**\"Llamaron a la consultora en su peor año y al siguiente mejoraron.\"** Es falso que eso pruebe algo. Después de un año muy malo suele venir uno mejor. La otra ficha explica por qué."]
---
## La idea
A una consultora le preguntan si lo suyo sirve. Las cartas de clientes contentos no lo contestan: quien contrata ya quería cambiar.

**Un equipo lo sorteó.** Fueron 28 fábricas textiles de 17 empresas cerca de Mumbai. Todas recibieron un mes de diagnóstico. A un grupo, elegido al azar, la consultora lo acompañó cuatro meses más para aplicar 38 prácticas sencillas: ordenar el almacén, anotar las fallas de las máquinas, revisar los datos cada día.

| En las fábricas acompañadas | Frente a las demás |
|:--|--:|
| Productividad | +17 % |
| Ganancia al año, por fábrica | +325 000 dólares |
| Precio de mercado de la asesoría | 250 000 dólares |

**¿Por qué no lo hacían antes?** Muchos dueños no conocían esas prácticas o creían que no convenían. Faltaba información, más que dinero.

**¿Dura?** Volvieron unos nueve años después de empezar. Las fábricas acompañadas habían perdido el 40 % de lo que avanzaron, y seguían unos 20 puntos por delante en prácticas. La causa principal de abandono fue el cambio de jefe de planta.

La cuenta que cierra un contrato usa $g$, la ganancia de más en un año, y $C$, el costo.

## Un ejemplo resuelto
:::anota
$$\frac{\n{1}{325\,000}}{\n{2}{250\,000}}=1.3$$
1 arriba | ganancia de un año
2 abajo | precio de la asesoría
:::
Cada dólar devuelve 1.3 en el primer año.

**Lo que esto deja para una propuesta:**

1. **El diagnóstico solo rinde menos.** La diferencia salió de los cuatro meses de acompañamiento.
2. **Pocas prácticas, revisadas a diario.** Nada de lo que se aplicó era nuevo ni caro.
3. **Se prepara el relevo.** Si el jefe de planta se va, que quede escrito y haya otra persona que lo sepa.

## Problemas
### Retorno en un año
Una asesoría cuesta 80 000 soles y la empresa gana 60 000 más al año. ¿Cuál es el retorno del primer año?
:::respuesta 0.75
Correcto. Se recupera en un año y cuatro meses.
:::
:::si 1.33
Es la división al revés: los años que tarda en recuperarse.
:::
:::si -20000
Es la diferencia en soles. El retorno es una división.
:::
:::pista
$g/C$.
:::
:::solución
$60\,000/80\,000=0.75$.
:::
### Lo que queda
Las empresas asesoradas pasaron de 0.30 a 0.60 en prácticas. Años después están en 0.48. ¿Qué parte del avance se conserva?
:::respuesta 0.6
Correcto.
:::
:::si 0.8
Dividiste los niveles. Ya tenían 0.30 antes de empezar.
:::
:::si 0.4
Esa es la parte que se perdió.
:::
:::pista
El avance fue de 0.30. ¿Cuánto queda por encima del inicio?
:::
:::solución
$(0.48-0.30)/(0.60-0.30)=0.6$.
:::
### Una carta de recomendación
Una consultora muestra que sus 30 clientes crecieron 12 % en un año. ¿Qué falta para saber si fue por ella?
:::opciones
- Cuánto crecieron empresas parecidas que también querían asesoría y no la tuvieron :: Correcto. Quien contrata suele tener planes de crecer.
- Más clientes en la muestra :: Con 300 el problema es el mismo.
- Preguntar a los clientes si quedaron conformes :: Dice si les gustó.
:::
:::pista
¿Habrían crecido igual?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Son 17 empresas.** Los autores avisan que el azar pudo influir.
- **Eran fábricas grandes y mal organizadas.** En un negocio de tres personas hay menos que ordenar.
- **Fue una asesoría intensa,** de casi 800 horas por fábrica. Un taller de dos días es otra cosa.
- **La productividad de nueve años después no se midió directamente,** se calculó con los telares por trabajador.

## Para el informe
:::anota
"Hay {1:un experimento} donde acompañar a fábricas durante meses {2:subió la productividad 17 %}. {3:El diagnóstico por sí solo rindió menos}, así que proponemos cuatro meses de acompañamiento."
1 arriba | uno, y se dice
2 abajo | contra un grupo elegido al azar
3 abajo | por qué la propuesta es así
:::

## Dónde leerlo
- Bloom y otros, <a href="https://are.berkeley.edu/~aprajit/DMM.pdf" target="_blank" rel="noreferrer">Does Management Matter?</a>, en inglés. El experimento.
- Bloom y otros, 2018, <a href="https://www.nber.org/papers/w24249.pdf" target="_blank" rel="noreferrer">qué quedó nueve años después</a>, en inglés.
