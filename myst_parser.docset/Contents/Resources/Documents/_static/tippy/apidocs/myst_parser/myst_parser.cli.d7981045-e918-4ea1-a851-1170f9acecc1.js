selector_to_html = {"a[href=\"#api\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.2.\u00a0\u00a0API<a class=\"headerlink\" href=\"#api\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#functions\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.1.\u00a0\u00a0Functions<a class=\"headerlink\" href=\"#functions\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#module-myst_parser.cli\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><a class=\"reference internal\" href=\"#module-myst_parser.cli\" title=\"myst_parser.cli\"><code class=\"xref py py-mod docutils literal notranslate\"><span class=\"pre\">myst_parser.cli</span></code></a><a class=\"headerlink\" href=\"#module-myst_parser.cli\" title=\"Link to this heading\">#</a></h1><h2>1.\u00a0\u00a0Module Contents<a class=\"headerlink\" href=\"#module-contents\" title=\"Link to this heading\">#</a></h2><h3>1.1.\u00a0\u00a0Functions<a class=\"headerlink\" href=\"#functions\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#myst_parser.cli.print_anchors\"]": "<dt class=\"sig sig-object py\" id=\"myst_parser.cli.print_anchors\">\n<span class=\"sig-prename descclassname\"><span class=\"pre\">myst_parser.cli.</span></span><span class=\"sig-name descname\"><span class=\"pre\">print_anchors</span></span><span class=\"sig-paren\">(</span><em class=\"sig-param\"><span class=\"n\"><span class=\"pre\">args</span></span><span class=\"o\"><span class=\"pre\">=</span></span><span class=\"default_value\"><span class=\"pre\">None</span></span></em><span class=\"sig-paren\">)</span><a class=\"reference internal\" href=\"../../_modules/myst_parser/cli.html#print_anchors\"><span class=\"viewcode-link\"><span class=\"pre\">[source]</span></span></a></dt><dd></dd>", "a[href=\"#module-contents\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Module Contents<a class=\"headerlink\" href=\"#module-contents\" title=\"Link to this heading\">#</a></h2><h3>1.1.\u00a0\u00a0Functions<a class=\"headerlink\" href=\"#functions\" title=\"Link to this heading\">#</a></h3>"}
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
