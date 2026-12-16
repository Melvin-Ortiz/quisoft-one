/**
 * Script mínimo (menos de 1 KB) que activa el revelado por tiempo del doc 09 §5.
 * Marca <html class="js"> antes de pintar y agrega data-visto a cada [data-revelar]
 * y a cada bloque con contador cuando entra en pantalla. Sin JavaScript, todo se ve igual, ya visible.
 */
export const scriptRevelar = `document.documentElement.classList.add("js");addEventListener("DOMContentLoaded",function(){var t=document.querySelectorAll("[data-revelar]");if(!("IntersectionObserver"in window)){t.forEach(function(n){n.setAttribute("data-visto","")});return}var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.setAttribute("data-visto","");o.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px"});t.forEach(function(n){o.observe(n)})});`;
