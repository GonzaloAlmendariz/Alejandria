---
en: budget execution rate
simbolos: ["D", "M"]
alias: [ejecución presupuestal, avance del gasto, PIA, PIM, devengado, budget execution, consulta amigable]
preguntas: ["¿Qué porcentaje del presupuesto se gastó?", "¿Qué diferencia hay entre PIA, PIM y devengado?"]
respuesta: "Es lo que ya se debe pagar por bienes y servicios recibidos, entre el presupuesto vigente. Dice cuánto se gastó, no si sirvió."
formula: |
  $$\text{avance}=\frac{\n{1}{D}}{\n{2}{M}}$$
  1 arriba | devengado: gasto con la obligación de pago registrada
  2 abajo | presupuesto vigente, el PIM
  lee | el avance es el devengado entre el presupuesto institucional modificado.
figura: avance-presupuesto
confunde:
  - [evaluacion-publica, "Mira si el programa consigue lo que busca. El avance solo mira el gasto. Gastar 95 % no es cumplir 95 % de la meta: se puede gastar todo y atender a la mitad."]
---
## La idea
Una región anuncia que gastó 90 % de su presupuesto. Otra fuente dice 120 % y otra, 60 %. **Las tres pueden estar bien: usan distintos números.**

El presupuesto cambia durante el año. **El PIA** es el que se aprueba al inicio. **El PIM** es el vigente, con lo que entró y salió después.

El gasto también pasa por etapas:

1. **Certificado:** se separa el dinero.
1. **Comprometido:** se firma un acuerdo.
1. **Devengado:** ya se recibió el bien o el servicio y se registra la obligación de pagar.
1. **Girado:** se ordena el pago.

El avance que se cita en el Perú es devengado entre PIM. **El certificado siempre va más alto,** porque separar no es gastar.

## Un ejemplo resuelto
Un programa, en millones de soles. Datos inventados. PIA de 30, PIM de 40, certificado de 38, devengado de 24:
:::anota
$$\frac{\n{1}{24}}{\n{2}{40}}=0.60$$
1 arriba | lo ya recibido
2 abajo | el presupuesto vigente
:::

| Lo que se divide | Resultado |
|---|---|
| Devengado entre PIM | 60 % |
| Devengado entre PIA | 80 % |
| Certificado entre PIM | 95 % |

Si es fines de setiembre, pasaron 9 de 12 meses, 75 % del año. **El programa va atrasado,** aunque el titular diga 95 %.

## Problemas
### Avance
Una municipalidad tiene PIA de 50 millones, PIM de 80 y devengado de 60. ¿Cuál es su avance, en porcentaje?
:::respuesta 75
Correcto.
:::
:::si 120
Dividiste entre el PIA, el presupuesto del inicio.
:::
:::pista
¿Cuál es el presupuesto vigente?
:::
:::solución
$60/80=75\,\%$.
:::
### Lo que falta
Al 30 de setiembre un programa devengó 45 de 90 millones. ¿Cuántos millones por mes debe devengar en lo que queda para llegar a 100 %?
:::respuesta 15
Correcto.
:::
:::si 5
Es el ritmo que tuvo hasta ahora.
:::
:::si 7.5
Dividiste entre los doce meses. Quedan tres.
:::
:::pista
¿Cuántos meses quedan?
:::
:::solución
$45/3=15$ por mes. Hasta ahora gastó 5. Tendría que triplicar el ritmo.
:::
### Dos programas
El programa A gastó 98 % y atendió a 40 de cada 100 escuelas previstas. B gastó 80 % y atendió a 95. ¿Cuál va mejor?
:::opciones
- B :: Correcto. Cumplió casi todo y gastó menos.
- A, porque ejecutó más :: Gastar es el medio.
- No se puede saber :: Con las escuelas atendidas ya se sabe bastante. Faltaría la calidad.
:::
:::pista
¿Para qué se da el presupuesto?
:::
:::solución
La primera. El avance del gasto se lee al lado del avance físico, lo que se entregó.
:::

## Cuándo no vale
- **Si el PIM cambió a fin de año.** Quitar presupuesto sube el avance sin gastar más.
- **Si se gasta de golpe en diciembre.** 100 % anual puede esconder [[gasto-diciembre|compras apuradas]].
- **Como nota de una gestión.** Mide velocidad de gasto. La calidad se ve con otros datos.

## Para el informe
:::anota
"Al 30 de setiembre se devengó {1:24 de 40 millones (60 % del PIM)}, {2:cuando había pasado 75 % del año}."
1 arriba | qué se divide entre qué
2 abajo | con qué se compara
:::

## Dónde leerlo
- MEF, <a href="https://mef.gob.pe/es/seguimiento-de-la-ejecucion-presupuestal-consulta-amigable" target="_blank" rel="noreferrer">Consulta Amigable</a>: las cifras de cada entidad.
- Mesa de Concertación, <a href="https://www.mesadeconcertacion.org.pe/storage/documentos/2022-02-24/que-es-la-consulta-amigable-del-mef23febrero.pdf" target="_blank" rel="noreferrer">guía de la Consulta Amigable</a>. Define PIA, PIM y las etapas del gasto.
