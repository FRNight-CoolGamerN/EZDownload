const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const linkContainer = document.getElementById('linkContainer');

uploadArea.addEventListener('click', () => fileInput.click());
uploadArea.addEventListener('dragover', e => e.preventDefault());
uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    generateLink(e.dataTransfer.files[0]);
});

fileInput.addEventListener('change', () => generateLink(fileInput.files[0]));

function generateLink(file) {
    if (!file) return;
    
    // Fake instant upload
    const id = Math.random().toString(36).substring(2, 8);
    const fakeLink = `https://ezdownload.github.io/files/${id}AA`;
    
    // Show the link
    linkContainer.innerHTML = `
        <p>Here’s your instant link:</p>
        <a href="${fakeLink}" target="_blank">${fakeLink}</a>
    `;
    
    // Animation effect
    linkContainer.style.transform = 'scale(1.1)';
    setTimeout(() => linkContainer.style.transform = 'scale(1)', 300);
}
