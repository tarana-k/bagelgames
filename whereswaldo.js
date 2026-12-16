// Define where Waldo is located on the image by percentage.
// Percentages keep the target accurate even if the image resizes responsively!
const waldoTarget = {
    xMin: 45.2, // Left boundary (%)
    xMax: 48.5, // Right boundary (%)
    yMin: 60.1, // Top boundary (%)
    yMax: 64.3  // Bottom boundary (%)
};


const waldoImg = document.getElementById('waldo-img');
const statusText = document.getElementById('status');
const marker = document.getElementById('marker');


waldoImg.addEventListener('click', function(event) {
    // Get the bounding rectangle of the image relative to the viewport
    const rect = waldoImg.getBoundingClientRect();
    
    // Calculate exact click coordinates relative to the image top-left corner
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    // Convert those absolute click coordinates into percentages
    const clickXPercent = (clickX / rect.width) * 100;
    const clickYPercent = (clickY / rect.height) * 100;
    
    // Debugging assistant: Un-comment the line below to easily find coordinates for your image!
    // console.log(`Clicked at X: ${clickXPercent.toFixed(1)}%, Y: ${clickYPercent.toFixed(1)}%`);

    // Check if the click falls within Waldo's hit box bounds
    if (clickXPercent >= waldoTarget.xMin && clickXPercent <= waldoTarget.xMax &&
        clickYPercent >= waldoTarget.yMin && clickYPercent <= waldoTarget.yMax) {
        
        statusText.innerText = "Found Him! 🎉";
        statusText.style.color = "green";
        
        // Place the visual success indicator marker over the click location
        marker.style.left = `${clickXPercent}%`;
        marker.style.top = `${clickYPercent}%`;
        marker.classList.remove('hidden');
    } else {
        statusText.innerText = "Nope, keep looking! ❌";
        statusText.style.color = "red";
    }
});
