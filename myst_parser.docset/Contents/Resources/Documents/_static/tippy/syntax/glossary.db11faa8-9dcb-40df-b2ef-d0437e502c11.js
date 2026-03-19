selector_to_html = {"a[href=\"#length-units\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Length Units<a class=\"headerlink\" href=\"#length-units\" title=\"Link to this heading\">#</a></h2><p>The following length units are supported by the reStructuredText\nparser:</p>", "a[href=\"#percentage-units\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2.\u00a0\u00a0Percentage Units<a class=\"headerlink\" href=\"#percentage-units\" title=\"Link to this heading\">#</a></h2><p>Percentage values have a percent sign (\u201c%\u201d) as unit.  Percentage\nvalues are relative to other values, depending on the context in which\nthey occur.</p>", "a[href=\"#glossary\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Glossary<a class=\"headerlink\" href=\"#glossary\" title=\"Link to this heading\">#</a></h1><h2>1.\u00a0\u00a0Length Units<a class=\"headerlink\" href=\"#length-units\" title=\"Link to this heading\">#</a></h2><p>The following length units are supported by the reStructuredText\nparser:</p>"}
skip_classes = ["headerlink", "sd-stretched-link", "sd-rounded-pill"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(`article.bd-article ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false,

            });
        };
    };
    console.log("tippy tips loaded!");
};
