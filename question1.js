function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        try {
            if (!Array.isArray(mixedArray)) {
                reject("Input is not an array");
            }
            const filtered = mixedArray
                .filter(item => typeof item === "string")
                .map(word => word.toLowerCase());
            resolve(filtered);
        } catch (error) {
            reject(error);
        }
    });
}

const mixedArray = ['PIZZA', 10, true, 45, 'wings'];
lowerCaseWords(mixedArray)
    .then(result => console.log(result))
    .catch(error => console.error(error));
