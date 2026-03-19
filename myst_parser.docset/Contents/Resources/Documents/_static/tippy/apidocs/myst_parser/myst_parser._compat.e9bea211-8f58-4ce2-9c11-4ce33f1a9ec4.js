selector_to_html = {"a[href=\"#api\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.2.\u00a0\u00a0API<a class=\"headerlink\" href=\"#api\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#functions\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.1.\u00a0\u00a0Functions<a class=\"headerlink\" href=\"#functions\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#module-myst_parser._compat\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser._compat\" title=\"myst_parser._compat\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser._compat</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser._compat\" title=\"Link to this heading\">#</a></h1><p>Helpers for cross compatibility across dependency versions.</p>", "a[href=\"#module-contents\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Module Contents<a class=\"headerlink\" href=\"#module-contents\" title=\"Link to this heading\">#</a></h2><h3>1.1.\u00a0\u00a0Functions<a class=\"headerlink\" href=\"#functions\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#myst_parser._compat.findall\"]": "<dt class=\"sig sig-object py\" id=\"myst_parser._compat.findall\">\n<span class=\"sig-prename descclassname\"><span class=\"pre\">myst_parser._compat.</span></span><span class=\"sig-name descname\"><span class=\"pre\">findall</span></span><span class=\"sig-paren\">(</span><em class=\"sig-param\"><span class=\"n\"><span class=\"pre\">node</span></span><span class=\"p\"><span class=\"pre\">:</span></span><span class=\"w\"> </span><span class=\"n\"><span class=\"pre\">docutils.nodes.Element</span></span></em><span class=\"sig-paren\">)</span> <span class=\"sig-return\"><span class=\"sig-return-icon\">\u2192</span> <span class=\"sig-return-typehint\"><a class=\"reference external\" href=\"https://docs.python.org/3.11/library/collections.abc.html#collections.abc.Callable\" title=\"(in Python v3.11)\"><span class=\"pre\">collections.abc.Callable</span></a><span class=\"p\"><span class=\"pre\">[</span></span><span class=\"p\"><span class=\"pre\">...</span></span><span class=\"p\"><span class=\"pre\">,</span></span><span class=\"w\"> </span><a class=\"reference external\" href=\"https://docs.python.org/3.11/library/collections.abc.html#collections.abc.Iterable\" title=\"(in Python v3.11)\"><span class=\"pre\">collections.abc.Iterable</span></a><span class=\"p\"><span class=\"pre\">[</span></span><span class=\"pre\">docutils.nodes.Element</span><span class=\"p\"><span class=\"pre\">]</span></span><span class=\"p\"><span class=\"pre\">]</span></span></span></span><a class=\"reference internal\" href=\"../../_modules/myst_parser/_compat.html#findall\"><span class=\"viewcode-link\"><span class=\"pre\">[source]</span></span></a></dt><dd><p>Iterate through</p></dd>"}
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
