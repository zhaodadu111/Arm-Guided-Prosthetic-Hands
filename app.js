(() => {
  function icons() { window.lucide.createIcons(); }
  const chapters = [
    [0, "Framework overview", ""], [34.533333, "T1  Apple to plate", "Seen"],
    [44.5, "T2  Apple to table", "Unseen"], [77.433333, "T3  Toys to box", "Unseen"],
    [108.166667, "T4  Seen cups", "Seen"], [128.866667, "T5  New-color cups", "Unseen"],
    [182.533333, "T6  Water pouring", "Unseen"]
  ];
  const full = document.getElementById("film");
  const chapterBox = document.getElementById("chapters");
  const chapterButtons = chapters.map(([time, title, exposure]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chapter";
    const stamp = document.createElement("span");
    stamp.className = "stamp";
    const seconds = Math.floor(time);
    stamp.textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2,"0");
    const label = document.createElement("span");
    label.textContent = title;
    const seen = document.createElement("small");
    seen.textContent = exposure;
    if (exposure === "Unseen") seen.className = "un";
    button.append(stamp, label, seen);
    chapterBox.append(button);
    button.addEventListener("click", () => {
      const seek = () => { full.currentTime = time; syncChapter(); };
      if (full.readyState) seek();
      else full.addEventListener("loadedmetadata",seek,{once:true});
      full.play().catch(() => {});
    });
    return button;
  });
  function syncChapter() {
    let active = 0;
    chapters.forEach(([start], i) => { if (full.currentTime + 0.001 >= start) active = i; });
    chapterButtons.forEach((b,i) => b.setAttribute("aria-current", String(i === active)));
  }
  full.addEventListener("timeupdate",syncChapter);
  full.addEventListener("seeked",syncChapter);
  syncChapter();
  icons();
})();
