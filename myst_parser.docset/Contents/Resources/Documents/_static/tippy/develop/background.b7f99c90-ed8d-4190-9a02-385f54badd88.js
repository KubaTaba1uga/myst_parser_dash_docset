selector_to_html = {"a[href=\"#why-did-we-create-myst-markdown\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Why did we create MyST markdown?<a class=\"headerlink\" href=\"#why-did-we-create-myst-markdown\" title=\"Link to this heading\">#</a></h2><p>While markdown is ubiquitous, it is not powerful enough for writing modern,\nfully-featured documentation. Some flavors of markdown support features needed for this,\nbut there is no community standard around various syntactic choices for these features.</p><p>Sphinx is a documentation generation framework written in Python. It heavily-utilizes\nreStructuredText syntax, which is another markup language for writing documents. In\nparticular, Sphinx defines two extension points that are extremely useful:\n<strong><a class=\"reference external\" href=\"https://www.sphinx-doc.org/en/master/usage/restructuredtext/basics.html#rst-roles\" title=\"(in Sphinx v9.1.0)\"><span class=\"xref std std-ref\">in-line roles</span></a></strong> and <strong><a class=\"reference external\" href=\"https://www.sphinx-doc.org/en/master/usage/restructuredtext/basics.html#rst-directives\" title=\"(in Sphinx v9.1.0)\"><span class=\"xref std std-ref\">block-level directives</span></a></strong>.</p>", "a[href=\"#the-relationship-between-myst-restructuredtext-and-sphinx\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2.\u00a0\u00a0The relationship between MyST, reStructuredText, and Sphinx<a class=\"headerlink\" href=\"#the-relationship-between-myst-restructuredtext-and-sphinx\" title=\"Link to this heading\">#</a></h2><p>MyST markdown provides a markdown equivalent of the reStructuredText syntax,\nmeaning that you can do anything in MyST that you can do with reStructuredText.</p><p>The Sphinx documentation engine supports a number of different input types. By default,\nSphinx reads <strong>reStructuredText</strong> (<code class=\"docutils literal notranslate\"><span class=\"pre\">.rst</span></code>) files. Sphinx uses a <strong>parser</strong> to parse input files\ninto its own internal document model (which is provided by a core Python project,\n<a class=\"reference external\" href=\"https://docutils.sourceforge.io/\">docutils</a>).</p>", "a[href=\"#background\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Background<a class=\"headerlink\" href=\"#background\" title=\"Link to this heading\">#</a></h1><p>These sections discuss high-level questions about the MyST ecosystem, and explain a few decisions made in the project.</p>"}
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
