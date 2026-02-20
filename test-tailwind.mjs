import { execSync } from "child_process";
try {
  execSync("npx @tailwindcss/cli -i app/globals.css -o output.css", { stdio: "inherit" });
  const output = execSync("cat output.css").toString();
  console.log("Includes bg-aesthetics-mint?", output.includes("bg-aesthetics-mint"));
} catch (e) {
  console.error(e);
}
