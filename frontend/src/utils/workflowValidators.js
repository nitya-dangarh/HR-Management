export const validateWorkflow = (nodes, edges) => {
  const errors = []
  const startNodes = nodes.filter((n) => n.type === 'Start')
  const endNodes = nodes.filter((n) => n.type === 'End')

  if (startNodes.length === 0) errors.push('Start node is required')
  if (startNodes.length > 1) errors.push('Only one Start node allowed')
  if (endNodes.length === 0) errors.push('End node is required')

  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const incoming = {}
  const outgoing = {}
  edges.forEach((e) => {
    outgoing[e.source] = (outgoing[e.source] || 0) + 1
    incoming[e.target] = (incoming[e.target] || 0) + 1
  })

  startNodes.forEach((s) => {
    if (incoming[s.id]) errors.push('Start node cannot have incoming edges')
  })
  endNodes.forEach((e) => {
    if (outgoing[e.id]) errors.push('End node cannot have outgoing edges')
  })

  // Connectivity and cycle detection
  const graph = {}
  nodes.forEach((n) => (graph[n.id] = []))
  edges.forEach((e) => graph[e.source]?.push(e.target))

  const visited = new Set()
  const stack = new Set()
  let hasCycle = false
  const dfsCycle = (nodeId) => {
    if (stack.has(nodeId)) {
      hasCycle = true
      return
    }
    if (visited.has(nodeId)) return
    visited.add(nodeId)
    stack.add(nodeId)
    graph[nodeId]?.forEach(dfsCycle)
    stack.delete(nodeId)
  }
  nodes.forEach((n) => dfsCycle(n.id))
  if (hasCycle) errors.push('Workflow has cycles')

  // End reachable from start
  if (startNodes[0]) {
    const reachable = new Set()
    const dfsReach = (id) => {
      if (reachable.has(id)) return
      reachable.add(id)
      graph[id]?.forEach(dfsReach)
    }
    dfsReach(startNodes[0].id)
    endNodes.forEach((e) => {
      if (!reachable.has(e.id)) errors.push('End node is not reachable from Start')
    })
    if (reachable.size < nodes.length) errors.push('All nodes must be connected to the main flow')
  }

  return { valid: errors.length === 0, errors }
}

export const serializeWorkflow = (nodes, edges) => ({
  nodes: nodes.map(({ id, type, data, position }) => ({ id, type, data, position })),
  edges: edges.map(({ id, source, target }) => ({ id, source, target })),
})

