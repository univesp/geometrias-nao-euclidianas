/* Menu */
let previouslyInViewport = false; 
function isBottomTouchingTopOfScreen(element) {
  if (!element) {
    return false;
  }

  const rect = element.getBoundingClientRect();
  return rect.bottom <= 0;
}

function checkElementVisibility() {
  const element = document.querySelector('.banner-titulo-parte-1');
  const isBottomTouchingTop = isBottomTouchingTopOfScreen(element);
  const menu = document.querySelector('.nav-menu');

  if (isBottomTouchingTop && !previouslyInViewport) {
    console.log('Bottom of element has touched the top of the screen');
    menu.classList.add('fixed');
    previouslyInViewport = true;  
  } else if (!isBottomTouchingTop && previouslyInViewport) {
    console.log('Element is no longer touching the top of the screen');
    menu.classList.remove('fixed');
    previouslyInViewport = false;  
  }
}

document.addEventListener('DOMContentLoaded', checkElementVisibility);

window.addEventListener('scroll', checkElementVisibility);


// Colocar efeito na seção que o usuário esteja (incluindo mobile)
document.addEventListener("DOMContentLoaded", () => {
  const sections = [
    { id: "apresentacao", name: "Apresentação", bgColor: "#FFF7EC", active: false },
    { id: "contexto", name: "Contexto Histórico", bgColor: "#B49B87", active: false },
    { id: "geometrias", name: "Geometrias Não Euclidianas", bgColor: "#808C9E", active: false },
    { id: "conclusao", name: "Conclusão", bgColor: "#B49B87", active: false },
  ];
  const menuLinks = document.querySelectorAll(".nav-menu .nav-item");
  const navMobileContainer = document.querySelector(".nav-menu-mobile-container");
  const navMobileText = document.querySelector(".nome-secao-container p");

  function updateMenuHighlight() {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;

    sections.forEach((section) => {
      const sectionElement = document.getElementById(section.id);
      const sectionTop = sectionElement.offsetTop;
      const sectionBottom = sectionTop + sectionElement.offsetHeight;

      if (scrollTop + windowHeight >= sectionTop && scrollTop < sectionBottom) {
        if (!section.active) {
         
          sections.forEach((sec) => (sec.active = false));
          section.active = true;

      
          menuLinks.forEach((link) => link.classList.remove("active"));
          const activeLink = document.querySelector(
            `.nav-menu .nav-item[href="#${section.id}"]`
          );
          if (activeLink) {
            activeLink.classList.add("active");
          }

 
          navMobileText.textContent = section.name;


          navMobileContainer.style.backgroundColor = section.bgColor;
        }
      }
    });
  }

  window.addEventListener("scroll", updateMenuHighlight);
});
   /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */


/* Menu Mobile*/
let previouslyInViewportMobile = false; 
function isBottomTouchingTopOfScreen(element) {
  if (!element) {
    return false;
  }

  const rect = element.getBoundingClientRect();
  return rect.bottom <= 0;
}

function checkElementVisibilityMobile() {
  const element = document.querySelector('.banner-titulo-parte-1');
  const isBottomTouchingTop = isBottomTouchingTopOfScreen(element);
  const menu = document.querySelector('.nav-menu-mobile-container');

  if (isBottomTouchingTop && !previouslyInViewportMobile) {
    menu.classList.add('fixed');
    previouslyInViewportMobile = true;  
  } else if (!isBottomTouchingTop && previouslyInViewportMobile) {
    menu.classList.remove('fixed');
    previouslyInViewportMobile = false;  
  }
}

document.addEventListener('DOMContentLoaded', checkElementVisibilityMobile);
window.addEventListener('scroll', checkElementVisibilityMobile);

// Menu Mobile Dropdown
document.addEventListener("DOMContentLoaded", () => {
  const hamButton = document.querySelector(".ham-icon");
  const icon = hamButton.querySelector("img"); 
  const dropdownMenu = document.querySelector(".mobile-dropdown-menu");
  const menuLinks = document.querySelectorAll(".mobile-dropdown-menu a");

  // Toggle visibilidade
  hamButton.addEventListener("click", (event) => {
    dropdownMenu.classList.toggle("visible");
    dropdownMenu.classList.toggle("hidden");
    icon.classList.toggle("rotate-horizontal"); 
    event.stopPropagation();
  });

  // Fechar o menu quando clicar numa seção
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      dropdownMenu.classList.remove("visible");
      dropdownMenu.classList.add("hidden");
      icon.classList.remove("rotate-horizontal"); 
    });
  });

  // Fechar o menu quando clicar fora dele
  document.addEventListener("click", (event) => {
    const isClickInsideMenu =
      dropdownMenu.contains(event.target) || hamButton.contains(event.target);

    if (!isClickInsideMenu && dropdownMenu.classList.contains("visible")) {
      dropdownMenu.classList.remove("visible");
      dropdownMenu.classList.add("hidden");
      icon.classList.remove("rotate-horizontal"); 
    }
  });
});
 /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */



