---
en: contract modifications and cost overrun
simbolos: ["F", "M"]
alias: [adicionales de un contrato, adendas, prestaciones adicionales, cost overrun, ampliación de contrato, sobrecosto de obra]
preguntas: ["¿Cuánto costó al final el contrato?", "¿Por qué el más barato termina costando más?"]
respuesta: "Es lo que creció el contrato entre la firma y la liquidación. Se mira junto al precio ofrecido, porque una oferta muy baja puede recuperarse con adicionales."
formula: |
  $$\text{aumento}=\frac{\n{1}{F}-\n{2}{M}}{M}$$
  1 arriba | lo que se pagó al terminar
  2 arriba | lo que se firmó
  lee | el aumento es el costo final menos el contratado, entre el contratado.
figura: costo-final
confunde:
  - [casos-parecidos, "Usa los aumentos de obras ya terminadas para presupuestar la siguiente. Aquí se mide el de un contrato y se busca de dónde salió."]
  - [ahorro-compra, "**\"Se ahorró 10 % al contratar.\"** Es falso si después hubo adicionales por 15 %. El ahorro se calcula con lo pagado al final."]
---
## La idea
Una obra se adjudica en 900 mil soles y termina costando 1080. Entre la firma y la entrega aparecieron cosas que el plano no tenía. **El precio que ganó no es el que se pagó.**

$M$ es el monto firmado y $F$, el final, con todos los adicionales y descuentos.

Los contratos crecen por tres motivos:

- **El proyecto estaba incompleto.** El suelo era otro.
- **Alguien pidió más.** Cambió el encargo.
- **La oferta fue muy baja** y el contratista espera recuperar después.

En obras de carreteras de California, un estudio calculó que los cambios de contrato cuestan cerca de 10 % de la oferta ganadora. Los postores ya lo saben y lo cobran desde el inicio.

## Un ejemplo resuelto
Tres ofertas para la misma obra, en miles de soles, y lo que la entidad vio en contratos anteriores de cada empresa. Datos inventados:

| Empresa | Oferta | Aumento usual | Costo final esperado |
|---|---|---|---|
| A | 900 | 20 % | 1080 |
| B | 980 | 5 % | 1029 |
| C | 1050 | 2 % | 1071 |

Para la empresa A:
:::anota
$$\frac{\n{1}{1080}-\n{2}{900}}{900}=0.20$$
1 arriba | lo pagado al terminar
2 arriba | lo firmado
:::
**La más barata al firmar es la más cara al terminar.** La diferencia está en cómo cumplió antes.

## Problemas
### Un servicio
Un contrato de 200 mil soles tuvo dos adicionales, de 18 y 14 mil, y una reducción de 8. ¿Cuánto aumentó, en porcentaje?
:::respuesta 12
Correcto.
:::
:::si 16
Olvidaste la reducción.
:::
:::si 20
Sumaste la reducción en lugar de restarla.
:::
:::pista
Suma los adicionales y resta la reducción.
:::
:::solución
$(18+14-8)/200=12\,\%$.
:::
### Cuánto queda
La ley permite adicionales de hasta 25 % del contrato original en servicios. Un contrato de 120 mil soles ya tuvo uno de 22 mil. ¿Cuántos miles más se pueden agregar?
:::respuesta 8
Correcto.
:::
:::si 30
Es el máximo total. Ya se usó una parte.
:::
:::si 13.5
Tomaste el 25 % del monto ya aumentado. Se calcula sobre el original.
:::
:::pista
Calcula el máximo y resta lo usado.
:::
:::solución
$0.25\cdot120=30$, y $30-22=8$.
:::
### Promedio de una entidad
Los contratos de una entidad aumentan 6 % en promedio. Casi todos aumentan cero y cuatro aumentan más de 40 %. ¿Qué se informa?
:::opciones
- Cuántos aumentaron y los cuatro casos :: Correcto. El promedio describe un contrato que no existe.
- El 6 % :: Hace creer que todos crecen un poco.
- Que no hay problema, porque casi todos aumentan cero :: Esos cuatro pueden concentrar el dinero.
:::
:::pista
¿Hay algún contrato que aumente 6 %?
:::
:::solución
La primera. Se leen esos cuatro expedientes.
:::

## Cuándo no vale
- **Contratos sin terminar.** Todavía pueden crecer. Se comparan solo los liquidados.
- **Inflación en obras largas.** Un reajuste pactado no es un adicional.
- **Aumentos buenos.** Ampliar un servicio que funciona también sube el monto.

## Para el informe
:::anota
"La obra se contrató en 900 mil soles y {1:se liquidó en 1080 mil, 20 % más}. {2:Dos tercios del aumento se deben a un estudio de suelos incompleto}."
1 arriba | firma y final
2 abajo | la causa, para la próxima
:::

## Dónde leerlo
- Bajari, Houghton y Tadelis (2014), <a href="https://nber.org/papers/w12051" target="_blank" rel="noreferrer">Bidding for Incomplete Contracts</a>, en inglés. El caso de las carreteras. Se leyó el resumen de la versión de trabajo.
- <a href="https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/32069-TXM.pdf" target="_blank" rel="noreferrer">Ley 32069</a>, artículo 64: máximos de los adicionales, distintos para servicios y para obras.
