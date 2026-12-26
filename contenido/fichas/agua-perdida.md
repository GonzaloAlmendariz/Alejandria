---
en: non-revenue water
simbolos: ["Q", "F"]
alias: [agua no facturada, ANF, pérdidas de agua, SUNASS, EPS, Sedapal, fugas de agua]
preguntas: ["¿Qué es el agua no facturada?", "¿Cuánta agua se pierde en el Perú?"]
respuesta: "Es la parte del agua producida que no llega a ningún recibo: fugas, medidores malos y conexiones sin registro. En el Perú es cerca de 38 de cada 100 litros."
formula: |
  $$\text{no facturada}=1-\frac{\n{1}{F}}{\n{2}{Q}}$$
  1 arriba | agua facturada: la que está en los recibos
  2 abajo | agua que se produjo
  lee | el agua no facturada es uno menos la parte del agua producida que se facturó.
figura: agua-perdida
confunde:
  - [agua-segura, "**\"El 38 % del agua se pierde por tubos rotos.\"** Es falso. Una parte llega a una casa y alguien la usa. Lo que falla ahí es el medidor o el registro."]
---
## La idea
Una empresa de agua trata cien litros y pone sesenta y dos en sus recibos. ¿Dónde están los otros treinta y ocho? Hay **dos caminos distintos:**

- **Se escapan.** Tuberías viejas, roturas, tanques que rebalsan.
- **Se usan y no se facturan.** Medidores que marcan de menos, casas sin medidor, conexiones clandestinas.

La diferencia importa para el proyecto. Lo primero se arregla con obras. Lo segundo, con medidores y catastro, que cuestan menos.

A fines de 2025 la SUNASS informaba **38.5 %** en el país, con enormes distancias entre empresas: 33.3 % en Sedapal y 69.9 % en Tumbes.

**Facturar no es cobrar.** Un recibo emitido y sin pagar cuenta como facturado. Cobrar deudas atrasadas ayuda a la empresa y no mueve este indicador.

**Un truco del porcentaje.** Si una ciudad pasa de 24 a 8 horas de servicio, los tubos están vacíos más tiempo y se pierde menos. El indicador mejora y la gente está peor. Por eso se mira siempre junto con las **horas de servicio.**

## Un ejemplo resuelto
Una empresa inventada produce 10 millones de metros cúbicos al año y factura 6.15:
:::anota
$$1-\frac{\n{1}{6.15}}{\n{2}{10}}=\n{3}{0.385}$$
1 arriba | suma de los recibos
2 abajo | lo que salió de la planta
3 arriba | 38.5 %
:::
Son 3.85 millones sin facturar. **¿Cuánto vale recuperarlos?** Depende del camino. Una fuga cerrada ahorra lo que cuesta producir, supongamos 1 sol por metro cúbico. Un medidor nuevo hace facturar la tarifa, supongamos 3 soles.

## Problemas
### Agua de una ciudad
Una planta produce 800 mil metros cúbicos al mes y se facturan 520 mil. ¿Qué porcentaje no se factura?
:::respuesta 35
Correcto.
:::
:::si 65
Es lo que sí se factura.
:::
:::pista
Primero, ¿qué parte se factura?
:::
:::solución
$1-520/800=0.35$.
:::
### Meta de diez puntos
Una empresa produce 500 mil metros cúbicos y baja el agua no facturada de 40 a 30 %. ¿Cuántos miles de metros cúbicos más factura?
:::respuesta 50
Correcto.
:::
:::si 10
Son los puntos de mejora. Falta aplicarlos a lo producido.
:::
:::si 150
Es lo que todavía no factura.
:::
:::pista
¿Cuánto es 10 % de lo producido?
:::
:::solución
$500\cdot(0.40-0.30)=50$ mil.
:::
### Mejora sospechosa
El agua no facturada baja de 45 a 36 % en un año sin obras ni medidores nuevos. ¿Qué se revisa primero?
:::opciones
- Las horas de servicio y la forma de medir lo producido :: Correcto. Menos horas o un medidor dañado en la planta bajan el porcentaje sin mejorar nada.
- Quién fue el gerente :: Puede ser mérito suyo, pero antes hay que ver cómo salió la cifra.
- Nada, la cifra ya bajó :: Bajó la cifra. Falta saber si bajó la pérdida.
:::
:::pista
¿Qué más mueve ese porcentaje?
:::
:::solución
La primera. Se pide la serie de agua producida, de horas de servicio y de conexiones con medidor.
:::

## Cuándo no vale
- **Si no se mide lo que sale de la planta.** Muchas empresas lo estiman, y el porcentaje hereda ese error.
- **Para comparar empresas.** Una con conexiones muy separadas tiene más tubo por cliente. Ayuda ver los litros perdidos por conexión.
- **Conexiones sin medidor.** Se les factura un consumo supuesto, y eso cuenta como facturado.

## Para el informe
:::anota
"El agua no facturada es {1:38.5 % de la producida}. {2:Incluye fugas y agua que se usa sin facturarse}, y no se conoce cuánto es cada parte."
1 arriba | la base del porcentaje
2 abajo | evita leerlo como "fugas"
:::

## Dónde leerlo
- Expreso, con datos de la SUNASS, <a href="https://www.expreso.com.pe/economia/perdidas-de-agua-superan-s-1800-millones-sunass-da-a-conocer-que-monto-es-por-lo-no-cobrado-sedapal-noticia/1237914/" target="_blank" rel="noreferrer">pérdidas de agua</a>, noviembre de 2025.
- Gestión, <a href="https://gestion.pe/economia/empresas-de-agua-y-desague-las-aprobadas-y-jaladas-en-cuatro-indicadores-eps-sunass-noticia/" target="_blank" rel="noreferrer">empresas de agua en cuatro indicadores</a>. Trae también las horas de servicio.
