// Simplified redraws of the Ventanilla Social homepage, before and after the redesign.
export const govNew = `
  <div class="gov-bar">GOV.CO</div>
  <div class="gov-nav"><span>Consultar</span><span>RUI</span><span>Ayuda</span><b>Ingresar</b></div>
  <div class="gov-hero"><strong>Consulte su clasificación en el RUI</strong><p>Sin iniciar sesión y en lenguaje claro.</p><i>Consultar mi clasificación</i></div>
  <div class="gov-row"><span>El RUI</span><span>Sisbén y RSH</span><span>Su ingreso</span></div>`
export const govOld = `
  <div class="gov-bar">GOV.CO</div>
  <div class="gov-nav"><span>Qué es el RUI</span><span>Lineamientos RUI</span><span>Visor Geográfico</span><span>Ventajas del RSH</span><span>Oficinas Sisben</span><b>Iniciar Sesión</b></div>
  <div class="gov-hero"><strong>Ventanilla Social</strong><p>Pase el cursor para más información</p><i>Consulta Sisbén</i><i>Ingreso Ciudadano</i></div>
  <div class="gov-row"><span>Aviso y cifras</span><span>¿Qué es el RUI?</span><span>Lineamientos normativos</span><span>Banda de programas</span></div>`
document.querySelectorAll('[data-gov]').forEach((el) => {
  el.classList.add('gov')
  el.classList.toggle('old', el.dataset.gov === 'old')
  el.innerHTML = el.dataset.gov === 'old' ? govOld : govNew
})
