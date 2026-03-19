selector_to_html = {"a[href=\"#module-myst_parser.docutils_\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.docutils_\" title=\"myst_parser.docutils_\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.docutils_</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.docutils_\" title=\"Link to this heading\">#</a></h1><p>A module for compatibility with the docutils&gt;=0.17 <cite>include</cite> directive, in RST documents:</p><p>For example:</p>"}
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
