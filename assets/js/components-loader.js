async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath); 
        if (response.ok) {
            const htmlContent = await response.text();
            document.getElementById(elementId).innerHTML = htmlContent;
        } 
    }
    catch (error) {
        console.error(`Error loading component from ${filePath}:`, error);
    }   
}

document.addEventListener("DOMContentLoaded", function() {
    loadComponent("nav", "/components/nav.html");
    loadComponent("hero", "/components/hero.html");
    loadComponent("stats","/components/stats.html");
    loadComponent("job_categories", "/components/job_categories.html");
    loadComponent("featured", "/components/featured.html");
    loadComponent("top_companies", "/components/top_companies.html");
    loadComponent("cta", "/components/cta.html");
    loadComponent("footer", "/components/footer.html");
})
            
