const documents = [

    {
        title: "Declaration of Independence",
        type: "Declaration",
        date: "1971",
        description: "Official declaration announcing the independence of Bangladesh.",
        source: "Bangladesh Government Archives",
        relevance: "Very High"
    },

    {
        title: "Mujibnagar Government Letter",
        type: "Letter",
        date: "1971",
        description: "Official correspondence issued by the provisional government.",
        source: "National Archives",
        relevance: "High"
    },

    {
        title: "Peace Treaty",
        type: "Treaty",
        date: "1972",
        description: "Treaty signed after the Liberation War.",
        source: "Government Records",
        relevance: "Medium"
    }

];

function displayDocuments() {

    const container = document.getElementById("documentList");

    container.innerHTML = "";

    const type = document.getElementById("typeFilter").value;
    const date = document.getElementById("dateFilter").value;

    documents.forEach(doc => {

        if ((type === "All" || doc.type === type) &&
            (date === "All" || doc.date === date)) {

            container.innerHTML += `

<div class="document">

<h3>${doc.title}</h3>

<p><strong>Type:</strong> ${doc.type}</p>

<p><strong>Date:</strong> ${doc.date}</p>

<p><strong>Description:</strong> ${doc.description}</p>

<p><strong>Source:</strong> ${doc.source}</p>

<p><strong>Relevance:</strong> ${doc.relevance}</p>

</div>

`;

        }

    });

}

displayDocuments();

document.getElementById("typeFilter")
    .addEventListener("change", displayDocuments);

document.getElementById("dateFilter")
    .addEventListener("change", displayDocuments);


/* Gallery Filter */

function filterGallery(category) {

    const photos = document.querySelectorAll(".photo");

    photos.forEach(photo => {

        if (category === "all") {

            photo.style.display = "block";

        }
        else {

            if (photo.classList.contains(category))
                photo.style.display = "block";
            else
                photo.style.display = "none";

        }

    });

}


/* Image Zoom */

function zoomImage(image) {

    document.getElementById("imageModal").style.display = "block";

    document.getElementById("modalImage").src = image.src;

}

function closeModal() {

    document.getElementById("imageModal").style.display = "none";

}


/* Contact Form */

document
    .getElementById("contactForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();

    });