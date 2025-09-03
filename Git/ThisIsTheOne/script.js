const textBoxArray = ['First Name', 'Last Name', 'Address Line 1', 'City', 'Postal Code', 'state', 'Phone Number', 'region', 'device type'];

const lib = [];

function dai() {
  const dais = document.querySelectorAll('[data-automation-id]');
  dais.forEach(dai => {
    if (dai.tagName.toLowerCase() === 'input' || dai.tagName.toLowerCase() === 'button' || dai.tagName.toLowerCase() === 'select') {

      textBoxArray.forEach(text => {
        const dataId = dai.getAttribute('data-automation-id').toLowerCase();
        const textParts = text.toLowerCase().split(' ');
        if (textParts.every(part => dataId.includes(part))) {
          lib.push({ [text]: dai });
        }
      });
    }
  });
}
const x = ['First Name', 'Last Name', 'Address Line 1', 'City', 'Postal Code', 'device type'];

function getDataAutomationIdBySpanText(targetText) {
  const spans = document.querySelectorAll('span');

  spans.forEach(span => {
    if (span.textContent.includes(targetText)) {
      const parent = span.parentElement;
      const parentSibling = parent.nextElementSibling;
      const childDivs = parentSibling.children;
      Array.from(childDivs).forEach(childDiv => {
        const grandChildDivs = childDiv.children;
        const firstGrandChildDiv = grandChildDivs[0];
        if (firstGrandChildDiv) {
          const specificElement = firstGrandChildDiv.getAttribute('data-automation-id');
          if (specificElement) {
            lib.push({ text: targetText, dataAutomationId: specificElement });
            return;
          }
        }
      });
    }
  });
}

x.forEach(item => {
  getDataAutomationIdBySpanText(item);
});

document.addEventListener('keydown', function (event) {
  if (event.key === ';') {
    const startTime = performance.now();
    dai();
    const endTime = performance.now();
    console.log(`dai() took ${endTime - startTime} milliseconds to execute.`);

    const startTime2 = performance.now();
    x.forEach(item => {
      getDataAutomationIdBySpanText(item);
    });
    const endTime2 = performance.now();
    console.log(`getData() took ${endTime2 - startTime2} milliseconds to execute.`);

  }
  console.log('lib: ', lib);
});