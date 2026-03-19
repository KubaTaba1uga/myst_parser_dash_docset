selector_to_html = {"a[href=\"#test-tools\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Test tools<a class=\"headerlink\" href=\"#test-tools\" title=\"Link to this heading\">#</a></h2><p><a class=\"reference external\" href=\"https://pytest-regressions.readthedocs.io\"><strong>pytest-regressions</strong></a> is a pytest plugin\nthat is used in the test suite, to maintain tests that generate lots of data.\nIn particular, they are used in the syntax testing to generate tests for AST trees\nwhich may change in the future due to changes/additions to the data captured by the parser.\nFor example, after writing:</p>", "a[href=\"#testing-infrastructure\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Testing Infrastructure<a class=\"headerlink\" href=\"#testing-infrastructure\" title=\"Link to this heading\">#</a></h1><p>Where possible, additions to the code should be carried out in a\n<a class=\"reference external\" href=\"https://en.wikipedia.org/wiki/Test-driven_development\">test-driven development</a>\nmanner:</p>"}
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
