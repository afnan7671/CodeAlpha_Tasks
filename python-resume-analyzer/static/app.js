const resumeInput = document.querySelector("#resume");
const fileName = document.querySelector("#file-name");

if (resumeInput && fileName) {
  resumeInput.addEventListener("change", () => {
    fileName.textContent = resumeInput.files?.[0]?.name ?? "No file selected";
  });
}