/* Tabela gifs postulados */
document.addEventListener('DOMContentLoaded', function () {
    const postuladoElements = document.querySelectorAll('.parte-central');
    const leftButton = document.querySelector('.seta-esquerda');
    const rightButton = document.querySelector('.seta-direita');
    const leftMobileButton = document.querySelector('.botao-anterior-postulado');
    const rightMobileButton = document.querySelector('.botao-proximo-postulado');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
  
   
    function updatePostulados() {
      postuladoElements.forEach((element, index) => {
        element.style.display = index === currentIndex ? 'block' : 'none';
      });

      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.style.backgroundColor = '#FFF7EC'; 
          dot.style.pointerEvents = 'none'; 
        } else {
          dot.style.backgroundColor = '';
          dot.style.pointerEvents = 'auto'; 
        }
      });
  
      
      leftButton.disabled = currentIndex === 0;
      rightButton.disabled = currentIndex === postuladoElements.length - 1;
      leftMobileButton.disabled = currentIndex === 0;
      rightMobileButton.disabled = currentIndex === postuladoElements.length - 1;


       const leftMobileImage = leftMobileButton.querySelector('img');
       const rightMobileImage = rightMobileButton.querySelector('img');

       leftMobileImage.src = leftMobileButton.disabled
           ? 'assets/icones-diversos/seta-esquerda-disabled.svg'
           : 'assets/icones-diversos/seta-esquerda.svg';

       rightMobileImage.src = rightMobileButton.disabled
           ? 'assets/icones-diversos/seta-direita-disabled.svg'
           : 'assets/icones-diversos/seta-direita.svg';
    }
  
    
   /* Botão desktop */
    leftButton.addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex--;
        updatePostulados();
      }
    });
  
    rightButton.addEventListener('click', function () {
      if (currentIndex < postuladoElements.length - 1) {
        currentIndex++;
        updatePostulados();
      }
    });

    /* Botão mobile */
    leftMobileButton.addEventListener('click', function () {
        if (currentIndex > 0) {
          currentIndex--;
          updatePostulados();
        }
      });
    
      rightMobileButton.addEventListener('click', function () {
        if (currentIndex < postuladoElements.length - 1) {
          currentIndex++;
          updatePostulados();
        }
      });

    /* Dots */

    dots.forEach((dot, index) => {
        dot.addEventListener('click', function () {
          currentIndex = index; 
          updatePostulados();
        });
      });
  
   
    updatePostulados();
  });
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */





    /* Tabela Formas de Negar o Postulado */
function showSection(sectionId) {
    const selectedSection = document.getElementById(sectionId);
    const button = event.target.closest('button');
    const icon = button.querySelector('img'); 

    if (selectedSection.classList.contains('hidden-postulado')) {

        selectedSection.classList.remove('hidden-postulado');
        selectedSection.classList.add('appear-postulado', 'box-cinza');
        icon.classList.add('rotate');
    } else {

        selectedSection.classList.remove('appear-postulado');
        selectedSection.classList.add('hidden-postulado');
        icon.classList.remove('rotate');
    }
}
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */


  /* Tabela Formas de Negar o Postulado Hover*/
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.container-tabela-negacao .header button');

  buttons.forEach((button) => {
    const image = button.querySelector('img');

    button.addEventListener('mouseover', () => {
      image.src = "assets/icones-diversos/seta-azul-baixo.svg";
    });

    button.addEventListener('mouseout', () => {
      image.src = "assets/icones-diversos/seta-creme-baixo.svg";
    });
  });
});
  /*-- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */


      /* Tabela Formas de Negar o Postulado Mobile*/
      function showSectionNegarMobile(sectionId) {
        const selectedSection = document.getElementById(sectionId);
        const paragraphs = selectedSection.querySelectorAll('p');
        const button = selectedSection.previousElementSibling; 
        const icon = button.querySelector('img'); 
      
        if (selectedSection.classList.contains('hidden-postulado')) {
          selectedSection.classList.remove('hidden-postulado');
          selectedSection.classList.add('appear-postulado');
          icon.classList.add('rotate');

        } else {
          selectedSection.classList.remove('appear-postulado');
          selectedSection.classList.add('hidden-postulado');
          icon.classList.remove('rotate');
        }
      }
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */






    /* Tabela Resultados */
    function showSection2(sectionId) {
      const selectedSection = document.getElementById(sectionId);
      const button = event.target.closest('button');
      const icon = button.querySelector('img'); 
  
      if (selectedSection.classList.contains('hidden-resultados')) {
          selectedSection.classList.remove('hidden-resultados');
          selectedSection.classList.add('flex');
          selectedSection.classList.add('box-creme');
          icon.classList.add('rotate');
      } else {
          selectedSection.classList.remove('flex');
          selectedSection.classList.add('hidden-resultados');
          icon.classList.remove('rotate');
      }
  }
     /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */



    /* Tabela Resultados Hover*/
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.container-botoes-resultados  button');

  buttons.forEach((button) => {
    const image = button.querySelector('img');

    button.addEventListener('mouseover', () => {
      image.src = "assets/icones-diversos/seta-direita-azul-resultados.svg";
    });

    button.addEventListener('mouseout', () => {
      image.src = "assets/icones-diversos/seta-direita-creme-resultados.svg";
    });
  });
});
  /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */






      /* Tabela Resultados Mobile */
