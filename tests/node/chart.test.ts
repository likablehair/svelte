import { describe, expect, test } from 'vitest';
import { fitLabel } from '../../src/lib/utils/chart/series.js';

const characters = (text: string) => text.length;

describe('fitLabel', () => {
	test('a label that fits stays whole on one line', () => {
		expect(fitLabel('Active', 10, 2, characters)).toEqual(['Active']);
	});

	test('a longer label goes on more lines, word by word', () => {
		expect(fitLabel('Waiting for payment', 12, 2, characters)).toEqual(['Waiting for', 'payment']);
	});

	test('the words past the last line join it, and it ends with …', () => {
		expect(fitLabel('Waiting for the first payment', 12, 2, characters)).toEqual(['Waiting for', 'the first p…']);
	});

	test('with room for one line, the label ends with …', () => {
		expect(fitLabel('Waiting for payment', 12, 1, characters)).toEqual(['Waiting for…']);
	});

	test('a word longer than the line ends with …', () => {
		expect(fitLabel('Internationalization', 8, 2, characters)).toEqual(['Interna…']);
	});

	test('extra spaces do not make empty lines', () => {
		expect(fitLabel('  Waiting   for   payment ', 12, 2, characters)).toEqual(['Waiting for', 'payment']);
	});
});
