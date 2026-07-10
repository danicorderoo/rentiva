import { readdirSync, writeFileSync, existsSync } from "fs";

const root = "./app/lib/atomic";

const getDirectories = (source) =>
  readdirSync(source, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);

const atoms = getDirectories(`${root}/atoms`);
const molecules = getDirectories(`${root}/molecules`);
const organisms = getDirectories(`${root}/organisms`);
const templates = getDirectories(`${root}/templates`);

const components = [];
const atomicDesign = { atoms, molecules, organisms, templates };

//Excluding empty folder from index.ts
Object.keys(atomicDesign).forEach((key) => {
  atomicDesign[key].forEach((particle) => {
    const files = readdirSync(`${root}/${key}/${particle}`);
    if (!files.length) {
      atomicDesign[key] = atomicDesign[key].filter((el) => el !== particle);
    }
  });
});

Object.keys(atomicDesign).forEach((key) => {
  const _components = [];
  let fileImports = "";
  atomicDesign[key].forEach((elementName) => {
    let _fileImports = "";
    const Component = elementName;
    const Props = `type ${elementName}Props`;
    const route = `${elementName}`;
    const typeRoute = `${route}/types`;
    const typesPath = `${root}/${key}/${typeRoute}.ts`;
    // Importar y exportar los archivos de componentes
    _fileImports = `import ${Component} from './${route}';\n`;
    _components.push(Component);
    components.push(Component);
    if (existsSync(typesPath) || existsSync(`${typesPath}x`)) {
      _fileImports = `import ${Component}, { ${Props} } from './${route}';\n`;
      components.push(Props);
      _components.push(Props);
    }
    fileImports += _fileImports;
  });

  fileImports += "\n";
  fileImports += `export {\n  ${_components.join(",\n")}\n};`;
  try {
    writeFileSync(`${root}/${key}/index.ts`, fileImports);
    console.log(`Successfully created index.ts for ${key}`);
  } catch (error) {
    console.error(`Error creating index.ts for ${key}:`, error);
  }
});
