---
en: performance indicators
simbolos: []
alias: [indicador, indicadores, indicador de desempeño, ficha técnica del indicador, meta, cobertura, SMART, performance indicator, KPI, eficacia, eficiencia, calidad, economía]
preguntas: ["¿Cómo elijo un buen indicador?", "¿Sobre qué total calculo la cobertura?", "¿Cómo digo cuánto se avanzó hacia la meta?"]
respuesta: "Es una medida que muestra si algo cambió. Necesita decir qué cuenta, sobre qué total, de dónde sale y cada cuánto se calcula."
formula: |
  $$\text{cobertura}=\frac{\n{1}{\text{personas atendidas}}}{\n{2}{\text{personas que lo necesitan}}}$$
  1 arriba | lo que el programa ya cuenta
  2 abajo | hay que estimarlo: casi nunca está en sus registros
  lee | las personas atendidas, divididas entre las que lo necesitan.
figura: indicadores
confunde:
  - [validez, "**\"Si el indicador subió, el programa funcionó.\"** Es falso. Pudo subir por otra causa, o porque cambió el total entre el que se divide. La validez pregunta si la medida representa el concepto, y es otra revisión."]
---
## La idea
Un programa informa "95 % de cobertura". Atendió a 1900 personas de las 2000 que se había propuesto. En el distrito lo necesitan 8000. Con ese total, la cobertura es de 24 %. Los dos números están bien calculados y responden preguntas distintas.

Un indicador se entiende cuando dice:
- **Qué se cuenta**, sin dejar dudas. "Atendida" puede ser una visita o el tratamiento completo.
- **Sobre qué total**, con la fuente de ese total.
- **De dónde sale** el dato y quién lo recoge.
- **Cada cuánto** se calcula y a qué fecha corresponde.
- **Qué no mide.** Esa línea evita que otro lo use mal.

Todo eso va en una hoja, la **ficha técnica del indicador**.

**Nivel que mide.** De **producto**: si se entregó el servicio. De **resultado**: si cambió algo en la gente. Un programa puede cumplir todos los de producto y ninguno de resultado.

**Aspecto que mide.** En el presupuesto por resultados del Perú se usan cuatro: **eficacia**, cuánto se cumplió; **eficiencia**, cuánto costó cada unidad; **calidad**, cómo fue el servicio, y **economía**, cómo se administró el dinero.

## Un ejemplo resuelto
Al inicio, el 40 % de los niños tenía sus controles al día. La meta es 60 % y hoy va en 52 %. ¿Cuánto se avanzó?
:::anota
$$\text{avance}=\frac{\n{1}{52-40}}{\n{2}{60-40}}=\n{3}{0.6}$$
1 arriba | lo que ya subió
2 abajo | lo que tenía que subir
3 arriba | el 60 % del camino
:::
Si se divide 52 entre 60 sale 87 %, y parece casi cumplido. Esa cuenta le atribuye al programa los 40 puntos que ya existían. Un programa que no hizo nada tendría 67 % de avance desde el primer día.

## Problemas
### Avance hacia una meta
La deserción escolar era de 12 % y la meta es 6 %. Hoy es de 9 %. ¿Qué porcentaje del camino se recorrió?
:::respuesta 50 %
Correcto: bajó 3 de los 6 puntos previstos.
:::
:::si 66.7
Dividiste la meta entre el valor de hoy. Falta descontar dónde se empezó.
:::
:::si 25
Bajó 3 puntos sobre 12. El camino por recorrer era de 6.
:::
:::pista
¿Cuántos puntos tenía que bajar y cuántos bajó?
:::
:::solución
$(12-9)/(12-6)=3/6=0.5$. La misma cuenta sirve cuando la meta es bajar.
:::
### Total que cambia
Una posta tiene 300 gestantes registradas y 240 con controles completos: 80 %. Llega una campaña que registra a 100 gestantes que nunca habían ido. De ellas, 40 completan sus controles. ¿Cuál es ahora el porcentaje?
:::respuesta 70 %
Correcto: 280 de 400.
:::
:::si 60 sin-pesos
Promediaste 80 % y 40 %. Los grupos no tienen el mismo tamaño.
:::
:::si 93.3
Sumaste las 40 arriba y no agregaste las 100 abajo.
:::
:::pista
Suma las gestantes con controles completos y, por separado, todas las registradas.
:::
:::solución
$(240+40)/(300+100)=280/400=0.7$. El indicador bajó 10 puntos y 40 gestantes más tienen sus controles completos. Por eso el informe muestra también el numerador y el denominador.
:::
### Indicador de resultado
Un programa busca que los jóvenes consigan empleo formal. ¿Cuál es un indicador de resultado?
:::opciones
- Jóvenes con contrato seis meses después, sobre el total que empezó el curso :: Correcto. Mide un cambio en ellos, fija el momento y divide entre todos los que empezaron.
- Número de cursos dictados :: Es de producto: dice qué se entregó.
- Jóvenes con contrato, sobre los que terminaron el curso :: Mide empleo, pero deja fuera a quienes abandonaron. El porcentaje sale más alto cuanta más gente deserta.
:::
:::pista
Busca un cambio en los jóvenes. Después revisa entre quiénes se divide.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un indicador rápido no siempre reemplaza al final.** Solo sirve si todo el efecto pasa por él: ve [[resultado-sustituto|resultado sustituto]].
- **Un indicador que se premia deja de medir bien.** Si se paga por alumno aprobado, se aprueba a más alumnos. Conviene vigilar otro que no se premie.
- **Muchos indicadores se recogen mal.** Es preferible tener cinco que alguien usa para decidir.
- **Un promedio esconde a quién no llega.** Se informa también por zona, sexo y nivel de pobreza, si la muestra [[publicable|alcanza para cada grupo]].

## En R
```r
avance <- function(inicio, hoy, meta) (hoy - inicio) / (meta - inicio)
avance(40, 52, 60)      # 0.6
avance(12, 9, 6)        # 0.5, cuando la meta es bajar
```

## Para el informe
:::anota
"El programa atendió a 1900 personas, el {1:95 % de su meta}. Equivalen al {2:24 % de las 8000 que lo necesitan}, según el censo de salud del distrito."
1 arriba | lo que se propuso
2 abajo | lo que hace falta, con su fuente
:::

## Dónde leerlo
- Ministerio de Economía y Finanzas, <a href="https://www.mef.gob.pe/contenidos/presu_publ/ppr/guia_seguimiento_pp.pdf" target="_blank" rel="noreferrer">guía de seguimiento de los programas presupuestales</a>, con el modelo de ficha técnica.
- La evaluación de impacto en la práctica, capítulo 2, sobre la selección de indicadores.
