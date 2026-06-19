


export function stringToNumber(string) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < string.length; i++) {
        hashCode = primeNumber * hashCode + string.charCodeAt(i);
    }
    return hashCode;
}






export function hash(name, surname) {
    return stringToNumber.charAt(name) + stringToNumber.charAt(surname);
}

