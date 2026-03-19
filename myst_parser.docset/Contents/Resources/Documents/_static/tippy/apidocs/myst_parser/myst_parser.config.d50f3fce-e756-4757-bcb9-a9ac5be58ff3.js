selector_to_html = {"a[href=\"#module-myst_parser.config\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.config\" title=\"myst_parser.config\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.config</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.config\" title=\"Link to this heading\">#</a></h1><p>This module holds the global configuration for the parser <code class=\"docutils literal notranslate\"><span class=\"pre\">MdParserConfig</span></code>.</p>", "a[href=\"#submodules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Submodules<a class=\"headerlink\" href=\"#submodules\" title=\"Link to this heading\">#</a></h2>", "a[href=\"myst_parser.config.dc_validators.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.config.dc_validators\" title=\"myst_parser.config.dc_validators\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.config.dc_validators</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.config.dc_validators\" title=\"Link to this heading\">#</a></h1><p>Validators for dataclasses, mirroring those of <a class=\"github reference external\" href=\"https://github.com/python-attrs/attrs\">python-attrs/attrs</a>.</p>", "a[href=\"myst_parser.config.main.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.config.main\" title=\"myst_parser.config.main\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.config.main</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.config.main\" title=\"Link to this heading\">#</a></h1><p>The configuration for the myst parser.</p>"}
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
