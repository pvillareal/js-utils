const jsonConverter = require('../index.js');

describe('jsonConverter', () => {
    test('converts a simple single-level XML string', () => {
        const xml = '<name>John</name><age>30</age>';
        const result = jsonConverter(xml, {});
        expect(result).toEqual({
            name: 'John',
            age: '30'
        });
    });

    test('handles nested tags', () => {
        const xml = '<user><id>1</id><profile><role>admin</role></profile></user>';
        const result = jsonConverter(xml, {});
        expect(result).toEqual({
            user: {
                id: '1',
                profile: {
                    role: 'admin'
                }
            }
        });
    });

    test('converts duplicate tags into an array', () => {
        const xml = '<item>Apple</item><item>Banana</item>';
        const result = jsonConverter(xml, {});
        // Note: Based on your code, duplicates result in nested arrays [...[prev], next]
        expect(result.item).toContain('Apple');
        expect(result.item).toContain('Banana');
    });

    test('returns original string if no tags are found', () => {
        const plainText = 'Hello World';
        const result = jsonConverter(plainText, {});
        expect(result).toBe('Hello World');
    });

    test('handles empty tags', () => {
        const xml = '<empty></empty>';
        const result = jsonConverter(xml, {});
        expect(result).toEqual({ empty: '' });
    });
});