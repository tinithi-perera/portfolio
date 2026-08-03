const repoContainer = document.getElementById("githubRepos");

fetch("https://api.github.com/users/tinithi-perera/repos?sort=updated")
    .then(response => response.json())
    .then(repositories => {

        // Keep only the first 6 repositories
        const latestRepos = repositories.slice(0, 6);

        latestRepos.forEach(repo => {

            repoContainer.innerHTML += `

                <div class="col-md-6 col-lg-4">

                    <div class="github-card h-100">

                        <h4>${repo.name}</h4>

                        <p class="text-secondary">
                            ${repo.description || "No description available."}
                        </p>

                        <p>
                            <strong>Language:</strong>
                            ${repo.language || "Not specified"}
                        </p>

                        <p>
                            <strong>Updated:</strong>
                            ${new Date(repo.updated_at).toLocaleDateString()}
                        </p>

                        <a href="${repo.html_url}"
                           target="_blank"
                           class="btn btn-primary mt-3">

                           <i class="bi bi-github"></i>
                           View Repository

                        </a>

                    </div>

                </div>

            `;

        });

    })
    .catch(error => {

        repoContainer.innerHTML = `
            <div class="col-12 text-center">
                <p>Unable to load GitHub repositories.</p>
            </div>
        `;

        console.error(error);

    });