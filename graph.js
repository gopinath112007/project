/**
 * Sentinel Interactive Network Graph
 * Implements a lightweight force-directed graph layout in HTML5 Canvas
 * Exposed globally on window.SentinelGraph
 */

window.SentinelGraph = {
    canvas: null,
    ctx: null,
    nodes: [],
    edges: [],
    draggedNode: null,
    hoveredNode: null,
    animationFrameId: null,
    width: 0,
    height: 0,
    
    // Physics parameters
    kRepulsion: 1800,
    kAttraction: 0.08,
    damping: 0.85,
    springLength: 100,
    centerGravity: 0.03,

    init(canvasId, hoverCardId) {
        this.canvas = document.getElementById(canvasId);
        this.hoverCard = document.getElementById(hoverCardId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        
        // Setup resizing
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Load data from window.SentinelData
        this.loadData();

        // Bind events
        this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.canvas.addEventListener('mouseup', () => this.onMouseUp());
        this.canvas.addEventListener('mouseleave', () => this.onMouseUp());

        // Start loop
        this.startSimulation();
    },

    resizeCanvas() {
        const container = this.canvas.parentElement;
        this.width = container.clientWidth;
        this.height = container.clientHeight || 400;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    },

    loadData() {
        const rawGraph = window.SentinelData.MOCK_NETWORK_GRAPH;
        
        // Deep copy nodes and assign random initial positions near the center
        this.nodes = rawGraph.nodes.map(node => ({
            ...node,
            x: this.width / 2 + (Math.random() - 0.5) * 150,
            y: this.height / 2 + (Math.random() - 0.5) * 150,
            vx: 0,
            vy: 0,
            radius: node.group === 'suspect' ? 14 : 10
        }));

        this.edges = rawGraph.edges.map(edge => ({ ...edge }));
    },

    reset() {
        this.loadData();
    },

    startSimulation() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        const tick = () => {
            this.updatePhysics();
            this.draw();
            this.animationFrameId = requestAnimationFrame(tick);
        };
        
        this.animationFrameId = requestAnimationFrame(tick);
    },

    updatePhysics() {
        // 1. Repulsion between all node pairs (Coulomb force)
        for (let i = 0; i < this.nodes.length; i++) {
            const nodeA = this.nodes[i];
            for (let j = i + 1; j < this.nodes.length; j++) {
                const nodeB = this.nodes[j];
                
                const dx = nodeB.x - nodeA.x;
                const dy = nodeB.y - nodeA.y;
                const distSqr = dx * dx + dy * dy || 1;
                const dist = Math.sqrt(distSqr);
                
                // Repulsive force magnitude
                const force = this.kRepulsion / distSqr;
                
                const fx = (dx / dist) * force;
                const fy = (dy / dist) * force;
                
                if (nodeA !== this.draggedNode) {
                    nodeA.vx -= fx;
                    nodeA.vy -= fy;
                }
                if (nodeB !== this.draggedNode) {
                    nodeB.vx += fx;
                    nodeB.vy += fy;
                }
            }
        }

        // 2. Attraction along edges (Hooke's Spring force)
        for (const edge of this.edges) {
            const nodeA = this.nodes.find(n => n.id === edge.from);
            const nodeB = this.nodes.find(n => n.id === edge.to);
            if (!nodeA || !nodeB) continue;

            const dx = nodeB.x - nodeA.x;
            const dy = nodeB.y - nodeA.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            
            // Spring displacement force
            const displacement = dist - this.springLength;
            const force = displacement * this.kAttraction;
            
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            
            if (nodeA !== this.draggedNode) {
                nodeA.vx += fx;
                nodeA.vy += fy;
            }
            if (nodeB !== this.draggedNode) {
                nodeB.vx -= fx;
                nodeB.vy -= fy;
            }
        }

        // 3. Gravity towards center & update positions with damping
        const centerX = this.width / 2;
        const centerY = this.height / 2;
        
        for (const node of this.nodes) {
            if (node === this.draggedNode) continue;
            
            // Gravity force
            const dx = centerX - node.x;
            const dy = centerY - node.y;
            node.vx += dx * this.centerGravity;
            node.vy += dy * this.centerGravity;
            
            // Update velocities and positions
            node.vx *= this.damping;
            node.vy *= this.damping;
            node.x += node.vx;
            node.y += node.vy;
            
            // Keep nodes within canvas boundary
            node.x = Math.max(node.radius + 10, Math.min(this.width - node.radius - 10, node.x));
            node.y = Math.max(node.radius + 10, Math.min(this.height - node.radius - 10, node.y));
        }
    },

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        // 1. Draw Edges
        for (const edge of this.edges) {
            const nodeA = this.nodes.find(n => n.id === edge.from);
            const nodeB = this.nodes.find(n => n.id === edge.to);
            if (!nodeA || !nodeB) continue;

            const isHighlighted = (this.hoveredNode && (this.hoveredNode.id === nodeA.id || this.hoveredNode.id === nodeB.id));

            this.ctx.beginPath();
            this.ctx.moveTo(nodeA.x, nodeA.y);
            this.ctx.lineTo(nodeB.x, nodeB.y);
            
            // Styling lines
            if (isHighlighted) {
                this.ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
                this.ctx.lineWidth = 2.0;
            } else {
                this.ctx.strokeStyle = 'rgba(48, 62, 92, 0.35)';
                this.ctx.lineWidth = 1.0;
            }
            this.ctx.stroke();

            // Draw edge labels if hovered
            if (isHighlighted && edge.label) {
                const midX = (nodeA.x + nodeB.x) / 2;
                const midY = (nodeA.y + nodeB.y) / 2;
                
                this.ctx.fillStyle = '#8e9fae';
                this.ctx.font = '9px JetBrains Mono';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(edge.label, midX, midY - 6);
            }
        }

        // 2. Draw Nodes
        for (const node of this.nodes) {
            const isHovered = this.hoveredNode && this.hoveredNode.id === node.id;
            
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            
            // Set colors based on group
            let fillColor, glowColor;
            if (node.group === 'suspect') {
                fillColor = '#ff3b30'; // Red
                glowColor = 'rgba(255, 59, 48, 0.4)';
            } else if (node.group === 'crypto') {
                fillColor = '#00f0ff'; // Cyan
                glowColor = 'rgba(0, 240, 255, 0.4)';
            } else {
                fillColor = '#ff9f0a'; // Amber
                glowColor = 'rgba(255, 159, 10, 0.4)';
            }

            this.ctx.fillStyle = fillColor;
            
            // Glowing shadow effect for active nodes
            if (isHovered) {
                this.ctx.shadowColor = fillColor;
                this.ctx.shadowBlur = 15;
                this.ctx.strokeStyle = '#ffffff';
                this.ctx.lineWidth = 2;
            } else {
                this.ctx.shadowBlur = 0;
                this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
                this.ctx.lineWidth = 1;
            }
            
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.shadowBlur = 0; // reset shadow

            // Draw text labels
            this.ctx.fillStyle = isHovered ? '#ffffff' : '#8e9fae';
            this.ctx.font = isHovered ? 'bold 10px Inter' : '10px Inter';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(node.label, node.x, node.y + node.radius + 15);
        }
    },

    getNodeAtPosition(x, y) {
        for (const node of this.nodes) {
            const dx = node.x - x;
            const dy = node.y - y;
            if (dx * dx + dy * dy <= node.radius * node.radius) {
                return node;
            }
        }
        return null;
    },

    onMouseDown(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        const clickedNode = this.getNodeAtPosition(mouseX, mouseY);
        if (clickedNode) {
            this.draggedNode = clickedNode;
            clickedNode.vx = 0;
            clickedNode.vy = 0;
        }
    },

    onMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        if (this.draggedNode) {
            // Drag node
            this.draggedNode.x = mouseX;
            this.draggedNode.y = mouseY;
            this.draggedNode.vx = 0;
            this.draggedNode.vy = 0;
        } else {
            // Detect Hover
            const hovered = this.getNodeAtPosition(mouseX, mouseY);
            if (hovered !== this.hoveredNode) {
                this.hoveredNode = hovered;
                this.updateHoverCard(hovered);
            }
        }
    },

    onMouseUp() {
        this.draggedNode = null;
    },

    updateHoverCard(node) {
        if (!node) {
            this.hoverCard.innerHTML = 'Hover over a node to read connections...';
            this.hoverCard.style.borderColor = 'rgba(0, 240, 255, 0.2)';
            return;
        }

        // Trace connections
        const connectedEdges = this.edges.filter(e => e.from === node.id || e.to === node.id);
        let connectionsHtml = '';
        
        for (const edge of connectedEdges) {
            const otherId = edge.from === node.id ? edge.to : edge.from;
            const otherNode = this.nodes.find(n => n.id === otherId);
            if (otherNode) {
                connectionsHtml += `<div style="margin-top: 4px;">&rarr; <strong>${edge.label}</strong> to <em>${otherNode.label}</em></div>`;
            }
        }

        this.hoverCard.innerHTML = `
            <strong>${node.title || node.label}</strong>
            <div style="font-size: 9px; color: #5e6f80; margin-top: 2px;">Type: ${node.group.toUpperCase()} | ID: ${node.id}</div>
            ${connectionsHtml ? `<div style="border-top: 1px solid rgba(255,255,255,0.05); margin-top: 6px; padding-top: 4px;">${connectionsHtml}</div>` : ''}
        `;
        
        // Highlight hover card border matching node group
        if (node.group === 'suspect') {
            this.hoverCard.style.borderColor = '#ff3b30';
        } else if (node.group === 'crypto') {
            this.hoverCard.style.borderColor = '#00f0ff';
        } else {
            this.hoverCard.style.borderColor = '#ff9f0a';
        }
    }
};
