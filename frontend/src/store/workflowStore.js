import { create } from 'zustand'
import { nanoid } from 'nanoid'

const initialNodes = []
const initialEdges = []

const defaultNodeData = {
  Start: { title: 'Start', metadata: [] },
  Task: { title: 'Task', description: '', assignee: '', dueDate: '', customFields: [] },
  Approval: { title: 'Approval', approverRole: '', threshold: '' },
  Automated: { title: 'Automated', actionId: '', params: {} },
  End: { title: 'End', message: '', summary: false },
}

export const useWorkflowStore = create((set, get) => ({
  nodes: initialNodes,
  edges: initialEdges,
  selectedNodeId: null,

  setSelectedNode: (id) => set({ selectedNodeId: id }),

  addNode: (type, position) =>
    set((state) => {
      const id = nanoid()
      const data = defaultNodeData[type] ? { ...defaultNodeData[type], type } : { title: type, type }
      return {
        nodes: [
          ...state.nodes,
          {
            id,
            type,
            position,
            data,
          },
        ],
        selectedNodeId: id,
      }
    }),

  updateNode: (id, updates) =>
    set((state) => ({
      nodes: state.nodes.map((node) => (node.id === id ? { ...node, data: { ...node.data, ...updates } } : node)),
    })),

  deleteNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter((edge) => edge.source !== id && edge.target !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    })),

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  addEdge: (edge) =>
    set((state) => ({
      edges: [...state.edges, edge],
    })),

  reset: () => set({ nodes: initialNodes, edges: initialEdges, selectedNodeId: null }),
}))

