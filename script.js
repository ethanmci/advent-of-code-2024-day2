//@ts-check
const outputFile = document.getElementById("result");

const readTextFile = async () => {
  const response = await fetch("input.txt")
    .then((response) => response.text())
    .then((data) => {
      return data;
    })
    .catch((err) => console.error(err));

  return response;
};

const validateReport = (/** @type {Number[]} */ report) => {
  if(report[0] === report[1]) return false;
  const increasing = report[0] - report[1] < 0;
  for (let i = 0; i < report.length; i++) {
    if (report[i] - report[i+1] == 0) return false;
    if (increasing) {
      const increaseVal = report [i+1] - report[i];
      if (increaseVal > 3 || increaseVal < 0) return false;
    } else {
      const decreaseVal = report[i] - report [i+1];
      if (decreaseVal > 3 || decreaseVal < 0) return false;
    }
  }
  return true;
};

const main = async () => {
  let input = await readTextFile();
  if (!input) return;
  // converting input "text" into numbers
  const reports = input
    .toString()
    .trim()
    .split(/\r?\n/)
    .map((report) => report.split(" ").map(Number))
    .filter((r) => r.length > 0);

  let validReports = reports.filter((validateReport)).length;
  if (outputFile) outputFile.innerHTML = validReports.toString();
};

main();