function showSection3(sectionId) {
  const selectedSection = document.getElementById(sectionId);
  const button = event.target.closest('button');
  const icon = button.querySelector('img'); 

  if (selectedSection.classList.contains('hidden-resultados-mobile')) {
      selectedSection.classList.remove('hidden-resultados-mobile');
      selectedSection.classList.add('appear-resultados-mobile');
      selectedSection.classList.add('box-creme');
      icon.classList.add('rotate');
  } else {
      selectedSection.classList.remove('appear-resultados-mobile');
      selectedSection.classList.add('hidden-resultados-mobile');
      icon.classList.remove('rotate');
  }
}
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */
   
   

    /* Tabela Resultados Mobile Hover*/
    document.addEventListener('DOMContentLoaded', () => {
      const buttons = document.querySelectorAll('.container-tabela-resultados-mobile  button');
    
      buttons.forEach((button) => {
        const image = button.querySelector('img');
    
        button.addEventListener('mouseover', () => {
          image.src = "assets/icones-diversos/seta-azul-baixo.svg";
        });
    
        button.addEventListener('mouseout', () => {
          image.src = "assets/icones-diversos/seta-creme-baixo.svg";
        });
      });
    });
      /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */







/* pontos em relação à geometria hiperbólica - desktop e tablet */
document.addEventListener('DOMContentLoaded', function () {
  const pontosElements = document.querySelectorAll('.container-pontos-hiperbolico');
  const leftButton = document.querySelector('.botao-anterior-ponto');
  const rightButton = document.querySelector('.botao-proximo-ponto');
  const dots = document.querySelectorAll('.dot-2');
  let currentIndex = 0;

 
  function updatePontos() {
    pontosElements.forEach((element, index) => {
      element.style.display = index === currentIndex ? 'grid' : 'none';
    });

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.style.backgroundColor = '#3c3c3c'; 
        dot.style.pointerEvents = 'none'; 
      } else {
        dot.style.backgroundColor = '';
        dot.style.pointerEvents = 'auto'; 
      }
    });

    
    leftButton.disabled = currentIndex === 0;
    rightButton.disabled = currentIndex === pontosElements.length - 1;

    const leftButtonImage = leftButton.querySelector('img');
    const rightButtonImage = rightButton.querySelector('img');

    leftButtonImage.src = leftButton.disabled
        ? 'assets/icones-diversos/seta-esquerda-disabled-cinza.svg'
        : 'assets/icones-diversos/seta-esquerda-preta.svg';

    rightButtonImage.src = rightButton.disabled
      ? 'assets/icones-diversos/seta-direita-disabled-cinza.svg'
      : 'assets/icones-diversos/seta-direita-preta.svg';

  }

  /* Hover 
  function setButtonHoverEffect(button, hoverSrc, defaultSrc) {
    const buttonImage = button.querySelector('img');
    
    button.addEventListener('mouseenter', () => {
      if (!button.disabled) {
        buttonImage.src = hoverSrc;
      }
    });

    button.addEventListener('mouseleave', () => {
      if (!button.disabled) {
        buttonImage.src = defaultSrc;
      }
    });
  }

  setButtonHoverEffect(leftButton, 'assets/icones-diversos/seta-esquerda-hover.svg', 'assets/icones-diversos/seta-esquerda-preta.svg');
  setButtonHoverEffect(rightButton, 'assets/icones-diversos/seta-direita-hover.svg', 'assets/icones-diversos/seta-direita-preta.svg'); */

  leftButton.addEventListener('click', function () {
    if (currentIndex > 0) {
      currentIndex--;
      updatePontos();
    }
  });

  rightButton.addEventListener('click', function () {
    if (currentIndex < pontosElements.length - 1) {
      currentIndex++;
      updatePontos();
    }
  });

  /* Dots */

  dots.forEach((dot, index) => {
      dot.addEventListener('click', function () {
        currentIndex = index; 
        updatePontos();
      });
    });

 
  updatePontos();
});
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */



