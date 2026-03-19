selector_to_html = {"a[href=\"#submodules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Submodules<a class=\"headerlink\" href=\"#submodules\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#module-myst_parser.mdit_to_docutils\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.mdit_to_docutils\" title=\"myst_parser.mdit_to_docutils\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.mdit_to_docutils</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.mdit_to_docutils\" title=\"Link to this heading\">#</a></h1><p>Conversion of Markdown-it tokens to docutils AST.</p><p>These renderers take the markdown-it parsed token stream\nand convert it to the docutils AST.\nThe sphinx renderer is a subclass of the docutils one,\nwith some additional methods only available\n<em>via</em> sphinx e.g. multi-document cross-referencing.</p>", "a[href=\"myst_parser.mdit_to_docutils.transforms.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.mdit_to_docutils.transforms\" title=\"myst_parser.mdit_to_docutils.transforms\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.mdit_to_docutils.transforms</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.mdit_to_docutils.transforms\" title=\"Link to this heading\">#</a></h1><p>Directives that can be applied to both Sphinx and docutils.</p>", "a[href=\"myst_parser.mdit_to_docutils.base.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.mdit_to_docutils.base\" title=\"myst_parser.mdit_to_docutils.base\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.mdit_to_docutils.base</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.mdit_to_docutils.base\" title=\"Link to this heading\">#</a></h1><p>Convert Markdown-it tokens to docutils nodes.</p>", "a[href=\"myst_parser.mdit_to_docutils.sphinx_.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.mdit_to_docutils.sphinx_\" title=\"myst_parser.mdit_to_docutils.sphinx_\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.mdit_to_docutils.sphinx_</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.mdit_to_docutils.sphinx_\" title=\"Link to this heading\">#</a></h1><p>Convert Markdown-it tokens to docutils nodes, including sphinx specific elements.</p>", "a[href=\"myst_parser.mdit_to_docutils.html_to_nodes.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.mdit_to_docutils.html_to_nodes\" title=\"myst_parser.mdit_to_docutils.html_to_nodes\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.mdit_to_docutils.html_to_nodes</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.mdit_to_docutils.html_to_nodes\" title=\"Link to this heading\">#</a></h1><p>Convert HTML to docutils nodes.</p>"}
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
