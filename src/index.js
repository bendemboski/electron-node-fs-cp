const { app, dialog } = require("electron");
const { cp, readFile } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const path = require("node:path");

app.whenReady().then(() => runTest());

async function runTest() {
  // A folder inside the asar archive
  const dirPath = path.join(__dirname, "../assets/root");

  // Read from the file inside the folder to prove that we have our paths set up
  // and that we can perform fs operations inside `dirPath`
  try {
    const data = await readFile(path.join(dirPath, "hello.txt"), "utf8");
    await dialog.showMessageBox({ message: `readFile() succeeded: ${data}` });
  } catch (error) {
    await dialog.showErrorBox("Error", `readFile() failed: ${error.stack}`);
  }

  // Try to do a recursive copy of the folder that `dirPath` points to
  try {
    await cp(dirPath, path.join(tmpdir()), { recursive: true });
    await dialog.showMessageBox({ message: "cp() succeeded!" });
  } catch (error) {
    await dialog.showErrorBox("Error", `cp() failed: ${error.stack}`);
  }
}
