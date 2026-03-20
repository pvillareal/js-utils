const xmlToJsonParser = require('../index.js');

describe('xmlToJsonParser', () => {
    test('converts a simple single-level XML string', () => {
        const xml = '<name>John</name><age>30</age>';
        const result = xmlToJsonParser(xml, {});
        expect(result).toEqual({
            name: 'John',
            age: '30'
        });
    });

    test('handles nested tags', () => {
        const xml = '<user><id>1</id><profile><role>admin</role></profile></user>';
        const result = xmlToJsonParser(xml, {});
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
        const result = xmlToJsonParser(xml, {});
        // Note: Based on your code, duplicates result in nested arrays [...[prev], next]
        expect(result.item).toContain('Apple');
        expect(result.item).toContain('Banana');
    });

    test('returns original string if no tags are found', () => {
        const plainText = 'Hello World';
        const result = xmlToJsonParser(plainText, {});
        expect(result).toBe('Hello World');
    });

    test('handles empty tags', () => {
        const xml = '<empty></empty>';
        const result = xmlToJsonParser(xml, {});
        expect(result).toEqual({ empty: '' });
    });
});