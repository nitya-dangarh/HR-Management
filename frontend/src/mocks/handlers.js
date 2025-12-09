import { http, HttpResponse } from 'msw'

const automations = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
]

export const handlers = [
  http.get('/automations', () => {
    return HttpResponse.json(automations)
  }),

  http.post('/simulate', async ({ request }) => {
    const body = await request.json()
    const steps = body?.nodes
      ? ['Start → Task', 'Task → Approval', 'Approval → Automated Step', 'Workflow Complete']
      : []
    return HttpResponse.json({ steps })
  }),
]

