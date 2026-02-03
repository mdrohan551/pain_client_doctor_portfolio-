import { useEffect } from "react";

export const useSeo = (title, description, keywords, image = "/images/og-image.jpg") => {
    useEffect(() => {
        // 1. Update Title
        if (title) document.title = `${title} `;

        const updateMeta = (name, value, isProperty = false) => {
            if (!value) return;
            const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
            let element = document.querySelector(selector);

            if (element) {
                element.setAttribute("content", value);
            } else {
                element = document.createElement("meta");
                if (isProperty) element.setAttribute("property", name);
                else element.name = name;
                element.content = value;
                document.head.appendChild(element);
            }
        };

        // 2. Standard Meta Tags
        updateMeta("description", description);
        updateMeta("keywords", keywords);

        // 3. Open Graph / Facebook (Property tags)
        updateMeta("og:title", title, true);
        updateMeta("og:description", description);
        updateMeta("og:image", image, true);
        updateMeta("og:url", window.location.href, true);
        updateMeta("og:type", "website", true);

        // 4. Twitter Cards
        updateMeta("twitter:card",image);
        updateMeta("twitter:title", title);
        updateMeta("twitter:description", description);
        updateMeta("twitter:image", image);

        // 5. Canonical URL
        let canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            canonical.setAttribute("href", window.location.href);
        } else {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            canonical.setAttribute("href", window.location.href);
            document.head.appendChild(canonical);
        }

    }, [title, description, keywords, image]);
};