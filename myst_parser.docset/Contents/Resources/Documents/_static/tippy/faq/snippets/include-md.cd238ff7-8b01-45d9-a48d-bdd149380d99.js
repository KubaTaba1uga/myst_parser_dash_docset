selector_to_html = {"a[href=\"../index.html#howto-autodoc\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.5.\u00a0\u00a0Use <code class=\"docutils literal notranslate\"><span class=\"pre\">sphinx.ext.autodoc</span></code> in Markdown files<a class=\"headerlink\" href=\"#use-sphinx-ext-autodoc-in-markdown-files\" title=\"Link to this heading\">#</a></h3><p>See <a class=\"reference internal\" href=\"../../syntax/code_and_apis.html#syntax-apis\"><span class=\"std std-ref\">Documenting whole APIs</span></a> for this information.</p>"}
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
