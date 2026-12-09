import me from "./me.json" with { type: "json" };
import meta from "./meta.json" with { type: "json" };
import media from "./media.json" with { type: "json" };
import resume from "./resume.js";

const location = me.location ? ` in ${me.location.city}` : "";

export default {
    "@context": "https://schema.org",
    "@type": "Website",
    "name": me.name,
    "headline": me.name,
    "description": `${resume.basics.label}${location}`,
    "url": meta.url,
    "image": `${meta.url}/assets/img/${me.avatar}`,
    "author": { "@type": "Person", "name": me.name },
    "sameAs": media.map(social => social.url),
};
