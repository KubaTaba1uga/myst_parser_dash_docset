selector_to_html = {"a[href=\"#single-page-builds\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Single Page Builds<a class=\"headerlink\" href=\"#single-page-builds\" title=\"Link to this heading\">#</a></h1><p>Sphinx, and thus MyST-Parser, is built on top of the <a class=\"reference external\" href=\"https://docutils.sourceforge.io/docs/\">Docutils</a> package.\nMyST-Parser offers a renderer, parser and CLI-interface for working directly with Docutils, independent of Sphinx, as described below.</p>", "a[href=\"apidocs/myst_parser/myst_parser.parsers.docutils_.html#myst_parser.parsers.docutils_.Parser\"]": "<dt class=\"sig sig-object py\" id=\"myst_parser.parsers.docutils_.Parser\">\n<em class=\"property\"><span class=\"k\"><span class=\"pre\">class</span></span><span class=\"w\"> </span></em><span class=\"sig-prename descclassname\"><span class=\"pre\">myst_parser.parsers.docutils_.</span></span><span class=\"sig-name descname\"><span class=\"pre\">Parser</span></span><span class=\"sig-paren\">(</span><em class=\"sig-param\"><span class=\"n\"><span class=\"pre\">rfc2822</span></span><span class=\"o\"><span class=\"pre\">=</span></span><span class=\"default_value\"><span class=\"pre\">False</span></span></em>, <em class=\"sig-param\"><span class=\"n\"><span class=\"pre\">inliner</span></span><span class=\"o\"><span class=\"pre\">=</span></span><span class=\"default_value\"><span class=\"pre\">None</span></span></em><span class=\"sig-paren\">)</span><a class=\"reference internal\" href=\"_modules/myst_parser/parsers/docutils_.html#Parser\"><span class=\"viewcode-link\"><span class=\"pre\">[source]</span></span></a></dt><dd><p>Bases: <code class=\"xref py py-obj docutils literal notranslate\"><span class=\"pre\">docutils.parsers.rst.Parser</span></code></p><p>Docutils parser for Markedly Structured Text (MyST).</p><p class=\"rubric\">Initialization</p></dd>", "a[href=\"configuration.html#sphinx-config-options\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Configuration<a class=\"headerlink\" href=\"#configuration\" title=\"Link to this heading\">#</a></h1><p>MyST parsing can be configured at both the global and individual document level,\nwith the most specific configuration taking precedence.</p>"}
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
