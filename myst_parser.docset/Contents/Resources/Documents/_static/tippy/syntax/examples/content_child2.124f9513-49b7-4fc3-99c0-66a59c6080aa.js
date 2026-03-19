selector_to_html = {"a[href=\"#sub-heading\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1.\u00a0\u00a0Sub heading<a class=\"headerlink\" href=\"#sub-heading\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#content-child-2\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Content child 2<a class=\"headerlink\" href=\"#content-child-2\" title=\"Link to this heading\">#</a></h1><h2>1.\u00a0\u00a0Sub heading<a class=\"headerlink\" href=\"#sub-heading\" title=\"Link to this heading\">#</a></h2>"}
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
