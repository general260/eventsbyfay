document.addEventListener('DOMContentLoaded', function(){
  // Set current year in footer
  const yearSpan = document.getElementById('year');
  if(yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Header scroll effect
  const header = document.getElementById('siteHeader');
  const logo = document.getElementById('logoImg');
  const SCROLL_THRESHOLD = 60;
  const logoDefault = 'images/logo2.png';
  const logoScrolled = 'images/logo.png';

  function onScroll(){
    if(window.scrollY > SCROLL_THRESHOLD){
      if(!header.classList.contains('scrolled')) header.classList.add('scrolled');
      if(logo && logo.getAttribute('src') !== logoScrolled) logo.setAttribute('src', logoScrolled);
    } else {
      header.classList.remove('scrolled');
      if(logo && logo.getAttribute('src') !== logoDefault) logo.setAttribute('src', logoDefault);
    }
  }

  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Hamburger Menu
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  if(hamburger){
    hamburger.addEventListener('click', function(){
      hamburger.classList.toggle('active');
      mainNav.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function(){
        hamburger.classList.remove('active');
        mainNav.classList.remove('active');
      });
    });

    // Close menu when scrolling
    window.addEventListener('scroll', function(){
      hamburger.classList.remove('active');
      mainNav.classList.remove('active');
    }, {passive:true});
  }

  // Instagram Showcase Slider
  const sliderTrack = document.getElementById('sliderTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const indicatorsContainer = document.getElementById('indicators');
  
  if(sliderTrack){
    const slides = sliderTrack.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoplayTimer = null;

    // Create indicators
    for(let i = 0; i < totalSlides; i++){
      const indicator = document.createElement('div');
      indicator.className = 'indicator' + (i === 0 ? ' active' : '');
      indicator.addEventListener('click', () => goToSlide(i));
      indicatorsContainer.appendChild(indicator);
    }

    const indicators = indicatorsContainer.querySelectorAll('.indicator');

    function updateSlider(){
      const offset = -currentIndex * 20;
      sliderTrack.style.transform = `translateX(${offset}%)`;
      indicators.forEach((ind, i) => {
        ind.classList.toggle('active', i === currentIndex);
      });
    }

    function goToSlide(index){
      currentIndex = (index + totalSlides) % totalSlides;
      updateSlider();
      resetAutoplay();
    }

    function nextSlide(){
      goToSlide(currentIndex + 1);
    }

    function prevSlide(){
      goToSlide(currentIndex - 1);
    }

    function startAutoplay(){
      autoplayTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoplay(){
      clearInterval(autoplayTimer);
      startAutoplay();
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    startAutoplay();
  }

  // Gallery Filter & Lightbox
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');

  if(filterBtns.length > 0){
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function(){
        const filter = this.getAttribute('data-filter');
        
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // Filter gallery items
        galleryItems.forEach(item => {
          if(filter === 'all' || item.getAttribute('data-category') === filter){
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Lightbox functionality
  if(lightbox && galleryItems.length > 0){
    let currentImageIndex = 0;

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', function(){
        currentImageIndex = index;
        const img = this.querySelector('img');
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
      });
    });

    document.querySelector('.lightbox-close').addEventListener('click', function(){
      lightbox.classList.remove('active');
    });

    document.querySelector('.lightbox-prev').addEventListener('click', function(){
      currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
      lightboxImg.src = galleryItems[currentImageIndex].querySelector('img').src;
    });

    document.querySelector('.lightbox-next').addEventListener('click', function(){
      currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
      lightboxImg.src = galleryItems[currentImageIndex].querySelector('img').src;
    });

    lightbox.addEventListener('click', function(e){
      if(e.target === this){
        this.classList.remove('active');
      }
    });
  }

  // Popup Modal
  const popupModal = document.getElementById('popupModal');
  const popupClose = document.getElementById('popupClose');
  let popupTimeout;

  function openPopup() {
    popupModal.classList.add('active');
    
    // Auto-close after 10 seconds
    popupTimeout = setTimeout(() => {
      closePopup();
    }, 10000);
  }

  function closePopup() {
    popupModal.classList.remove('active');
    clearTimeout(popupTimeout);
    
    // Clear form inputs
    contactForm.reset();
  }

  // Close popup when clicking X button
  popupClose.addEventListener('click', closePopup);

  // Close popup when clicking outside the modal
  popupModal.addEventListener('click', function(e) {
    if(e.target === this) {
      closePopup();
    }
  });

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Here you would normally send data to a server
      console.log('Form submitted:', data);
      
      // Show popup modal
      openPopup();
    });
  }

  // Scroll to Top Button
  const scrollToTopBtn = document.getElementById('scrollToTop');
  if(scrollToTopBtn){
    function updateScrollButton(){
      if(window.scrollY > 300){
        scrollToTopBtn.classList.add('show');
      } else {
        scrollToTopBtn.classList.remove('show');
      }
    }
    
    window.addEventListener('scroll', updateScrollButton, {passive:true});
    updateScrollButton(); // Check on page load

    scrollToTopBtn.addEventListener('click', function(){
      window.scrollTo({
        top:0,
        behavior:'smooth'
      });
    });
  }
});
