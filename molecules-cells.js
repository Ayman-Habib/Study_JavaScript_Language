function RNA(dnaStrand) {
    let rnaStrand = ""
    for (let nucleotide of dnaStrand.toUpperCase()) {
        switch (nucleotide) {
            case "G":
                rnaStrand += "C"
                break
            case "C":
                rnaStrand += "G"
                break
            case "T":
                rnaStrand += "A"
                break
            case "A":
                rnaStrand += "U"
                break
            default:
                throw new Error("Invalid DNA nucleotide: " + nucleotide)
        }
    }
    return rnaStrand
}

function DNA(rnaStrand) {
    let dnaStrand = ""
    for (let nucleotide of rnaStrand.toUpperCase()) {
        switch (nucleotide) {
            case "G":
                dnaStrand += "C"
                break
            case "C":
                dnaStrand += "G"
                break
            case "A":
                dnaStrand += "T"
                break
            case "U":
                dnaStrand += "A"
                break
            default:
                throw new Error("Invalid RNA nucleotide: " + nucleotide)
        }
    }
    return dnaStrand
}