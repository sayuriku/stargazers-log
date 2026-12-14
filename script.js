const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    if (repositories.length === 0) {
      listStatus.textContent = "No starred repositories yet.";
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repository-card";

      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.name;

      const description = document.createElement("p");
      description.textContent = repository.description;

      const date = document.createElement("time");
      date.dateTime = repository.starred_at;
      date.textContent = `Starred ${repository.starred_at}`;

      item.append(link, description, date);
      fragment.append(item);
    }

    repositoryList.append(fragment);
    listStatus.remove();
  } catch (error) {
    listStatus.textContent = "Unable to load starred repositories. Please try again later.";
    console.error(error);
  }
}

loadRepositories();
