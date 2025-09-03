// content.js

// Function to inject the comment sidebar into the Netflix page
function injectSidebar() {
    // Create a div element for the sidebar
    const sidebarDiv = document.createElement('div');
    sidebarDiv.id = 'netflix-comment-sidebar';
    sidebarDiv.style.position = 'fixed';
    sidebarDiv.style.top = '0';
    sidebarDiv.style.right = '0';
    sidebarDiv.style.width = '300px';
    sidebarDiv.style.height = '100%';
    sidebarDiv.style.backgroundColor = 'white';
    sidebarDiv.style.borderLeft = '1px solid #ccc';
    sidebarDiv.style.zIndex = '9999';
    sidebarDiv.innerHTML = `
        <h2>Comments for Current Movie</h2>
        <div id="comments-list">
            <!-- Comments will be displayed here -->
        </div>
        <form id="comment-form">
            <textarea id="new-comment" rows="4" cols="30"></textarea><br>
            <button type="submit">Add Comment</button>
        </form>
    `;

    // Append the sidebar to the body of the Netflix page
    document.body.appendChild(sidebarDiv);
}

// Function to identify the currently watched movie
function identifyCurrentMovie() {
    // Extract the title of the movie being watched
    const videoTitleElement = document.querySelector('.video-title');

    if (videoTitleElement) {
        const movieTitle = videoTitleElement.innerText;
        // You can use the movieTitle to uniquely identify the movie
        console.log('Currently watching:', movieTitle);
    }
}

// Inject the sidebar and identify the currently watched movie when the DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    injectSidebar();
    identifyCurrentMovie();
});
