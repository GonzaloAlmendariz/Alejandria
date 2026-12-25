---
en: waste characterization study, per capita generation
simbolos: []
alias: [caracterización de residuos sólidos, generación per cápita, gpc, kilos de basura por persona, estudio de basura, waste characterization]
preguntas: ["¿Cuánta basura produce una persona al día?", "¿Cómo se hace un estudio de caracterización de residuos?"]
respuesta: "Se recoge y pesa la basura de hogares sorteados durante siete días, sin contar el primero. Los kilos se dividen entre los días y las personas."
formula: |
  $$g=\frac{\n{1}{q}}{\n{2}{7}\cdot\n{3}{k}}$$
  1 arriba | kilos que entregó el hogar en la semana
  2 abajo | los días que cuentan
  3 abajo | personas que viven ahí
  lee | los kilos de la semana, divididos entre siete días y entre las personas del hogar.
figura: residuos-hogar
confunde:
  - [razon, "**\"El promedio de los hogares sirve para calcular la basura del distrito.\"** Es falso si los hogares tienen distinto tamaño: ahí un hogar de uno pesa como uno de seis. En la otra ficha está la teoría de dividir dos totales. Aquí, su uso con la basura."]
---
## La idea
Un municipio necesita saber cuántos camiones comprar. Para eso hay que saber cuántos kilos se botan al día, y no se puede pesar la basura de todos. En el Perú este estudio tiene una guía del Ministerio del Ambiente.

**Cómo se hace:**

1. Se sortean viviendas. La guía da el número según el tamaño del distrito: 54 si tiene hasta 500 viviendas, y 119 si pasa de 10 000, con las de reserva incluidas.
1. Se entrega una bolsa con código cada día, se recoge la llena y se pesa.
1. **El primer día se bota y no se cuenta.** Trae basura de días anteriores.
1. Se pesan siete días, porque el domingo no se parece al martes.
1. De una parte se separa y se pesa cada tipo: restos de comida, plástico, papel.

**Los negocios van aparte.** Un restaurante o un mercado se sortean en otra lista y se calculan por local.

**Dos maneras de promediar.** La guía calcula el valor de cada hogar y saca el promedio de los hogares. Para multiplicar por la población conviene otra cuenta: todos los kilos entre todas las personas. Si los hogares chicos botan más por persona, en el primer promedio pesan de más.

## Un ejemplo resuelto
Son datos inventados. El hogar A tiene 4 personas y entregó 14 kilos en los siete días. El B tiene 1 persona y entregó 7.
:::anota
$$\text{A: }\frac{14}{7\cdot\n{1}{4}}=0.50\qquad\text{B: }\frac{7}{7\cdot\n{1}{1}}=1.00$$
1 abajo | personas de cada hogar
:::
- **Promedio de los hogares:** 0.75 kilos por persona al día.
- **Todos los kilos entre todas las personas:** $\frac{21}{7\cdot5}=0.60$.

**Para un distrito de 50 000 habitantes son 37.5 o 30 toneladas al día.** La segunda es la que corresponde a personas. Con dos hogares la distancia sale exagerada. Con una muestra real se calculan los dos y se comparan.

## Problemas
### Kilos por persona
Un hogar de 5 personas entregó 24.5 kilos en los siete días. ¿Cuántos kilos por persona al día son?
:::respuesta 0.7
Correcto.
:::
:::si 3.5
Son los kilos del hogar en un día. Falta dividir entre las personas.
:::
:::si 4.9
Son los kilos de cada persona en la semana.
:::
:::pista
Divide entre 7 y luego entre 5.
:::
:::solución
$$\frac{24.5}{7\cdot5}=0.7$$
:::
### Toneladas de un distrito
La generación es de 0.65 kilos por persona al día y viven 80 000 personas. ¿Cuántas toneladas al día salen de las casas?
:::respuesta 52
Correcto. Falta sumar los negocios, los mercados y las calles.
:::
:::si 52000
Son kilos. Una tonelada tiene 1000.
:::
:::si 123
Dividiste la población entre los kilos.
:::
:::pista
Multiplica y pasa a toneladas.
:::
:::solución
$$\frac{0.65\cdot80\,000}{1000}=52$$
:::
### Día sin bolsa
Una familia salió de viaje y dos días no entregó bolsa. ¿Cómo se anota?
:::opciones
- En blanco, y se divide entre los días que sí entregó :: Correcto. La guía pide al menos cuatro días válidos por vivienda. También se anota cuántas personas hubo.
- Con cero, y se divide entre siete :: Diría que producen poco. Botaron su basura en otra parte.
- Con el promedio de sus vecinos :: Se inventa un dato, y hace ver los hogares más parecidos de lo que son.
:::
:::pista
¿No botaron nada, o no se sabe cuánto botaron?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La gente cambia al saber que se pesa.** Algunos separan más, o dejan de botar ciertas cosas en la bolsa.
- **Parte de la basura no llega a la bolsa.** Restos que comen los animales, papel que se vende, lo que se quema.
- **El año tiene temporadas.** Un balneario en febrero no es el de julio.
- **Se quitan los hogares con valores altos.** La guía pide retirar los muy alejados. Una fiesta es real, y quitar solo lo alto baja el promedio. Se informa cuántos se quitaron.

## En R
```r
kilos <- c(14, 7); personas <- c(4, 1)
c(hogares = mean(kilos / (7 * personas)), personas = sum(kilos) / (7 * sum(personas)))   # 0.75 0.60
c(.75, .60) * 50000 / 1000                       # 37.5 30.0
c(24.5 / 35, .65 * 80000 / 1000)                 # 0.7 52.0
```

## Para el informe
:::anota
"Se pesó la basura de {1:119 viviendas sorteadas durante siete días, sin contar el primero}. Cada persona produce {2:0.60 kilos al día (kilos entre personas)}. {3:No incluye negocios ni mercados}."
1 arriba | cómo se midió
2 abajo | cuál de los dos promedios es
3 abajo | lo que falta sumar
:::

## Dónde leerlo
- <a href="https://faolex.fao.org/docs/pdf/per186738anx.pdf" target="_blank" rel="noreferrer">Guía del Ministerio del Ambiente</a>, abierta y en español. Tabla de viviendas, formatos y cuentas. Se leyó una parte.
- <a href="https://redrrss.minam.gob.pe/material/20150302182233.pdf" target="_blank" rel="noreferrer">Guía metodológica anterior</a>, abierta y en español. Cómo se separa la basura y cómo se mide su densidad.
