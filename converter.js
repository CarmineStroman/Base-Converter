const hexValues = new Map([
    [10, 'A'],
    [11, 'B'],
    [12, 'C'],
    [13, 'D'],
    [14, 'E'],
    [15, 'F']
]);

function addConversions(id, inputBase) {
    switch(inputBase) {
        case "decimal":
            updateField("hexValue", () => convertToHex(id, "decimal"))
            break
        case "hexadecimal":
            updateField("binaryValue", () => convertToBinary(id, "hexadecimal"))
            break
        case "binary":
            updateField("decimalValue", () => convertToDecimal(id, "binary"))
            break
        case "octal":
            updateField("decimalValue", () => convertToDecimal(id, "octal"))
            break
    }
}

function convertToHex(id, type) {
    let value = document.getElementById(id).value
    let result = "0x"
    let remainder = 0
    const digitSequence = []

    switch (type) {
        case "decimal":
            while (value !== 0) {
                remainder = parseInt(value % 16)
                value = parseInt(value / 16)

                if (hexValues.has(remainder))
                    digitSequence.push(hexValues.get(remainder))
                else
                    digitSequence.push(remainder)
            }

            digitSequence.reverse()
            for (let digit of digitSequence)
                result += digit
            break
        case "binary":
            break
        case "octal":
            break
    }

    return result
}

function convertToDecimal(id, type) {
    let value = document.getElementById(id).value
    let result = 0

    switch (type) {
        case "hexadecimal":
            break
        case "binary":
            result = parseInt(value, 2)
            break
        case "octal":
            result = parseInt(value, 8)
            break
    }

    return result
}

function convertToBinary(id, type) {
    let value = document.getElementById(id).value
    let result = 0
    const digitSequence = []

    switch (type) {
        case "decimal":
            break
        case "hexadecimal":
            result = parseInt(value, 16).toString(2)
            break
        case "octal":
            break
    }

    return result
}

function updateField(id, converter) {
    valueField = document.getElementById(id)

    valueField.value = ''
    valueField.placeholder = converter()
}
