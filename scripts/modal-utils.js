/**
 * Modal Utility Functions
 * Provides reusable modal functionality across the application
 */

/**
 * Creates a modal dialog element with standard structure
 * @param {Object} options - Configuration options for the modal
 * @param {string} options.id - Unique identifier for the modal
 * @param {string} options.title - Modal title text
 * @param {string} options.className - Additional CSS class names for the modal
 * @returns {HTMLDialogElement} The created modal element
 */
export function createModal(options = {}) {
    const {
        id = 'modal',
        title = 'Modal',
        className = 'modal',
    } = options;

    const modal = document.createElement('dialog');
    modal.className = className;
    modal.id = id;
    modal.setAttribute('aria-labelledby', `${id}-title`);

    modal.innerHTML = `
        <div class="modal-head">
            <div class="modal-heading">
                <h3 id="${id}-title">${title}</h3>
            </div>
            <button
                type="button"
                class="modal-close"
                aria-label="Close modal"
            >
                &times;
            </button>
        </div>
        <div class="modal-body"></div>
    `;

    return modal;
}

/**
 * Opens a modal and populates it with content
 * @param {HTMLDialogElement} modal - The modal element to open
 * @param {Object} options - Configuration options
 * @param {string} options.title - New title for the modal (optional)
 * @param {HTMLElement|string} options.content - Content to display in modal body
 * @param {Function} options.onOpen - Callback function to execute after opening (optional)
 */
export function openModal(modal, options = {}) {
    const {
        title,
        content,
        onOpen,
    } = options;

    if (!modal || !(modal instanceof HTMLDialogElement)) {
        console.error('Invalid modal element provided');
        return;
    }

    // Update title if provided
    if (title) {
        const titleElement = modal.querySelector('[id$="-title"]');
        if (titleElement) {
            titleElement.textContent = title;
        }
    }

    // Update content
    const modalBody = modal.querySelector('.modal-body');
    if (modalBody && content) {
        modalBody.replaceChildren();
        
        if (typeof content === 'string') {
            modalBody.innerHTML = content;
        } else if (content instanceof HTMLElement) {
            modalBody.appendChild(content);
        } else if (Array.isArray(content)) {
            content.forEach(item => {
                if (item instanceof HTMLElement) {
                    modalBody.appendChild(item);
                }
            });
        }
    }

    // Open the modal
    modal.showModal();

    // Execute callback if provided
    if (typeof onOpen === 'function') {
        onOpen(modal);
    }
}

/**
 * Closes a modal
 * @param {HTMLDialogElement} modal - The modal element to close
 * @param {Function} onClose - Callback function to execute after closing (optional)
 */
export function closeModal(modal, onClose) {
    if (!modal || !(modal instanceof HTMLDialogElement)) {
        console.error('Invalid modal element provided');
        return;
    }

    modal.close();

    // Execute callback if provided
    if (typeof onClose === 'function') {
        onClose(modal);
    }
}

/**
 * Initializes modal event listeners (close button and backdrop click)
 * @param {HTMLDialogElement} modal - The modal element
 * @param {Object} options - Configuration options
 * @param {Function} options.onClose - Callback to execute when modal closes
 * @param {boolean} options.closeOnBackdrop - Whether clicking backdrop should close modal (default: true)
 */
export function initializeModalEvents(modal, options = {}) {
    const {
        onClose,
        closeOnBackdrop = true,
    } = options;

    if (!modal || !(modal instanceof HTMLDialogElement)) {
        console.error('Invalid modal element provided');
        return;
    }

    // Close button event - support both .modal-close and custom close button classes
    const closeButton = modal.querySelector('.modal-close, [class*="-modal-close"]');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            closeModal(modal, onClose);
        });
    }

    // Backdrop click event (optional)
    if (closeOnBackdrop) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal(modal, onClose);
            }
        });
    }
}

/**
 * Creates a modal with standard structure and initialized event listeners
 * @param {Object} options - Configuration options
 * @param {string} options.id - Unique identifier for the modal
 * @param {string} options.title - Modal title text
 * @param {string} options.className - Additional CSS class names for the modal
 * @param {Function} options.onClose - Callback to execute when modal closes
 * @param {boolean} options.closeOnBackdrop - Whether clicking backdrop should close modal (default: true)
 * @returns {HTMLDialogElement} The created and initialized modal element
 */
export function createAndInitializeModal(options = {}) {
    const modal = createModal(options);
    initializeModalEvents(modal, options);
    return modal;
}

/**
 * Utility function to create common modal content elements
 */
export const modalContent = {
    /**
     * Creates a heading element for modal content
     * @param {string} text - Heading text
     * @param {string} level - Heading level (h1-h6, default: h4)
     * @returns {HTMLHeadingElement}
     */
    createHeading(text, level = 'h4') {
        const heading = document.createElement(level);
        heading.textContent = text;
        return heading;
    },

    /**
     * Creates a paragraph element
     * @param {string} text - Paragraph text
     * @param {string} className - Optional CSS class
     * @returns {HTMLParagraphElement}
     */
    createParagraph(text, className = '') {
        const p = document.createElement('p');
        p.textContent = text;
        if (className) {
            p.className = className;
        }
        return p;
    },

    /**
     * Creates a div element with HTML content
     * @param {string} html - HTML content
     * @param {string} className - Optional CSS class
     * @returns {HTMLDivElement}
     */
    createContentDiv(html, className = '') {
        const div = document.createElement('div');
        div.innerHTML = html;
        if (className) {
            div.className = className;
        }
        return div;
    },

    /**
     * Creates a code element
     * @param {string} code - Code text
     * @returns {HTMLElement}
     */
    createCode(code) {
        const codeElement = document.createElement('code');
        codeElement.textContent = code;
        return codeElement;
    },
};
