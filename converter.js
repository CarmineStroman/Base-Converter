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
            updateField("binaryValue", () => convertBase(rawValue, "decimal", "binary"))
            updateField("octalValue", () => convertBase(rawValue, "decimal", "octal"))
            break
        case "hexadecimal":
            updateField("decimalValue", () => convertBase(rawValue, "hexadecimal", "decimal"))
            updateField("binaryValue", () => convertBase(rawValue, "hexadecimal", "binary"))
            updateField("octalValue", () => convertBase(rawValue, "hexadecimal", "octal"))
            break
        case "binary":
            updateField("decimalValue", () => convertBase(rawValue, "binary", "decimal"))
            updateField("hexValue", () => convertBase(rawValue, "binary", "hexadecimal"))
            updateField("octalValue", () => convertBase(rawValue, "binary", "octal"))
            break
        case "octal":
            updateField("decimalValue", () => convertBase(rawValue, "octal", "decimal"))
            updateField("hexValue", () => convertBase(rawValue, "octal", "hexadecimal"))
            updateField("binaryValue", () => convertBase(rawValue, "octal", "binary"))
            break
    }
}

function updateField(id, converter) {
    const valueField = document.getElementById(id)
    valueField.value = ''
    valueField.placeholder = converter()
}
