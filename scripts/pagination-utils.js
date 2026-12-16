/**
 * Pagination Utility Module
 * Provides reusable pagination functionality for displaying paginated content
 */

/**
 * Configuration object for pagination
 * @typedef {Object} PaginationConfig
 * @property {number} currentPage - The current active page (1-indexed)
 * @property {number} totalItems - Total number of items to paginate
 * @property {number} pageSize - Number of items per page
 * @property {number} [maxVisiblePages=5] - Maximum number of page buttons to show
 * @property {Function} onPageChange - Callback function when page changes (receives page number)
 * @property {boolean} [hasMoreRecords=false] - Whether there are more records to fetch
 * @property {string} [recordLabel='records'] - Label for the records (e.g., 'records', 'items', 'results')
 */

/**
 * Creates and renders pagination controls
 * @param {HTMLElement} container - The container element to render pagination into
 * @param {PaginationConfig} config - Pagination configuration
 * @returns {Object} Pagination state and methods
 */
export function createPagination(container, config) {
    const {
        currentPage = 1,
        totalItems = 0,
        pageSize = 10,
        maxVisiblePages = 5,
        onPageChange,
        hasMoreRecords = false,
        recordLabel = 'records',
    } = config;

    if (!container) {
        throw new Error('Container element is required for pagination');
    }

    if (!onPageChange || typeof onPageChange !== 'function') {
        throw new Error('onPageChange callback is required');
    }

    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);

    // Clear the container
    container.replaceChildren();

    // Record count display
    const recordCount = document.createElement('p');
    recordCount.className = 'disclaimer-record-count';
    
    // When hasMoreRecords is true, display count as multiples of 100 with "+"
    const displayCount = hasMoreRecords
        ? `${Math.floor(totalItems / 100) * 100}+`
        : totalItems;
    
    recordCount.textContent = `Showing ${totalItems ? startIndex + 1 : 0}-${endIndex} of ${displayCount} ${recordLabel}`;
    container.append(recordCount);

    // Pagination controls container
    const controls = document.createElement('div');
    controls.className = 'disclaimer-pagination-controls';
    container.append(controls);

    // Don't show pagination if there are no pages
    if (totalPages < 1) {
        return {
            currentPage,
            totalPages,
            startIndex,
            endIndex,
        };
    }

    // Create page buttons
    const pages = calculatePageNumbers(currentPage, totalPages, maxVisiblePages);

    pages.forEach((page) => {
        if (page === '...') {
            const ellipsis = document.createElement('span');
            ellipsis.className = 'pagination-ellipsis';
            ellipsis.textContent = '...';
            ellipsis.setAttribute('aria-hidden', 'true');
            controls.append(ellipsis);
        } else {
            const button = createPageButton({
                label: String(page),
                page,
                currentPage,
                totalPages,
                hasMoreRecords,
                onPageChange,
            });
            controls.append(button);
        }
    });

    return {
        currentPage,
        totalPages,
        startIndex,
        endIndex,
        recordCount: totalItems,
    };
}

/**
 * Calculates which page numbers to display with ellipsis
 * @param {number} currentPage - Current active page
 * @param {number} totalPages - Total number of pages
 * @param {number} maxVisiblePages - Maximum visible page buttons
 * @returns {Array<number|string>} Array of page numbers and ellipsis markers
 */
function calculatePageNumbers(currentPage, totalPages, maxVisiblePages) {
    const pages = [];

    if (totalPages <= maxVisiblePages + 2) {
        // Show all pages if total is small
        for (let i = 1; i <= totalPages; i += 1) {
            pages.push(i);
        }
    } else {
        // Always show first page
        pages.push(1);

        // Calculate range around current page
        let startPage = Math.max(2, currentPage - 1);
        let endPage = Math.min(totalPages - 1, currentPage + 1);

        // Adjust range to show more pages when near start or end
        if (currentPage <= 3) {
            endPage = Math.min(maxVisiblePages, totalPages - 1);
        } else if (currentPage >= totalPages - 2) {
            startPage = Math.max(2, totalPages - maxVisiblePages + 1);
        }

        // Add ellipsis before middle pages if needed
        if (startPage > 2) {
            pages.push('...');
        }

        // Add middle pages
        for (let i = startPage; i <= endPage; i += 1) {
            pages.push(i);
        }

        // Add ellipsis after middle pages if needed
        if (endPage < totalPages - 1) {
            pages.push('...');
        }

        // Always show last page
        pages.push(totalPages);
    }

    return pages;
}

/**
 * Creates a single page button
 * @param {Object} options - Button options
 * @returns {HTMLButtonElement} The created button element
 */
function createPageButton(options) {
    const {
        label,
        page,
        currentPage,
        totalPages,
        hasMoreRecords,
        onPageChange,
    } = options;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;

    const isActive = page === currentPage;
    
    if (isActive) {
        button.classList.add('is-active');
        button.setAttribute('aria-current', 'page');
    }

    button.addEventListener('click', async () => {
        // Check if clicking on the last page and we might have more records
        if (page === totalPages && hasMoreRecords) {
            // Notify caller that more data needs to be fetched
            await onPageChange(page, true);
        } else {
            // Just change page, no additional data needed
            await onPageChange(page, false);
        }
    });

    return button;
}

/**
 * Updates pagination display (useful for dynamic updates)
 * @param {HTMLElement} container - The container element
 * @param {PaginationConfig} config - Updated pagination configuration
 * @returns {Object} Updated pagination state
 */
export function updatePagination(container, config) {
    return createPagination(container, config);
}

/**
 * Gets pagination slice for current page
 * @param {Array} items - Array of items to paginate
 * @param {number} currentPage - Current page number (1-indexed)
 * @param {number} pageSize - Items per page
 * @returns {Array} Sliced array for current page
 */
export function getPaginatedItems(items, currentPage, pageSize) {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, items.length);
    return items.slice(startIndex, endIndex);
}

/**
 * Calculates pagination metadata
 * @param {number} totalItems - Total number of items
 * @param {number} currentPage - Current page number
 * @param {number} pageSize - Items per page
 * @returns {Object} Pagination metadata
 */
export function getPaginationMeta(totalItems, currentPage, pageSize) {
    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);
    
    return {
        totalPages,
        currentPage: Math.max(1, Math.min(currentPage, totalPages || 1)),
        startIndex,
        endIndex,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
    };
}
