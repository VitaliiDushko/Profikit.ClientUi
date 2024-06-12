const fs = require('fs');
const yaml = require('js-yaml');

fs.readFile('profikit-clientui.deployment.yaml', 'utf8', function(err, data) {
    if (err) throw err;

    const doc = yaml.safeLoad(data);
    const image = doc.spec.template.spec.containers[0].image;
    const version = image.split(':')[1];

    fs.readFile('src/index.html', 'utf8', function(err, data) {
        if (err) throw err;

        const result = data.replace(/{{version}}/g, version);

        fs.writeFile('src/index.html', result, 'utf8', function(err) {
            if (err) throw err;
            console.log('Version replaced in index.html');
        });
    });
});