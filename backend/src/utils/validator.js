/**
 * Validates an edge string and returns a result object.
 * @param {string} edge 
 * @returns {{isValid: boolean, reason?: string}}
 */
const validateEdge = (edge) => {
    if (typeof edge !== 'string' || !edge.trim()) {
        return { isValid: false, reason: "Input is empty" };
    }
    
    const trimmed = edge.trim();
    
    // Check format "X->Y"
    if (!trimmed.includes('->')) {
        return { isValid: false, reason: "Input does not contain '->'" };
    }

    const parts = trimmed.split('->');
    if (parts.length !== 2) {
        return { isValid: false, reason: "Invalid format: must contain exactly one '->'" };
    }

    const [parent, child] = parts.map(p => p.trim());

    // Check if nodes are empty
    if (!parent || !child) {
        return { isValid: false, reason: "Node names cannot be empty" };
    }

    // Check single uppercase letter
    const isSingleUppercase = (s) => /^[A-Z]$/.test(s);
    
    if (!isSingleUppercase(parent)) {
        if (/^[a-z]$/.test(parent)) {
            return { isValid: false, reason: "Node must be a single uppercase letter" };
        } else if (parent.length > 1) {
            return { isValid: false, reason: "Node must be a single letter" };
        } else {
            return { isValid: false, reason: "Node must be a letter" };
        }
    }
    
    if (!isSingleUppercase(child)) {
        if (/^[a-z]$/.test(child)) {
            return { isValid: false, reason: "Node must be a single uppercase letter" };
        } else if (child.length > 1) {
            return { isValid: false, reason: "Node must be a single letter" };
        } else {
            return { isValid: false, reason: "Node must be a letter" };
        }
    }

    // Self-loop check
    if (parent === child) {
        return { isValid: false, reason: "Self-loop is not allowed" };
    }

    return { isValid: true };
};

module.exports = {
    validateEdge
};
