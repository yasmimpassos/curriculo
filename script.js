// Cole aqui os links compartilháveis dos vídeos do Drive, um para cada seção.
const videoLinks = {
  apresentacao: "https://drive.google.com/file/d/1gpVW1tFY1B4q8OPNRQRhbFGSrUJLkKSi/view?usp=drive_link",
  objetivo: "https://drive.google.com/file/d/1kxJhxyPdPeIXZX4u1S2hW4PEjC2nRk2M/view?usp=drive_link",
  formacao: "https://drive.google.com/file/d/1j3RBVvf8fAk6tQFxN8Elctk0Qm4g9a_r/view?usp=drive_link",
  experiencia: "https://drive.google.com/file/d/1zH7k0cKCLYNPo6DxGb7ZgMreSdrOGpQC/view?usp=drive_link",
  projetos: "https://drive.google.com/file/d/1alT1IYNUNagwSP03LsErLRSIpNvj7eMW/view?usp=drive_link",
  extracurriculares: "https://drive.google.com/file/d/11w9OFEz6MQCrBU7DiyLl1xEp3Kpp9y4c/view?usp=drive_link",
  conhecimentos: "https://drive.google.com/file/d/1aKGWWnpVbMfybw0SZ1GcmaS6qH_K6jSn/view?usp=drive_link",
};

function getDriveEmbedUrl(link) {
  const trimmedLink = link.trim();
  if (!trimmedLink) return "";

  const fileId = trimmedLink.match(/(?:\/file\/d\/|[?&]id=)([\w-]+)/)?.[1];
  if (fileId) return `https://drive.google.com/file/d/${fileId}/preview`;
  if (/^https:\/\/drive\.google\.com\/.*\/preview(?:[?#].*)?$/.test(trimmedLink)) return trimmedLink;
  return "";
}

document.querySelectorAll(".video-panel").forEach((panel) => {
  const sectionName = panel.dataset.video;
  const sectionTitle = panel.getAttribute("aria-label").replace("Vídeo em Libras: ", "");
  const embedUrl = getDriveEmbedUrl(videoLinks[sectionName] ?? "");

  if (embedUrl) {
    const player = document.createElement("iframe");
    player.src = embedUrl;
    player.title = `Vídeo em Libras: ${sectionTitle}`;
    player.loading = "lazy";
    player.allow = "autoplay; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    panel.append(player);
    return;
  }

  const placeholder = document.createElement("div");
  placeholder.className = "video-placeholder";
  placeholder.setAttribute("role", "status");
  placeholder.innerHTML = "<span class=\"play-mark\" aria-hidden=\"true\">▶</span><strong>Vídeo em Libras</strong><span>Adicione o link do Drive desta seção em <code>script.js</code>.</span>";
  panel.append(placeholder);
});

const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const sections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(() => {
  const activeSection = sections
    .filter((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= window.innerHeight * 0.4 && bounds.bottom > 64;
    })
    .at(-1);

  if (!activeSection) return;
  navigationLinks.forEach((link) => {
    if (link.hash === `#${activeSection.id}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}, { rootMargin: "-1px 0px -65% 0px" });

sections.forEach((section) => sectionObserver.observe(section));