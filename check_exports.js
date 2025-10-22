const fs = require('fs');
const content = fs.readFileSync('js/main.js', 'utf8');

// Extraire tous les exports
const exports = content.match(/^window\.\w+ = \w+;/gm) || [];
console.log(`Found ${exports.length} exports`);

// Pour chaque export, vérifier si la fonction existe
const missingFunctions = [];
exports.forEach(exp => {
    const match = exp.match(/window\.(\w+) = (\w+);/);
    if (match) {
        const funcName = match[2];
        // Chercher la définition de la fonction
        const funcDefRegex = new RegExp(`^(async )?function ${funcName}\\s*\\(`, 'm');
        if (!funcDefRegex.test(content)) {
            missingFunctions.push(funcName);
        }
    }
});

if (missingFunctions.length > 0) {
    console.log('\n❌ Missing functions:');
    missingFunctions.forEach(f => console.log(`  - ${f}`));
} else {
    console.log('\n✅ All exported functions are defined');
}
