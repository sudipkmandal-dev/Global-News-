//  fetch news code in using api key and url

    fetch("https://newsapi.org/v2/everything?q=india&apiKey=7775e332779d41489cce3d7fcc45eedc")
      .then(res => res.json())
      .then(data => {
        let newsList = data.articles;
        let t = "";

        newsList.forEach(e => {
          const imageUrl = e.urlToImage;

          t += `
            <div class="card">
              <img src="${imageUrl}" alt="news image">
              <h3>${e.title}</h3>
              <p>${e.description}</p>
              <a href="${e.url}">Read More</a>
            </div>`;
        });

        document.getElementById("p").innerHTML = t;
      })
