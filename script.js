// Sticky Header Implementation
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    let lastScroll = 0;
    const scrollThreshold = 10;

    // Wrap header in sticky wrapper if not already wrapped
    if (!header.parentElement.classList.contains('sticky-wrapper')) {
        const stickyWrapper = document.createElement('div');
        stickyWrapper.className = 'sticky-wrapper';
        header.parentNode.insertBefore(stickyWrapper, header);
        stickyWrapper.appendChild(header);
    }

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        const wrapper = document.querySelector('.sticky-wrapper');

        // Handle scroll direction
        if (currentScroll <= 0) {
            // At the top
            wrapper.classList.remove('hide', 'show');
            return;
        }

        if (currentScroll > lastScroll && currentScroll > scrollThreshold) {
            // Scrolling down
            wrapper.classList.remove('show');
            wrapper.classList.add('hide');
        } else if (currentScroll < lastScroll) {
            // Scrolling up
            wrapper.classList.remove('hide');
            wrapper.classList.add('show');
        }

        lastScroll = currentScroll;
    });
});




<script>
document.querySelectorAll('.choose-toggler').forEach(btn = {
  btn.addEventListener('click', function() {
    var item = this.parentElement;
    item.classList.toggle('active');
  })
});
</script>


document.querySelectorAll('.service-menu a').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const targetId = item.getAttribute('data-target');

    document.querySelectorAll('.service-content').forEach(content => {
      content.classList.remove('active');
    });
    const targetContent = document.getElementById(targetId);
    if (targetContent) {
      targetContent.classList.add('active');
    }
  });
});








// Place this at the end of your HTML, or in a script block

// Select ALL Enquire/Enquire Now buttons by class or text (customize as needed)
document.querySelectorAll('.enquire-btn, .btn-full-enquire, .mobile-contact-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    // Only open the modal, don't submit if it's a submit button
    if (btn.type === 'submit') return;
    e.preventDefault();
    document.getElementById('enquireModal').classList.add('open');
  });
});

// Modal close logic
document.getElementById('modalCloseBtn').onclick = function() {
  document.getElementById('enquireModal').classList.remove('open');
};
window.onclick = function(event) {
  const modal = document.getElementById('enquireModal');
  if (event.target === modal) {
    modal.classList.remove('open');
  }
};



