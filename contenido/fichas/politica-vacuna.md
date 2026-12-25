---
en: what works, immunization incentives
simbolos: ["A", "n", "v"]
alias: [incentivos para vacunar, lentejas por vacunas, immunization incentives, campaña de vacunación, vacunas completas]
preguntas: ["¿Sirve dar un regalo para que vacunen a los niños?", "¿Por qué un programa con regalos sale más barato?"]
respuesta: "En la India, un puesto que nunca fallaba triplicó los niños con vacunas completas. Agregar un kilo de lentejas los duplicó otra vez, y cada niño costó la mitad."
formula: |
  $$\text{costo por niño}=\frac{\n{1}{A}}{\n{2}{n}}+\n{3}{v}$$
  1 arriba | lo que cuesta abrir el puesto, venga quien venga
  2 abajo | niños vacunados
  3 abajo | vacunas y regalo de cada niño
  lee | el costo por niño es el costo de abrir el puesto entre los niños vacunados, más lo que se gasta en cada uno.
figura: politica-vacuna
confunde:
  - [barreras-conducta, "Ayuda a encontrar qué detiene a la gente. Este caso muestra dos barreras: el puesto cerrado y dejarlo para después."]
---
## La idea
En pueblos del norte de la India casi ningún niño tenía sus vacunas completas, aunque eran gratis. ¿Los padres no querían? Se sortearon 134 pueblos en tres grupos:

| Grupo | Niños con vacunas completas |
|---|---|
| Sin cambios | 6 % |
| Puesto mensual que **nunca fallaba** | 18 % |
| El mismo puesto y un kilo de lentejas por visita | 39 % |

**Primero falló el servicio.** Con solo cumplir la fecha se triplicó la cobertura. Después quedaba otra barrera: siempre se puede ir el mes que viene. Las lentejas, de más o menos un dólar, daban un motivo para ir hoy.

**Y con regalo cada niño costó la mitad:** 28 dólares en vez de 56. La enfermera y el transporte cuestan $A$ aunque vengan tres niños. Si vienen más, ese gasto se reparte.

## Un ejemplo resuelto
Cifras inventadas. Abrir el puesto cuesta 600 soles al día. Cada niño gasta 5 en vacunas. Sin regalo vienen 10:
:::anota
$$\frac{\n{1}{600}}{\n{2}{10}}+\n{3}{5}=65$$
1 arriba | se gasta igual
2 abajo | sin regalo
3 abajo | vacunas
:::
Con un regalo de 7 soles vienen 24. El costo por niño es $600/24+12=37$. **Gastar más en cada niño bajó el costo de cada niño.**

## Problemas
### Con y sin regalo
Abrir un puesto cuesta 900 soles y cada niño gasta 6. Con un regalo de 9 soles vienen 30 niños. ¿Cuántos soles cuesta cada niño?
:::respuesta 45
Correcto.
:::
:::si 36
Olvidaste el regalo.
:::
:::si 30
Es solo la parte del puesto.
:::
:::pista
Puesto repartido, más vacunas, más regalo.
:::
:::solución
$900/30+6+9=45$.
:::
### De puntos a niños
En un distrito con 2000 niños la cobertura pasa de 18 a 39 %. ¿Cuántos niños más quedan con vacunas completas?
:::respuesta 420
Correcto.
:::
:::si 780
Son todos los vacunados. Ya había 18 %.
:::
:::pista
La diferencia en puntos, por los niños.
:::
:::solución
$2000\cdot(0.39-0.18)=420$.
:::
### Un distrito con 92 %
Un distrito ya tiene 92 % de vacunas completas. Quiere dar víveres a cada familia. ¿Qué se le dice?
:::opciones
- Que casi todos recibirán el regalo por algo que ya hacen :: Correcto. Conviene buscar al 8 % y saber qué le falta.
- Que se duplicará la cobertura :: No puede pasar de 100.
- Que los regalos nunca sirven :: Sirvieron donde 6 % estaba vacunado.
:::
:::pista
¿A cuántos les cambia la decisión?
:::
:::solución
La primera. El regalo rinde cuando hay muchos indecisos y un puesto medio vacío.
:::

## Cuándo no vale
- **Si el puesto ya está lleno.** Sin gasto fijo por repartir, el regalo solo suma costo.
- **Si no se cree en la vacuna.** Un regalo ayuda a quien lo posterga, no a quien se opone.
- **Solo 39 %.** Con todo, seis de cada diez niños siguieron sin completar.

## Para el informe
:::anota
"Primero se propone {1:que el puesto abra todas las fechas anunciadas}. {2:En la India eso llevó la cobertura de 6 a 18 %, antes de dar ningún incentivo}."
1 arriba | arreglar el servicio
2 abajo | la evidencia, con su país
:::

## Dónde leerlo
- Banerjee, Duflo, Glennerster y Kothari (2010), <a href="https://doi.org/10.1136%2Fbmj.c2220" target="_blank" rel="noreferrer">Improving immunisation coverage in rural India</a>, en inglés.
- J-PAL, <a href="https://www.povertyactionlab.org/print/pdf/node/1540?lang=en" target="_blank" rel="noreferrer">resumen del estudio</a>, en inglés. De ahí salen los costos.
