selector_to_html = {"a[href=\"#a-renderer-for-markdown-it-tokens\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0A Renderer for markdown-it tokens<a class=\"headerlink\" href=\"#a-renderer-for-markdown-it-tokens\" title=\"Link to this heading\">#</a></h2><p>At a high level, the MyST parser is an extension of the Markdown-It-Py project. Markdown-It-Py\nis a well-structured Python parser for CommonMark text. It also defines an extension\npoint to include more syntax in parsed files. The MyST parser uses this extension\npoint to define its own syntax options (e.g., for Sphinx roles and directives).</p><p>The result of this parser is a markdown-it token stream.</p>", "a[href=\"#a-docutils-renderer\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2.\u00a0\u00a0A docutils renderer<a class=\"headerlink\" href=\"#a-docutils-renderer\" title=\"Link to this heading\">#</a></h2><p>The MyST parser also defines a docutils renderer for the markdown-it token stream.\nThis allows us to convert parsed elements of a MyST markdown file into docutils.</p>", "a[href=\"#the-myst-implementation-architecture\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">The MyST implementation architecture<a class=\"headerlink\" href=\"#the-myst-implementation-architecture\" title=\"Link to this heading\">#</a></h1><p>This page describes implementation details to help you understand the structure\nof the project.</p>", "a[href=\"#a-sphinx-parser\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3.\u00a0\u00a0A Sphinx parser<a class=\"headerlink\" href=\"#a-sphinx-parser\" title=\"Link to this heading\">#</a></h2><p>Finally, the MyST parser provides a parser for Sphinx, the documentation generation\nsystem. This parser does the following:</p>"}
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
