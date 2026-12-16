function addConversions(id, inputBase) {
    switch(inputBase) {
        case "decimal":
            updateField("hexValue", () => convertToHex("decimal"))
            break
        case "hexadecimal":
            break
        case "binary":
            break
        case "octal":
            break
    }
}

function convertToHex(type) {
    const hexValues = new Map([
        [10, 'A'],
        [11, 'B'],
        [12, 'C'],
        [13, 'D'],
        [14, 'E'],
        [15, 'F']
    ]);
    let value = document.getElementById("decimalValue").value
    let result = "0x"
    let remainder = 0

    if (type === "decimal") {
        const digitSequence = []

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
    }

    return result
}

function updateField(id, converter) {
    valueField = document.getElementById(id)
    console.log(valueField.value)
    console.log(valueField.placeholder)

    valueField.value = ''
    valueField.placeholder = converter()
}
