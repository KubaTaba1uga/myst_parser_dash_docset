selector_to_html = {"a[href=\"configuration.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Configuration<a class=\"headerlink\" href=\"#configuration\" title=\"Link to this heading\">#</a></h1><p>MyST parsing can be configured at both the global and individual document level,\nwith the most specific configuration taking precedence.</p>", "a[href=\"intro.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\ud83d\ude80 Get Started<a class=\"headerlink\" href=\"#get-started\" title=\"Link to this heading\">#</a></h1><p>This page gives a quick overview of how to get started with MyST Markdown, and how to use it within Docutils and Sphinx.</p>", "a[href=\"#overview\"]": "<h1 class=\"sd-d-none tippy-header\" style=\"margin-top: 0;\">\ud83d\udd0e Overview<a class=\"headerlink\" href=\"#overview\" title=\"Link to this heading\">#</a></h1><p class=\"rubric\">Additional resources</p>", "a[href=\"syntax/roles-and-directives.html#roles-directives\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Roles and Directives<a class=\"headerlink\" href=\"#roles-and-directives\" title=\"Link to this heading\">#</a></h1><p>Roles and directives provide a way to extend the syntax of MyST in an unbound manner,\nby interpreting a chuck of text as a specific type of markup, according to its name.</p><p>Mostly all\n<a class=\"reference external\" href=\"https://docutils.sourceforge.io/docs/ref/rst/roles.html\">docutils roles</a>,\n<a class=\"reference external\" href=\"https://docutils.sourceforge.io/docs/ref/rst/directives.html\">docutils directives</a>,\n<a class=\"reference external\" href=\"https://www.sphinx-doc.org/en/master/usage/restructuredtext/roles.html\" title=\"Sphinx 9.1.0\">Sphinx roles</a>, or\n<a class=\"reference external\" href=\"https://www.sphinx-doc.org/en/master/usage/restructuredtext/directives.html\" title=\"Sphinx 9.1.0\">Sphinx directives</a>\ncan be used in MyST.</p>", "a[href=\"syntax/typography.html#syntax-core\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Typography<a class=\"headerlink\" href=\"#typography\" title=\"Link to this heading\">#</a></h1><p>MyST is a strict superset of the <a class=\"reference external\" href=\"https://spec.commonmark.org/\">CommonMark syntax specification</a>.\nIt adds features focussed on scientific and technical documentation authoring, as detailed below.</p>", "a[href=\"live-preview.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u26a1 Live Preview<a class=\"headerlink\" href=\"#live-preview\" title=\"Link to this heading\">#</a></h1><p>This is a live preview of the MyST Markdown <a class=\"reference internal\" href=\"docutils.html\"><span class=\"std std-doc\">docutils renderer</span></a>.\nYou can edit the text/configuration below and see the live output.</p>"}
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
