selector_to_html = {"a[href=\"#submodules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Submodules<a class=\"headerlink\" href=\"#submodules\" title=\"Link to this heading\">#</a></h2>", "a[href=\"myst_parser.sphinx_ext.myst_refs.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.sphinx_ext.myst_refs\" title=\"myst_parser.sphinx_ext.myst_refs\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.sphinx_ext.myst_refs</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.sphinx_ext.myst_refs\" title=\"Link to this heading\">#</a></h1><p>A post-transform for overriding the behaviour of sphinx reference resolution.</p><p>This is applied to MyST type references only, such as <code class=\"docutils literal notranslate\"><span class=\"pre\">[text](target)</span></code>,\nand allows for nested syntax</p>", "a[href=\"myst_parser.sphinx_ext.main.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.sphinx_ext.main\" title=\"myst_parser.sphinx_ext.main\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.sphinx_ext.main</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.sphinx_ext.main\" title=\"Link to this heading\">#</a></h1><p>The setup for the sphinx extension.</p>", "a[href=\"myst_parser.sphinx_ext.directives.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.sphinx_ext.directives\" title=\"myst_parser.sphinx_ext.directives\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.sphinx_ext.directives</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.sphinx_ext.directives\" title=\"Link to this heading\">#</a></h1><p>MyST specific directives</p>", "a[href=\"#module-myst_parser.sphinx_ext\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.sphinx_ext\" title=\"myst_parser.sphinx_ext\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.sphinx_ext</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.sphinx_ext\" title=\"Link to this heading\">#</a></h1><p>Sphinx extension for myst_parser.</p>", "a[href=\"myst_parser.sphinx_ext.mathjax.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.sphinx_ext.mathjax\" title=\"myst_parser.sphinx_ext.mathjax\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.sphinx_ext.mathjax</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.sphinx_ext.mathjax\" title=\"Link to this heading\">#</a></h1><p>Overrides to <code class=\"docutils literal notranslate\"><span class=\"pre\">sphinx.ext.mathjax</span></code></p><p>This fixes two issues:</p>"}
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
