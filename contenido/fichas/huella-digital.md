---
en: digital trace data, mobile phone data, big data
simbolos: [V, m, c]
alias: [datos de celulares, datos de operadoras, big data, huella digital, búsquedas en internet, google flu trends, digital trace data, contar gente con antenas]
preguntas: ["¿Sirven los datos de celulares para contar gente?", "¿Qué pasó con el índice de gripe de Google?"]
respuesta: "Una antena o un buscador ve a sus usuarios, y no a toda la gente. Para llegar al total hay que saber qué parte son, y esa parte cambia."
formula: |
  $$\hat N=\frac{\n{1}{V}}{\n{2}{m}\cdot\n{3}{c}}$$
  1 arriba | aparatos que vio la antena
  2 abajo | parte del mercado de esa empresa
  3 arriba | parte de la gente con celular
  lee | los aparatos vistos, divididos entre la parte del mercado y la parte de la gente que tiene celular.
figura: huella-digital
confunde:
  - [mal-elegidos, "**\"Son millones de datos, así que no hay error.\"** Es falso. El error viene de quién falta. En la otra ficha la gente decide contestar. Aquí nadie contestó nada: son rastros de otra actividad, y dependen de cómo funciona el aparato o la página."]
---
## La idea
Una operadora ve 3000 celulares en una feria. Nadie tuvo que contar a la gente. ¿Cuántos fueron?

**Hay que pasar de aparatos a personas.** Esa empresa tiene el 30 % del mercado. De cada 100 asistentes, 80 llevan celular. Entonces 3000 es $0.30\cdot0.80=24$ % de la gente.

**Lo bueno:** llega cada hora, por zona, y sin preguntar.

**Lo que hay que vigilar:**
- **Quién no está.** Niños, ancianos, quien no tiene celular. En la sierra, esa empresa puede tener otra parte del mercado.
- **Qué cambia.** Si la empresa gana clientes, parece que hay más gente.
- **Para qué se creó.** Los datos sirven para cobrar llamadas, y no para contar.

**La historia más conocida.** Un índice estimaba la gripe con las búsquedas en Google. Entre agosto de 2011 y setiembre de 2013 dio una cifra demasiado alta en **100 de 108 semanas**. El buscador había cambiado, y la gente buscaba de otra manera. Usar el dato oficial de semanas atrás daba menos error. Lo que mejor funcionó fue **combinar los dos**.

## Un ejemplo resuelto
Son datos inventados:
:::anota
$$\hat N=\frac{\n{1}{3000}}{\n{2}{0.30}\cdot\n{3}{0.80}}=12\,500$$
1 arriba | celulares vistos
2 abajo | mercado
3 abajo | llevan celular
:::
**¿Cuánto importa cada supuesto?** Si a la feria va gente joven y lleva celular el 95 %, son 10 526. Si la empresa domina ese barrio con el 40 %, son 9375.

**Cómo se comprueba.** Se cuenta a mano una entrada durante dos horas, o se pregunta a 200 asistentes si llevan celular y de qué empresa. Una encuesta pequeña arregla un dato enorme.

## Problemas
### Asistentes a una feria
Una antena vio 1800 celulares de una empresa que tiene el 25 % del mercado. El 90 % de los asistentes lleva celular. ¿Cuántas personas había?
:::respuesta 8000
Correcto.
:::
:::si 7200
Falta la gente que no lleva celular.
:::
:::si 2000
Falta la gente de las otras empresas.
:::
:::si 405
Multiplicaste. Lo que se ve es una parte, así que el total es mayor.
:::
:::pista
$0.25\cdot0.90=0.225$.
:::
:::solución
$$\frac{1800}{0.225}=8000$$
:::
### Crecimiento que no ocurrió
Va la misma gente que el año pasado. La empresa pasó del 30 % al 36 % del mercado. Si se sigue usando 30 %, ¿qué porcentaje de crecimiento muestran los datos?
:::respuesta 20 %
Correcto. Nadie nuevo fue.
:::
:::si 6
Restaste los dos porcentajes. El crecimiento se mide sobre 30.
:::
:::pista
$36/30$.
:::
:::solución
$$\frac{0.36}{0.30}-1=0.20$$
:::
### Búsquedas y desempleo
Las búsquedas de "trabajo" subieron el doble en abril. ¿Qué se puede decir del desempleo?
:::opciones
- Nada, hasta ver si antes subían juntas y si el buscador cambió :: Correcto. Se compara con la encuesta de empleo de varios años. Una feria laboral en las noticias también sube las búsquedas.
- Que subió al doble :: Se busca trabajo por muchas razones, también teniendo uno.
- Que el buscador es más rápido que la encuesta y hay que usarlo :: Rápido, sí. Sirve como aviso, junto a la encuesta.
:::
:::pista
¿Qué otra cosa puede mover las búsquedas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La parte que se ve cambia con el tiempo.** Cada cambio de tarifa, de aplicación o de algoritmo mueve la serie.
- **Un aparato no es una persona.** Hay quien lleva dos, y relojes que cuentan como celulares.
- **Se quiere saber de los más pobres.** Suelen ser los que menos aparecen.
- **Se puede reconocer a alguien.** Un recorrido diario identifica a una persona aunque no tenga nombre. Se piden conteos por zona, y nunca recorridos.

## En R
```r
gente <- function(V, m, c) V / (m * c)
round(c(gente(3000, .30, .80), gente(3000, .30, .95), gente(3000, .40, .80), gente(1800, .25, .90)))    # 12500 10526 9375 8000
100 * (.36 / .30 - 1)                   # 20
```

## Para el informe
:::anota
"Se estiman {1:12 500 asistentes} a partir de 3000 celulares. Se supuso que {2:la operadora tiene el 30 % del mercado y que el 80 % lleva celular}. {3:Según esos supuestos, la cifra va de 9400 a 12 500}."
1 arriba | es una estimación
2 abajo | los supuestos
3 abajo | cuánto cambia con ellos
:::

## Dónde leerlo
- <a href="https://liutiantian233.github.io/research/the_parable_of_google_flu_traps_in_big_data_analysis.pdf" target="_blank" rel="noreferrer">Lazer, Kennedy, King y Vespignani (2014)</a>, abierto y en inglés. Qué falló en el índice de gripe.
- <a href="https://www.flowminder.org/resources/publications-reports/academic-papers-publications/the-impact-of-biases-in-mobile-phone-ownership-on-estimates-of-human-mobility" target="_blank" rel="noreferrer">Un estudio con celulares en Kenia</a>, resumen abierto y en inglés. Ahí, las medidas de movimiento cambiaron poco pese a que no todos tenían celular.
