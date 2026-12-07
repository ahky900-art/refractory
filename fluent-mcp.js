/* PyFluent-MCP dashboard helper. This is a workflow guide, not a browser-to-solver bridge. */
(() => {
  const $ = (id) => document.getElementById(id);
  const copyText = async (text, button) => {
    try {
      await navigator.clipboard.writeText(text);
      const old = button.textContent;
      button.textContent = "복사 완료";
      setTimeout(() => { button.textContent = old; }, 1400);
    } catch (e) {
      window.prompt("아래 내용을 복사하세요.", text);
    }
  };
  document.querySelectorAll("[data-fluent-copy]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = $(button.dataset.fluentCopy);
      if (target) copyText(target.textContent, button);
    });
  });
  const prompts = {
    inspect: "Use the Ansys PyFluent-MCP tools. First check session_status. If no Fluent session exists, do not launch one without asking me. Inspect the loaded case read-only: report solver_status, mesh quality, named zones/boundaries, available fields, energy model, materials, and boundary conditions. Do not modify or overwrite any file.",
    thermal: "Using the currently connected Fluent session, inspect the case and identify the refractory hot-face and cold-face wall zones. Do not assume zone names. After confirming the zones and units, extract area-weighted wall temperature and heat-flux statistics (minimum, mean, maximum) and explain the sign convention. Do not change solver settings or run a new solve without asking first.",
    sensitivity: "Prepare a controlled sensitivity study for the confirmed kiln/furnace case. Propose baseline plus one-factor-at-a-time variations for inlet gas temperature, mass flow, and wall thermal boundary condition. Before running, show the exact parameter matrix, convergence criteria, and expected computational cost for approval. Preserve the baseline case and save each scenario separately.",
    report: "Create a concise engineering report from the current Fluent session: case identity, mesh quality, solver/model settings, materials, boundary conditions, convergence evidence, energy balance, wall temperature and heat-flux results, limitations, and next validation steps. Separate measured inputs, user assumptions, and solver outputs. Do not infer refractory life or damage rate from temperature alone.",
    thermo: "Prepare a refractory thermo-structural analysis plan using a sequential one-way workflow. First inspect the Fluent thermal case read-only and identify the refractory solid zones, hot/cold faces, temperature-dependent thermal properties, mesh and transient time history. Specify export of T(x,t) and heat flux with units, coordinate system, mapping method and time-step alignment. Then define the Ansys Mechanical model: refractory layers and joints, anchors/shell/contact, reference temperature, thermal expansion alpha(T), elastic modulus E(T), Poisson ratio nu(T), density, tensile/compressive strength versus temperature, and creep/fracture data where available. Request total and directional deformation, strain, maximum principal tensile stress, compressive stress, contact pressure and stress concentrations. For brittle refractory, do not use von Mises alone as a failure criterion; compare principal tensile stress with temperature-dependent tensile strength and document fracture/thermal-shock model assumptions. Include mesh convergence, boundary-condition sensitivity, mapping validation and comparison with thermocouples, shell temperatures, measured deformation and repair records. Do not claim Mechanical was executed through Fluent MCP; identify Mechanical as a separate solver/automation integration. Do not run or overwrite files without approval."
  };
  document.querySelectorAll("[data-fluent-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = prompts[button.dataset.fluentPrompt];
      if (value) copyText(value, button);
    });
  });
  const status = $("fluent_local_status");
  if (status) status.textContent = "대시보드 브라우저는 로컬 Fluent/MCP 세션에 직접 연결되어 있지 않습니다. VS Code/Cursor에서 MCP 서버 연결 상태를 확인하세요.";
})();