/* pontos em relação à geometria hiperbólica - mobile e small */
document.addEventListener('DOMContentLoaded', function () {
  const pontosElements = document.querySelectorAll('.container-pontos-hiperbolico-mobile');
  const leftButton = document.querySelector('.botao-anterior-ponto-mobile');
  const rightButton = document.querySelector('.botao-proximo-ponto-mobile');
  const dots = document.querySelectorAll('.dot-2');
  let currentIndex = 0;

 
  function updatePontos() {
    pontosElements.forEach((element, index) => {
      element.style.display = index === currentIndex ? 'grid' : 'none';
    });

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.style.backgroundColor = '#3c3c3c'; 
        dot.style.pointerEvents = 'none'; 
      } else {
        dot.style.backgroundColor = '';
        dot.style.pointerEvents = 'auto'; 
      }
    });

    
    leftButton.disabled = currentIndex === 0;
    rightButton.disabled = currentIndex === pontosElements.length - 1;

    const leftButtonImage = leftButton.querySelector('img');
    const rightButtonImage = rightButton.querySelector('img');

    leftButtonImage.src = leftButton.disabled
        ? 'assets/icones-diversos/seta-esquerda-disabled-cinza.svg'
        : 'assets/icones-diversos/seta-esquerda-preta.svg';

    rightButtonImage.src = rightButton.disabled
      ? 'assets/icones-diversos/seta-direita-disabled-cinza.svg'
      : 'assets/icones-diversos/seta-direita-preta.svg';

  }


  leftButton.addEventListener('click', function () {
    if (currentIndex > 0) {
      currentIndex--;
      updatePontos();
    }
  });

  rightButton.addEventListener('click', function () {
    if (currentIndex < pontosElements.length - 1) {
      currentIndex++;
      updatePontos();
    }
  });

  /* Dots */

  dots.forEach((dot, index) => {
      dot.addEventListener('click', function () {
        currentIndex = index; 
        updatePontos();
      });
    });

 
  updatePontos();
});
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */



/* charada */
function showSectionCharada() {
  const selectedSection = document.querySelector('.container-charada');
  const buttonImage = document.querySelector('.botao-charada img');


  if (selectedSection.classList.contains('hidden-charada')) {
      selectedSection.classList.remove('hidden-charada');
      selectedSection.classList.add('show-charada');
      buttonImage.classList.add('rotate');

  } else {
      selectedSection.classList.remove('show-charada');
      selectedSection.classList.add('hidden-charada');
      buttonImage.classList.remove('rotate');

  }
}
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */



/* pontos em relação à geometria eliptica - desktop e tablet */
document.addEventListener('DOMContentLoaded', function () {
  const pontosElements = document.querySelectorAll('.container-pontos-eliptica');
  const leftButton = document.querySelector('.container-botoes-pontos-eliptica .botao-anterior-ponto');
  const rightButton = document.querySelector('.container-botoes-pontos-eliptica .botao-proximo-ponto');
  const dots = document.querySelectorAll('.dot-3');
  let currentIndex = 0;

 
  function updatePontos() {
    pontosElements.forEach((element, index) => {
      element.style.display = index === currentIndex ? 'grid' : 'none';
    });

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.style.backgroundColor = '#F3F9FC'; 
        dot.style.pointerEvents = 'none'; 
      } else {
        dot.style.backgroundColor = '';
        dot.style.pointerEvents = 'auto'; 
      }
    });

    
    leftButton.disabled = currentIndex === 0;
    rightButton.disabled = currentIndex === pontosElements.length - 1;

    const leftButtonImage = leftButton.querySelector('img');
    const rightButtonImage = rightButton.querySelector('img');

    leftButtonImage.src = leftButton.disabled
        ? 'assets/icones-diversos/seta-esquerda-disabled-cinza.svg'
        : 'assets/icones-diversos/seta-esquerda-azul-claro.svg';

    rightButtonImage.src = rightButton.disabled
      ? 'assets/icones-diversos/seta-direita-disabled-cinza.svg'
      : 'assets/icones-diversos/seta-direita-azul-claro.svg';

  }

  leftButton.addEventListener('click', function () {
    if (currentIndex > 0) {
      currentIndex--;
      updatePontos();
    }
  });

  rightButton.addEventListener('click', function () {
    if (currentIndex < pontosElements.length - 1) {
      currentIndex++;
      updatePontos();
    }
  });

  /* Dots */

  dots.forEach((dot, index) => {
      dot.addEventListener('click', function () {
        currentIndex = index; 
        updatePontos();
      });
    });

 
  updatePontos();
});
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */




