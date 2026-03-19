selector_to_html = {"a[href=\"#code-style\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2.\u00a0\u00a0Code Style<a class=\"headerlink\" href=\"#code-style\" title=\"Link to this heading\">#</a></h2><p>Code style is tested using <a class=\"reference external\" href=\"http://flake8.pycqa.org\">flake8</a>,\nwith the configuration set in <code class=\"docutils literal notranslate\"><span class=\"pre\">.flake8</span></code>,\nand code formatted with <a class=\"reference external\" href=\"https://github.com/ambv/black\">black</a>.</p><p>Installing with <code class=\"docutils literal notranslate\"><span class=\"pre\">myst-parser[code_style]</span></code> makes the <a class=\"reference external\" href=\"https://pre-commit.com/\">pre-commit</a>\npackage available, which will ensure this style is met before commits are submitted, by reformatting the code\nand testing for lint errors.\nIt can be setup by:</p>", "a[href=\"#testing\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3.\u00a0\u00a0Testing<a class=\"headerlink\" href=\"#testing\" title=\"Link to this heading\">#</a></h2><p>For code tests, myst-parser uses <a class=\"reference external\" href=\"https://docs.pytest.org\">pytest</a>:</p>", "a[href=\"#contributing\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Contributing<a class=\"headerlink\" href=\"#contributing\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference external\" href=\"https://github.com/executablebooks/MyST-Parser\"><img alt=\"Github-CI\" src=\"https://github.com/executablebooks/MyST-Parser/workflows/continuous-integration/badge.svg?branch=master\"/></a>\n<a class=\"reference external\" href=\"https://codecov.io/gh/executablebooks/MyST-Parser\"><img alt=\"Coverage Status\" src=\"https://codecov.io/gh/executablebooks/MyST-Parser/branch/master/graph/badge.svg\"/></a>\n<a class=\"reference external\" href=\"https://myst-parser.readthedocs.io/en/latest/?badge=latest\"><img alt=\"Documentation Status\" src=\"https://readthedocs.org/projects/myst-parser/badge/?version=latest\"/></a>\n<a class=\"reference external\" href=\"https://github.com/ambv/black\"><img alt=\"Code style: black\" src=\"https://img.shields.io/badge/code%20style-black-000000.svg\"/></a></p><p>We welcome all contributions!\nSee the <a class=\"reference external\" href=\"https://executablebooks.org/en/latest/contributing.html\">EBP Contributing Guide</a> for general details, and below for guidance specific to MyST-Parser.</p>", "a[href=\"test_infrastructure.html#develop-testing\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Testing Infrastructure<a class=\"headerlink\" href=\"#testing-infrastructure\" title=\"Link to this heading\">#</a></h1><p>Where possible, additions to the code should be carried out in a\n<a class=\"reference external\" href=\"https://en.wikipedia.org/wiki/Test-driven_development\">test-driven development</a>\nmanner:</p>", "a[href=\"#install-for-development\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Install for development<a class=\"headerlink\" href=\"#install-for-development\" title=\"Link to this heading\">#</a></h2><p>To install <code class=\"docutils literal notranslate\"><span class=\"pre\">myst-parser</span></code> for development, take the following steps:</p>"}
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
