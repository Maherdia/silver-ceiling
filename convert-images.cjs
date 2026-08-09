const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const folders = [
    path.join(__dirname, "src", "assets", "images"),
    path.join(__dirname, "src", "assets", "projects"),
    path.join(__dirname, "src", "assets", "hero"),  
];

async function convertFolder(folder) {
    if (!fs.existsSync(folder)) {
        return;
    }

    const files = fs.readdirSync(folder);

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();

        if (![".png", ".jpg", ".jpeg"].includes(ext)) {
            continue;
        }

        const input = path.join(folder, file);

        const output = path.join(
            folder,
            `${path.parse(file).name}.webp`
        );

        console.log(`Converting: ${file}`);

        await sharp(input)
            .webp({
                quality: 82,
                effort: 6,
            })
            .toFile(output);

        const oldSize = fs.statSync(input).size;
        const newSize = fs.statSync(output).size;

        console.log(
            `  ${(oldSize / 1024 / 1024).toFixed(2)} MB -> ${(newSize / 1024 / 1024).toFixed(2)} MB`
        );
    }
}

async function run() {
    for (const folder of folders) {
        await convertFolder(folder);
    }

    console.log("\nConversion complete.");
}

run().catch(console.error);