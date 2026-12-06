interface WikipediaPage {
    title: string;
    extract?: string;
    thumbnail?: {
        source: string;
    };
}

export async function getWikipediaData(title: string) {
    const params = new URLSearchParams({
        action: "query",
        titles: title,
        prop: "extracts|pageimages",
        exintro: "1",
        explaintext: "1",
        pithumbsize: "1200",
        redirects: "1",
        format: "json",
        formatversion: "2",
        origin: "*"
    });

    const response = await fetch(
        `https://en.wikipedia.org/w/api.php?${params}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch Wikipedia data");
    }

    const data = await response.json();
    const page: WikipediaPage = data.query.pages[0];

    return {
        description: page.extract || "No description available.",
        image: page.thumbnail?.source || null
    };
}