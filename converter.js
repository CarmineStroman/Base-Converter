const RADIX = {
    binary: 2,
    octal: 8,
    decimal: 10,
    hexadecimal: 16
}

function convertBase(value, fromBase, toBase) {
    const decimalNumber = parseInt(value, RADIX[fromBase])

    if (isNaN(decimalNumber))
        return ""

    const converted = decimalNumber.toString(RADIX[toBase]).toUpperCase()

    return toBase === "hexadecimal" ? "0x" + converted : converted
}

function addConversions(id, inputBase) {
    const rawValue = document.getElementById(id).value

    switch(inputBase) {
        case "decimal":
            updateField("hexValue", () => convertBase(rawValue, "decimal", "hexadecimal"))
            break
        case "hexadecimal":
            updateField("binaryValue", () => convertBase(rawValue, "hexadecimal", "binary"))
            break
        case "binary":
            updateField("decimalValue", () => convertBase(rawValue, "binary", "decimal"))
            break
        case "octal":
            updateField("decimalValue", () => convertBase(rawValue, "octal", "decimal"))
            break
    }
}

function updateField(id, converter) {
    const valueField = document.getElementById(id)
    valueField.value = ''
    valueField.placeholder = converter()
}
