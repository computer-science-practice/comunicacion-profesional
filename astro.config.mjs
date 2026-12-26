// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'comunicacion-profesional',
	parts: [
		{ label: { es: 'Pensar el texto', en: 'Thinking the text through' }, topics: [1, 2, 3, 4] },
		{ label: { es: 'Escribirlo', en: 'Writing it' }, topics: [5, 6, 7, 8, 9, 10, 11] },
		{ label: { es: 'Corregirlo', en: 'Correcting it' }, topics: [12, 13, 14, 15, 16] },
		{ label: { es: 'Textos del trabajo', en: 'Texts at work' }, topics: [17, 18, 19, 20, 21] },
	],
	// Escribir textos y prepararlos para que los corrija una IA.
	writing: true,
	name: { es: 'Comunicación Profesional', en: 'Professional Communication' },
	starlight: {
		customCss: ['./src/styles/comunicacion-profesional.css'],
	},
	description: {
		es: 'Escribir bien en el trabajo: planificar un texto, redactarlo con claridad, corregirlo y preparar correos, actas, propuestas, memorias y documentación técnica.',
		en: 'Writing well in Spanish at work: planning a text, writing it clearly, correcting it and preparing emails, minutes, proposals, reports and technical documentation.',
	},
});
