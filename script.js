const fieldIds = [
  "fullName", "targetRole", "email", "phone", "location",
  "linkedin", "portfolio", "summary", "experience", "education", "skills"
];

const fields = Object.fromEntries(fieldIds.map(id => [id, document.getElementById(id)]));

const preview = {
  name: document.getElementById("previewName"),
  role: document.getElementById("previewRole"),
  contact: document.getElementById("previewContact"),
  links: document.getElementById("previewLinks"),
  summary: document.getElementById("previewSummary"),
  experience: document.getElementById("previewExperience"),
  education: document.getElementById("previewEducation"),
  skills: document.getElementById("previewSkills")
};

function setText(element, value, fallback) {
  element.textContent = value.trim() || fallback;
}

function updatePreview() {
  setText(preview.name, fields.fullName.value, "Seu Nome");
  setText(preview.role, fields.targetRole.value, "Cargo desejado");
  setText(preview.summary, fields.summary.value, "Preencha a seção “Sobre mim” para visualizar seu perfil aqui.");
  setText(preview.experience, fields.experience.value, "Adicione suas experiências profissionais, projetos ou atividades relevantes.");
  setText(preview.education, fields.education.value, "Adicione sua formação acadêmica.");

  preview.contact.replaceChildren();
  [fields.email.value, fields.phone.value, fields.location.value]
    .map(value => value.trim())
    .filter(Boolean)
    .forEach(value => {
      const span = document.createElement("span");
      span.textContent = value;
      preview.contact.appendChild(span);
    });

  if (!preview.contact.children.length) {
    ["seu@email.com", "(00) 00000-0000", "Sua cidade - UF"].forEach(value => {
      const span = document.createElement("span");
      span.textContent = value;
      preview.contact.appendChild(span);
    });
  }

  preview.links.replaceChildren();
  [["LinkedIn", fields.linkedin.value], ["Portfólio", fields.portfolio.value]]
    .filter(([, value]) => value.trim())
    .forEach(([label, value]) => {
      const link = document.createElement("a");
      link.href = value.trim();
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = label;
      preview.links.appendChild(link);
    });

  preview.skills.replaceChildren();
  const skills = fields.skills.value.split(",").map(skill => skill.trim()).filter(Boolean);
  (skills.length ? skills : ["HTML", "CSS", "JavaScript"]).forEach(addSkill);
}

function addSkill(skill) {
  const tag = document.createElement("span");
  tag.className = "skill-tag";
  tag.textContent = skill;
  preview.skills.appendChild(tag);
}

Object.values(fields).forEach(field => field.addEventListener("input", updatePreview));

document.getElementById("resumeForm").addEventListener("submit", event => {
  event.preventDefault();
  updatePreview();
});

document.getElementById("clearForm").addEventListener("click", () => {
  document.getElementById("resumeForm").reset();
  updatePreview();
});

document.getElementById("printResume").addEventListener("click", () => window.print());

document.getElementById("loadExample").addEventListener("click", () => {
  fields.fullName.value = "José Roberto Alves Costa";
  fields.targetRole.value = "Desenvolvedor Web";
  fields.email.value = "joseprobert2009@gmail.com";
  fields.phone.value = "(31) 99863-8090";
  fields.location.value = "São José da Lapa - MG";
  fields.linkedin.value = "https://www.linkedin.com/";
  fields.portfolio.value = "https://github.com/";
  fields.summary.value = "Estudante de desenvolvimento web em busca de oportunidades para aplicar conhecimentos em HTML, CSS e JavaScript, ampliar a experiência prática e evoluir profissionalmente na área de tecnologia.";
  fields.experience.value = "Projetos pessoais — Desenvolvimento Web\nCriação de páginas responsivas, interfaces e pequenos sistemas utilizando HTML, CSS e JavaScript.";
  fields.education.value = "Ensino Médio — Concluído\nCurso de Informática — Concluído\nCurso de desenvolvimento web — Em andamento";
  fields.skills.value = "HTML, CSS, JavaScript, Git, GitHub, Responsividade";
  updatePreview();
});

/**
 * Ponto de integração com IA.
 * Neste protótipo a função apenas simula o processamento.
 * A função pode ser trocada por um fetch() para seu backend/serviço.
 */
async function generateWithAI(text) {
  await new Promise(resolve => setTimeout(resolve, 700));
  return text.replace(/\s+/g, " ").trim().replace(/^./, char => char.toUpperCase());
}

document.getElementById("improveWithAI").addEventListener("click", async () => {
  const button = document.getElementById("improveWithAI");
  const originalLabel = button.textContent;

  if (!fields.summary.value.trim()) {
    alert("Preencha o campo “Sobre mim” antes de usar esta função.");
    fields.summary.focus();
    return;
  }

  button.disabled = true;
  button.textContent = "Processando...";

  try {
    fields.summary.value = await generateWithAI(fields.summary.value.trim());
    updatePreview();
  } catch (error) {
    console.error(error);
    alert("Não foi possível processar o texto.");
  } finally {
    button.disabled = false;
    button.textContent = originalLabel;
  }
});

/*
Exemplo da próxima etapa para IA real:

async function generateWithAI(text) {
  const response = await fetch("/api/improve-summary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  if (!response.ok) throw new Error("Falha na API");

  const data = await response.json();
  return data.text;
}
*/

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  document.getElementById("themeToggle").textContent =
    document.body.classList.contains("light-mode") ? "☾" : "☼";
});

updatePreview();
