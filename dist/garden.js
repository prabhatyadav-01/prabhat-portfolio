// Place trees in the margins at intervals along the page. Scroll position drives
// both the branches' arrival and the staggered opening of individual flowers.
(() => {
  const garden = document.querySelector(".plum-garden");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const trees = [12, 27, 42, 58, 72, 85].map((position, index) => {
    const tree = document.createElement("div");
    tree.className = index % 2 ? "plum-tree" : "plum-tree from-right";
    tree.style.top = index === 0 ? "clamp(65px, 13vh, 135px)" : position + "%";
    tree.append(createPlumTree(index % 3));
    garden.append(tree);
    return tree;
  });

  let frame = 0;
  function update() {
    frame = 0;
    if (reducedMotion.matches) return;
    const height = window.innerHeight;
    const tops = trees.map(tree => tree.getBoundingClientRect().top);
    trees.forEach((tree, index) => {
      const progress = Math.max(0, Math.min(1, (height - tops[index]) / (height * .62)));
      if (tree.dataset.progress === progress.toFixed(3)) return;
      tree.dataset.progress = progress.toFixed(3);
      const direction = tree.classList.contains("from-right") ? 1 : -1;
      tree.style.setProperty("--entry-offset", direction * (1 - progress) ** 2 * 105 + "%");
      tree.style.setProperty("--bloom", progress.toFixed(3));
    });
  }
  function queueUpdate() {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(update);
  }
  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate);
  new ResizeObserver(queueUpdate).observe(garden);
  reducedMotion.addEventListener("change", queueUpdate);
  update();
})();
