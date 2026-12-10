/**
 * Load the shared TOP artwork while keeping the SVG nodes available to the
 * handwriting and collage animations. The surrounding page stays static HTML.
 */
export async function loadArtwork() {
  const url = new URL("./artwork/hero-motion.svg", import.meta.url);
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Artwork unavailable");
    const source = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
    const targets = [...document.querySelectorAll("[data-artwork]")].map((element) => {
      const artwork = source.getElementById(element.dataset.artwork);
      if (!artwork) throw new Error("Artwork element unavailable");
      return { element, artwork };
    });
    const filter = source.getElementById("ink-filter");
    if (!filter) throw new Error("Ink filter unavailable");

    document.querySelector(".headline").before(document.importNode(filter, true));
    for (const { element, artwork } of targets) {
      const duration = artwork.getAttribute("data-write-duration");
      if (duration) {
        element.dataset.writeDuration = duration;
        element.setAttribute("filter", "url(#kv-marker-bold)");
      }
      for (const image of artwork.querySelectorAll("image[href]")) {
        image.setAttribute("href", new URL(image.getAttribute("href"), url).href);
      }
      element.replaceChildren(
        ...[...artwork.childNodes].map((node) => document.importNode(node, true)),
      );
    }
    return true;
  } catch {
    document.body.classList.add("artwork-unavailable");
    return false;
  }
}

/** Apply the type treatment to editable text in the section headings. */
export function prepareWaveHeadings() {
  for (const heading of document.querySelectorAll("h2")) {
    const lines = [...heading.querySelectorAll(".wave-title, .heading-wave-line")];
    if (!lines.length) continue;

    const copy = lines.map((line) => line.textContent.trim());
    heading.setAttribute("aria-label", copy.join(" "));
    lines.forEach((line, index) => {
      line.setAttribute("aria-hidden", "true");
      const letters = Array.from(copy[index], (character) => {
        const letter = document.createElement("span");
        letter.textContent = character;
        return letter;
      });
      line.replaceChildren(...letters);
    });
  }
}
