---
en: location quotient
simbolos: ["x", "T", "X", "N"]
alias: [cociente de localización, coeficiente de especialización, sectores clave de una región, vocación productiva, clúster productivo, desarrollo económico local]
preguntas: ["¿En qué se especializa una región?", "¿Cómo sé si un sector pesa mucho en una región?"]
respuesta: "Se compara el peso de un sector en la región con su peso en el país. Si da más de uno, la región tiene más de lo común."
formula: |
  $$\text{cociente}=\frac{\n{1}{x/T}}{\n{2}{X/N}}$$
  1 arriba | peso del sector en la región
  2 abajo | peso del sector en el país
  lee | el cociente es la parte del empleo regional que está en el sector, entre la parte del empleo del país que está en ese sector.
figura: especializacion-region
confunde:
  - [ventaja-revelada, "**\"El sector da más empleo que ningún otro, así que es la especialidad de la región.\"** Es falso. El comercio da mucho empleo en todas partes. Importa si da más que en el resto del país."]
---
## La idea
Un gobierno regional quiere elegir a qué sectores apoyar. La lista por número de empleos dirá comercio y agricultura en casi cualquier lugar. **La pregunta útil es qué tiene esta región que las otras no.**

El cociente compara dos porcentajes. Da **1** si el sector pesa lo mismo aquí que en el país. Da **2** si pesa el doble.

En marzo de 2026 las finanzas eran el 16.8 % del empleo privado en el centro de Nueva York y 5.6 % en todo Estados Unidos. El cociente es 3. En esa misma ciudad el comercio da mucho trabajo, y eso no la distingue.

**Para qué sirve:** hace una lista corta de sectores que vale la pena visitar. *No dice cuáles van a crecer, ni que el Estado deba apoyarlos.*

## Un ejemplo resuelto
Una región inventada tiene 200 mil trabajadores y 30 mil están en la pesca y sus fábricas. En el país son 1 de 10 millones, también en cifras inventadas.
:::anota
$$\frac{\n{1}{30/200}}{\n{2}{1/10}}=\frac{0.15}{0.10}=\n{3}{1.5}$$
1 arriba | 15 % de la región
2 abajo | 10 % del país
3 abajo | mitad más de lo común
:::
**Y en personas:** con el peso del país, la región tendría 20 mil. Tiene 30 mil. Los 10 mil de más trabajan, en buena parte, para vender fuera.

## Problemas
### Textiles de una provincia
Una provincia tiene 50 mil trabajadores y 6 mil hacen ropa. En el país la ropa ocupa al 4 %. ¿Cuánto da el cociente?
:::respuesta 3
Correcto.
:::
:::si 0.12
Es el peso en la provincia. Falta compararlo con el país.
:::
:::si 8
Restaste. El cociente divide.
:::
:::pista
¿Qué porcentaje es 6 de 50?
:::
:::solución
$6/50=0.12$ y $0.12/0.04=3$.
:::
### Trabajadores de más
Una región tiene 80 mil trabajadores y 12 mil en un sector que en el país pesa 10 %. ¿Cuántos miles tiene por encima de lo común?
:::respuesta 4
Correcto.
:::
:::si 8
Es lo que tendría con el peso del país.
:::
:::pista
¿Cuántos tendría con el peso del país?
:::
:::solución
$80\cdot0.1=8$ mil. Tiene 12, así que le sobran 4.
:::
### Cociente muy alto
En un distrito, fabricar guitarras da un cociente de 40 y ocupa a 60 personas. ¿Qué se hace?
:::opciones
- Mirar también el número de personas :: Correcto. Es una rareza interesante, y con 60 empleos no sostiene a un distrito.
- Ponerlo primero en el plan :: El cociente es alto porque en el país casi nadie las fabrica.
- Descartarlo :: Puede crecer. Solo hace falta saber de qué tamaño es.
:::
:::pista
¿Qué no dice un cociente?
:::
:::solución
La primera. Se presentan juntos el cociente, los empleos y si suben o bajan.
:::

## Cuándo no vale
- **Con sectores muy amplios.** "Agricultura" junta papa de consumo propio y uva de exportación.
- **Sin el empleo informal.** Si la planilla es la fuente, faltan casi todos en el campo.
- **Como prueba de ventaja.** Un sector puede pesar mucho porque los demás no existen.

## Para el informe
:::anota
"La pesca ocupa al {1:15 % de los trabajadores de la región, frente a 10 % en el país}. {2:Son 30 mil personas}."
1 arriba | los dos pesos, y no solo el cociente
2 abajo | el tamaño
:::

## Dónde leerlo
- Oficina de Estadísticas Laborales de Estados Unidos, <a href="https://www.bls.gov/cew/about-data/location-quotients-explained.htm" target="_blank" rel="noreferrer">Location quotients explained</a>, en inglés. De ahí sale el caso de Nueva York.
