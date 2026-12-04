---
layout: post
title: About
permalink: /about/
comments: true
gallery_images:
  - birthday.JPG
  - diwali.JPEG
  - mammoth.JPG
  - tennis.jpeg
  - colorado.jpg
  - grand_canyon.jpeg
  - yosemite.jpeg
  - parasailing.JPG
  - taj_mahal.jpeg
  - diwali2026.jpeg
  - rocky_mountain.jpeg
  - sydney.jpeg
---

<!-- markdownlint-disable MD033 -->

## As a conversation Starter

I was born and raised here in San Diego, California.

<comment>
Flags are made using Wikipedia images
</comment>

<!-- The OCS grid grammar styles the container; JavaScript uses its id to add locations. -->
<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>

<script>
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container"); // This container connects to the HTML div

    // 2. Define a JavaScript object for our http source and our data rows for the Living in the World grid
    var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
    var living_in_the_world = [
        {"flag": "0/01/Flag_of_California.svg", "greeting": "WASSUP", "description": "California - forever"}
        {"flag"; "/0/03/Flag_of_Italy.svg", "greeting": "Pura Vida", "description": "Costa Rica"},
    
    ];

    // 3a. The OCS card grid adjusts its columns to the available space.

    // 3b. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        // Create a grid cell for each location
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";
        // Add "img" HTML tag for the flag
        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag; // concatenate the source and flag
        img.alt = location.flag + " Flag"; // add alt text for accessibility

        // Add "p" HTML tag for the description
        var description = document.createElement("p");
        description.textContent = location.description; // extract the description

        // Add "p" HTML tag for the greeting
        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;  // extract the greeting

        // Append img and p HTML tags to the grid item DIV
        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        // Append the grid item DIV to the container DIV
        container.appendChild(gridItem);
    }
</script>

### Life in San Diego

Here are the school's I have been too:

- 🏫 I went to Stone Ranch for Preschool
- 🏫 I went to Monterey Ridge for Elementary School
- 🏫 I went to Oak Valley for Middle School
- ☀️ I've lived in San Diego all my life and love the weather here!!!
- 🏖️ Going to the beach and hiking on the beautiful trails here is something I love doing
- 🎾 I also play tennis and am on the Del Norte Girl's Varsity

### About mui Family

- Both my parents and immigrants from India and moved to San Diego in 2006
- A lot of my family is spread around in India, Australia, Florida, and New Jersey
- I have a pretty huge family and there are many people from around my grandparent's villages who have the same last name as me but aren't related
- My grandparents have lived with me for all my life and have had a big part of my childhood
- My grandma taught me her native language of Gujrati
- I don't have any siblings but I have 2 cousins who life in Del Sur
- Me and my family love to travel around and have been to Australia, Italy, India, Costa Rica, and Swizerland
- In the United States, me and my family have been to 19 national parks and love exploring in nature
- The gallery of pics has some of my family, culture, and memories
<comment>
Gallery of Pics
</comment>
{% comment %}
Assign the one-per-line front matter list for the gallery iteration.
{% endcomment %}
{% assign gallery_images = page.gallery_images %}
<div class="ocs__grid ocs__grid--gallery">
  {% comment %}
  Render one OCS thumbnail for each filename in the list.{% endcomment %}
  {% for image in gallery_images %}
  <div class="ocs__grid-cell">
    <div class="ocs__image-frame ocs__image-frame--cover ocs__image-frame--thumbnail">
      <img src="{{site.baseurl}}/images/about/{{image}}" alt="Image {{forloop.index}}">
    </div>
  </div>
  {% endfor %}
</div>
