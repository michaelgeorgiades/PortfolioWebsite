// Home component
function renderHomeSection() {
    return `
        <div class="hero-section">
            <div class="hero-content">
                <h1 class="hero-title">Welcome to My Portfolio</h1>
                <p class="hero-subtitle">Senior IT Systems & Infrastructure Engineer</p>
                <p class="hero-description">
                    16+ years supporting, securing and improving Windows, Linux, cloud, virtualization and
                    enterprise infrastructure. Explore my professional journey, photography work, and
                    interactive projects below.
                </p>
                <div class="hero-buttons">
                    <button class="btn btn-primary" onclick="scrollToSection('resume')">View Resume</button>
                    <button class="btn btn-secondary" onclick="scrollToSection('contact')">Get In Touch</button>
                </div>
            </div>
            <div class="hero-image">
                <img src="./attached_assets/stinkygreek.jpg" alt="Michael Georgiades" class="profile-image">
            </div>
        </div>
    `;
}
