selector_to_html = {"a[href=\"#live-preview\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u26a1 Live Preview<a class=\"headerlink\" href=\"#live-preview\" title=\"Link to this heading\">#</a></h1><p>This is a live preview of the MyST Markdown <a class=\"reference internal\" href=\"docutils.html\"><span class=\"std std-doc\">docutils renderer</span></a>.\nYou can edit the text/configuration below and see the live output.</p>", "a[href=\"docutils.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Single Page Builds<a class=\"headerlink\" href=\"#single-page-builds\" title=\"Link to this heading\">#</a></h1><p>Sphinx, and thus MyST-Parser, is built on top of the <a class=\"reference external\" href=\"https://docutils.sourceforge.io/docs/\">Docutils</a> package.\nMyST-Parser offers a renderer, parser and CLI-interface for working directly with Docutils, independent of Sphinx, as described below.</p>"}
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
