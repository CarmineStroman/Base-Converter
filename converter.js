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
            break
        case "binary":
            updateField("decimalValue", () => convertToDecimal(id, "binary"))
            break
        case "octal":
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
    console.log(value.type, result.type)

    switch (type) {
        case "hexadecimal":
            break
        case "binary":
            result = parseInt(value, 2)
            console.log("The result for binary to decimal should be: " + result)
            console.log(result.type)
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