/* pontos em relação à geometria elíptica - mobile e small */
document.addEventListener('DOMContentLoaded', function () {
  const pontosElements = document.querySelectorAll('.container-pontos-eliptica-mobile');
  const leftButton = document.querySelector('.container-botoes-pontos-eliptica-mobile .botao-anterior-ponto-mobile');
  const rightButton = document.querySelector('.container-botoes-pontos-eliptica-mobile .botao-proximo-ponto-mobile');
  const dots = document.querySelectorAll('.dot-3');
  let currentIndex = 0;

 
  function updatePontos() {
    pontosElements.forEach((element, index) => {
      element.style.display = index === currentIndex ? 'grid' : 'none';
    });

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.style.backgroundColor = '#F3F9FC'; 
        dot.style.pointerEvents = 'none'; 
      } else {
        dot.style.backgroundColor = '';
        dot.style.pointerEvents = 'auto'; 
      }
    });

    
    leftButton.disabled = currentIndex === 0;
    rightButton.disabled = currentIndex === pontosElements.length - 1;

    const leftButtonImage = leftButton.querySelector('img');
    const rightButtonImage = rightButton.querySelector('img');

    leftButtonImage.src = leftButton.disabled
        ? 'assets/icones-diversos/seta-esquerda-disabled-cinza.svg'
        : 'assets/icones-diversos/seta-esquerda-azul-claro.svg';

    rightButtonImage.src = rightButton.disabled
      ? 'assets/icones-diversos/seta-direita-disabled-cinza.svg'
      : 'assets/icones-diversos/seta-direita-azul-claro.svg';

  }

          /* Hover */
  function setButtonHoverEffect(button, hoverSrc, defaultSrc) {
    const buttonImage = button.querySelector('img');
    
    button.addEventListener('mouseenter', () => {
      if (!button.disabled) {
        buttonImage.src = hoverSrc;
      }
    });

    button.addEventListener('mouseleave', () => {
      if (!button.disabled) {
        buttonImage.src = defaultSrc;
      }
    });
  }

  setButtonHoverEffect(leftButton, 'assets/icones-diversos/seta-esquerda-hover.svg', 'assets/icones-diversos/seta-esquerda-azul-claro.svg');
  setButtonHoverEffect(rightButton, 'assets/icones-diversos/seta-direita-hover.svg', 'assets/icones-diversos/seta-direita-azul-claro.svg');

  leftButton.addEventListener('click', function () {
    if (currentIndex > 0) {
      currentIndex--;
      updatePontos();
    }
  });

  rightButton.addEventListener('click', function () {
    if (currentIndex < pontosElements.length - 1) {
      currentIndex++;
      updatePontos();
    }
  });

          /* Dots */

  dots.forEach((dot, index) => {
      dot.addEventListener('click', function () {
        currentIndex = index; 
        updatePontos();
      });
    });

 
  updatePontos();
});
   /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */








/* Highlight */
// Checar se tá no viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Highlight de acordo com a classe
function highlightOnScroll() {
  const highlights = document.querySelectorAll('.highlight-creme, .highlight-azul, .highlight-creme-2, .highlight-preto');
  
  highlights.forEach((highlight) => {
    if (isInViewport(highlight)) {
      highlight.classList.add('active-highlight');
    } else {
      highlight.classList.remove('active-highlight');
    }
  });
}


window.addEventListener('scroll', highlightOnScroll);
/* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */





    /* Referências */
  function showSectionReferencias() {
    const selectedSection = document.querySelector('.container-referencias');
    const buttonImage = document.querySelector('.parte-4-conclusao button img');
  
  
    if (selectedSection.classList.contains('hidden-referencias')) {
        selectedSection.classList.remove('hidden-referencias');
        selectedSection.classList.add('show-referencias');
        buttonImage.classList.add('rotate');
  
    } else {
        selectedSection.classList.remove('show-referencias');
        selectedSection.classList.add('hidden-referencias');
        buttonImage.classList.remove('rotate');
  
    }
  }
  /* -- */ /* -- */   /* -- */   /* -- */ /* -- */   /* -- */   /* -- */