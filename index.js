function xmlToJsonParser(data, myjson) {
    data = data.replaceAll(/>\s+</g, "><");
    const reg = /<([^><\/]+)>([\s\S^<>]*?)<\/(\1)>/g;
    let result = data.matchAll(reg);
    result = [...result];
    if (result.length == 0) {
        return data;
    }
    result.forEach(element => {
        if (myjson[element[1]] == undefined) {
            myjson[element[1]] = xmlToJsonParser(element[2], {});
        } else {
            myjson[element[1]] = [...[myjson[element[1]]], xmlToJsonParser(element[2], {})];
        }
    });
    return myjson;
}

module.exports = xmlToJsonParser;