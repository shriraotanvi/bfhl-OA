const { validateEdge } = require('../utils/validator');

/**
 * Main service to process graph edges and compute structural insights.
 * Strictly complies with the JSON format shown in the technical evaluation.
 */
class GraphService {
    processData(inputData) {
        const invalid_entries_list = [];
        const invalid_entries_reasons = []; // Store reasons for invalid entries
        const duplicate_edges = [];
        const seen_duplicates = new Set();
        const valid_edges_map = new Map(); // "parent->child" -> boolean
        const processed_edges = []; // Array of {parent, child}
        const nodes_with_parents = new Set(); // To handle multi-parent rule

        inputData.forEach(entry => {
            const validation = validateEdge(entry);
            if (!validation.isValid) {
                invalid_entries_list.push(entry); // Screenshot shows raw strings
                invalid_entries_reasons.push(validation.reason); // Store the reason
                return;
            }

            const trimmed = entry.trim();
            const [parent, child] = trimmed.split('->');

            // DUPLICATE EDGE HANDLING: Only the first occurrence used. 
            // Subsequent duplicates added ONCE to duplicate_edges.
            if (valid_edges_map.has(trimmed)) {
                if (!seen_duplicates.has(trimmed)) {
                    duplicate_edges.push(trimmed);
                    seen_duplicates.add(trimmed);
                }
                return;
            }

            // MULTI-PARENT RULE: Keep ONLY the first edge. Ignore subsequent SILENTLY.
            if (nodes_with_parents.has(child)) {
                return;
            }

            valid_edges_map.set(trimmed, true);
            nodes_with_parents.add(child);
            processed_edges.push({ parent, child });
        });

        // Build adjacency list
        const adj = {};
        const allNodes = new Set();
        const inDegree = {};

        processed_edges.forEach(({ parent, child }) => {
            if (!adj[parent]) adj[parent] = [];
            adj[parent].push(child);
            allNodes.add(parent);
            allNodes.add(child);
            inDegree[child] = (inDegree[child] || 0) + 1;
            if (!inDegree[parent]) inDegree[parent] = 0;
        });

        // Components separation
        const components = this.getComponents(allNodes, adj);
        const hierarchies = [];

        components.forEach(componentNodes => {
            // ROOT DETECTION: Node that never appears as child.
            let roots = componentNodes.filter(node => !inDegree[node] || inDegree[node] === 0);
            
            if (roots.length === 0 && componentNodes.length > 0) {
                // CYCLE CASE (No root exists): Choose lexicographically smallest as root.
                const root = componentNodes.sort()[0];
                const cycleResult = this.processComponent(root, adj, true);
                hierarchies.push(cycleResult);
            } else {
                // Non-cycle components (can have multiple roots)
                roots.sort().forEach(root => {
                    const result = this.processComponent(root, adj);
                    hierarchies.push(result);
                });
            }
        });

        // SUMMARY CORRECTNESS
        const total_trees = hierarchies.filter(h => !h.has_cycle).length;
        const total_cycles = hierarchies.filter(h => h.has_cycle).length;
        
        let largest_tree_root = "";
        let maxDepth = -1;

        hierarchies.forEach(h => {
            if (!h.has_cycle) {
                if (h.depth > maxDepth) {
                    maxDepth = h.depth;
                    largest_tree_root = h.root;
                } else if (h.depth === maxDepth) {
                    if (!largest_tree_root || h.root < largest_tree_root) {
                        largest_tree_root = h.root;
                    }
                }
            }
        });

        // JSON names match screenshot exactly (using spaces in keys)
        return {
            hierarchies,
            "invalid entries": invalid_entries_list,
            "invalid_entries_reasons": invalid_entries_reasons,
            "duplicate_edges": duplicate_edges,
            "summary": {
                "total trees": total_trees,
                "total cycles": total_cycles,
                "largest_tree_root": largest_tree_root
            }
        };
    }

    getComponents(allNodes, adj) {
        const visited = new Set();
        const components = [];
        const nodesArray = Array.from(allNodes);

        const undirectedAdj = {};
        allNodes.forEach(node => { undirectedAdj[node] = []; });
        Object.keys(adj).forEach(u => {
            adj[u].forEach(v => {
                undirectedAdj[u].push(v);
                if (!undirectedAdj[v]) undirectedAdj[v] = [];
                undirectedAdj[v].push(u);
            });
        });

        nodesArray.forEach(node => {
            if (!visited.has(node)) {
                const component = [];
                const queue = [node];
                visited.add(node);
                while (queue.length > 0) {
                    const curr = queue.shift();
                    component.push(curr);
                    (undirectedAdj[curr] || []).forEach(neighbor => {
                        if (!visited.has(neighbor)) {
                            visited.add(neighbor);
                            queue.push(neighbor);
                        }
                    });
                }
                components.push(component);
            }
        });

        return components;
    }

    processComponent(root, adj, forceCycle = false) {
        const { hasCycle } = this.detectCycle(root, adj);
        const isCycle = hasCycle || forceCycle;

        if (isCycle) {
            return {
                root,
                tree: {},
                has_cycle: true
            };
        } else {
            // Screenshot shows root node IS repeated as the first key of the tree
            const treeData = this.buildTree(root, adj);
            const wrappedTree = { [root]: treeData };
            const depth = this.calculateDepth(wrappedTree);
            return {
                root,
                tree: wrappedTree,
                depth
            };
        }
    }

    detectCycle(startNode, adj) {
        const visited = new Set();
        const recStack = new Set();
        let hasCycle = false;

        const dfs = (node) => {
            visited.add(node);
            recStack.add(node);
            const neighbors = adj[node] || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    if (dfs(neighbor)) return true;
                } else if (recStack.has(neighbor)) {
                    hasCycle = true;
                    return true;
                }
            }
            recStack.delete(node);
            return false;
        };

        dfs(startNode);
        return { hasCycle };
    }

    buildTree(node, adj) {
        const tree = {};
        const children = adj[node] || [];
        children.sort().forEach(child => {
            tree[child] = this.buildTree(child, adj);
        });
        return tree;
    }

    calculateDepth(tree) {
        const keys = Object.keys(tree);
        if (keys.length === 0) return 0;
        
        let maxSubDepth = 0;
        keys.forEach(key => {
            maxSubDepth = Math.max(maxSubDepth, this.calculateDepth(tree[key]));
        });
        
        return 1 + maxSubDepth;
    }
}

module.exports = new GraphService();
