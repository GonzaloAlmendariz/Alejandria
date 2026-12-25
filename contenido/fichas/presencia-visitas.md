---
en: absenteeism, unannounced visits
simbolos: []
alias: [ausentismo, inasistencia del personal, visitas sorpresa, visitas sin aviso, absenteeism, unannounced visits, spot checks]
preguntas: ["¿Cómo mido si los docentes van a trabajar?", "¿Por qué no uso el cuaderno de asistencia?"]
respuesta: "Se llega sin avisar en un día y una hora sorteados, con la lista del personal, y se busca a cada uno. La parte que no está es la ausencia."
formula: |
  $$\text{ausencia}=\frac{\n{1}{\text{no estaban}}}{\n{2}{\text{les tocaba estar}}}$$
  1 arriba | se los buscó en todo el local
  2 abajo | sin los de otro turno
  lee | los que no estaban, divididos entre los que les tocaba estar en ese momento.
figura: presencia-visitas
confunde:
  - [observacion, "**\"Una persona ausente en la visita es una persona que falta siempre.\"** Es falso: pudo faltar solo ese día. La visita mide qué parte del tiempo falta el grupo. En la otra ficha se mira lo que la gente hace. Aquí, solo si está."]
---
## La idea
El cuaderno dice que todos vinieron. Se firma en la mañana, a veces por otro, y a veces el viernes por toda la semana. **Hay que ir a ver.**

**Cómo se hace:**

1. Se pide la lista del personal con turnos y horarios. Se pide antes, por otra vía, o al llegar.
1. Se sortean el día y la hora. No se avisa.
1. Al llegar se busca a cada persona de la lista, en todo el local.
1. Se quita a quien tenía otro turno ese día.
1. Se pregunta el motivo, y se anota aparte. **Cuenta como ausente aunque tenga permiso:** el alumno se quedó sin clase igual.

**Un estudio lo hizo en seis países,** con visitas sin aviso a escuelas y centros de salud:

| | Docentes ausentes | Personal de salud ausente |
|:--|--:|--:|
| **Perú** | **11 %** | **23 %** |
| Bangladesh | 16 % | 35 % |
| Indonesia | 19 % | 40 % |
| India | 25 % | 40 % |
| Uganda | 27 % | 37 % |

Son datos de comienzos de los años 2000. En Ecuador se midieron solo escuelas: 14 %.

## Un ejemplo resuelto
Son datos inventados. En 40 postas, con dos visitas a cada una, se revisan 550 veces los nombres de la lista. En 50 le tocaba otro turno. En 90 la persona no estaba:
:::anota
$$\frac{90}{\n{1}{550-50}}=18\,\%$$
1 abajo | solo a quienes les tocaba
:::
**La ausencia es 18 %.** Quiere decir que, en un momento cualquiera, falta casi uno de cada cinco.

**No dice quién.** Que el 18 % falte siempre, o que todos falten el 18 % de los días, da la misma cifra. Con dos visitas se distingue algo: en el segundo caso, muy pocos faltarían las dos veces, $0.18\cdot0.18=3$ %.

## Problemas
### Ausencia en una red de escuelas
En la lista hay 200 docentes. A 40 les tocaba otro turno. No se halló a 24 de los demás. ¿Qué porcentaje estaba ausente?
:::respuesta 15 %
Correcto.
:::
:::si 12
Dividiste entre los 200. A 40 no les tocaba estar.
:::
:::si 32
Contaste como ausentes también a los de otro turno.
:::
:::pista
Les tocaba estar a 160.
:::
:::solución
$$\frac{24}{200-40}=0.15$$
:::
### Aviso por mensaje
En la primera posta que se visita, el jefe escribe a las demás del distrito. ¿Qué se hace?
:::opciones
- Visitar el mismo día todas las del distrito, con varios equipos :: Correcto. La noticia llega cuando ya se está ahí. Si no alcanza, se anota cuáles pudieron saberlo.
- Pedirle que no avise :: No hay cómo comprobarlo.
- Seguir igual, porque el sorteo ya está hecho :: Las visitas dejaron de ser sorpresa.
:::
:::pista
¿Cuánto tarda un mensaje?
:::
:::solución
La primera.
:::
### Motivos de la ausencia
El 60 % de los ausentes tenía permiso o estaba en una capacitación. ¿Cómo se informa?
:::opciones
- La ausencia total, y después los motivos :: Correcto. Quien atiende necesita saber que no había nadie. Quien dirige, por qué.
- Solo los que faltaron sin permiso :: Esconde que hay demasiadas capacitaciones en horas de atención.
- Solo el total :: Parecería que todos faltan sin razón.
:::
:::pista
¿A quién le sirve cada cifra?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El trabajo es fuera del local.** Un promotor de salud visita casas. No hallarlo en la posta no es una falta.
- **Estar no es trabajar.** Se puede estar y no dar clase. Se anota también qué hacía al llegar el equipo.
- **Se usa para sancionar a una persona.** Una visita no alcanza para eso. Se informa por grupos, sin nombres.
- **Las visitas son solo de día.** El turno de noche queda sin medir.

## En R
```r
ausencia <- function(faltan, lista, otro_turno) faltan / (lista - otro_turno)
c(ausencia(90, 550, 50), ausencia(24, 200, 40), round(.18^2, 2))     # 0.18 0.15 0.03
```

## Para el informe
:::anota
"En {1:80 visitas sin aviso, en días y horas sorteados}, {2:no se halló al 18 % del personal al que le tocaba estar}. {3:El 60 % de ellos tenía permiso}."
1 arriba | cómo se llegó
2 abajo | sin contar otros turnos
3 abajo | el motivo, aparte
:::

## Dónde leerlo
- <a href="https://assets.publishing.service.gov.uk/media/57a08cd0ed915d3cfd001624/Chaudhury_etal_Provider_absence_1_.pdf" target="_blank" rel="noreferrer">Chaudhury y otros</a>, abierto y en inglés. El estudio de los seis países.
