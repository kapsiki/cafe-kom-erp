/* Open Links on About modal on a new tab */

(function() {
  'use strict';

  // Watch for DOM changes to detect when the About modal appears
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      mutation.addedNodes.forEach(function(node) {
        // Only process element nodes
        if (node.nodeType === 1) {
          // Find the modal content container
          const modal = node.classList && node.classList.contains('_modal-content_1ncgs_5774')
            ? node
            : node.querySelector && node.querySelector('._modal-content_1ncgs_5774');

          if (modal) {
            // Check if this is the About modal by title
            const title = modal.querySelector('._modal-title_1ncgs_5839');
            if (title && title.textContent.trim() === 'About') {
              // Set all links to open in new tab
              const links = modal.querySelectorAll('a');
              links.forEach(function(link) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer'); // Security: prevent tab hijacking
              });
            }
          }
        }
      });
    });
  });

  // Start observing once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      observer.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();