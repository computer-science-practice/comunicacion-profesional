# Comunicación Profesional

Asignatura de Comunicación Profesional de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática. Enseña a escribir en el trabajo: planificar,
redactar con claridad, corregir y preparar correos, actas, propuestas, memorias y documentación. El
contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/comunicacion-profesional/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con textos de ejemplo antes y después de corregirlos. |
| Conceptos | Una ficha por norma, consejo o idea. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 30 por tema (20 en los cinco últimos), de tres niveles: unos se corrigen al momento, con pistas, y otros son para escribir, con el encargo y los criterios listos para la IA que uses. |
| Práctica rápida | Ejercicios de los que se corrigen solos, al azar y de uno en uno. |
| Plantillas | Correo, convocatoria, acta, propuesta, memoria, README e informe de error, para Word, Google Docs o texto. |
| Recursos | Diccionarios, buscadores de dudas y guías gratuitas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veintiún temas en cuatro bloques:

**Pensar el texto**

1. [Para quién y para qué se escribe](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-1/)
2. [Qué hace bueno un texto](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-2/)
3. [Narrar, describir, exponer y argumentar](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-3/)
4. [Planificar un texto](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-4/)

**Escribirlo**

5. [El párrafo](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-5/)
6. [Introducciones, conclusiones y definiciones](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-6/)
7. [Resumir](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-7/)
8. [Tono formal y objetivo](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-8/)
9. [Frases claras](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-9/)
10. [Conectores](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-10/)
11. [Palabras precisas, términos y extranjerismos](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-11/)

**Corregirlo**

12. [La coma](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-12/)
13. [Los demás signos de puntuación](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-13/)
14. [Dudas de ortografía y gramática](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-14/)
15. [Mayúsculas, cursiva, números y listas](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-15/)
16. [Revisar un texto](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-16/)

**Textos del trabajo**

17. [El correo profesional](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-17/)
18. [La convocatoria y el acta de reunión](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-18/)
19. [La propuesta de proyecto](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-19/)
20. [La memoria final](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-20/)
21. [Documentación técnica](https://computer-science-practice.github.io/comunicacion-profesional/temario/tema-21/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
public/plantillas/       ← las plantillas de Word
astro.config.mjs         ← configuración de la asignatura
```

No hay exámenes: escribir no se examina con preguntas de test. Las plantillas de Word las escribe un
programa del repositorio de generadores. La configuración común, el encabezado, el pie y el
despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes y
  ejercicios): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
