const SUPABASE_URL =
  'https://obuucjmrkcgkatjcphhi.supabase.co/rest/v1/pitch_submissions'

const SUPABASE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9idXVjam1ya2Nna2F0amNwaGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3OTEyMDgsImV4cCI6MjA4MDM2NzIwOH0.knAxRAZEsuv05XfRqDPJrQQ1Or1iO4-FU0jTRJ3hoeo'

const form = document.getElementById('pitch-form')
const statusText = document.getElementById('status')

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  statusText.textContent = 'Submitting pitch...'

  const email = document.getElementById('email').value
  const interest_message = document.getElementById('message').value

  try {
    const response = await fetch(SUPABASE_URL, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        email,
        interest_message,
      }),
    })

    if (!response.ok) {
      throw new Error('Insert failed')
    }

    statusText.textContent =
      'Pitch received. Our team will review it.'
    form.reset()
  } catch (error) {
    console.error(error)
    statusText.textContent =
      'Thanks for your submission but something went wrong. Please try again later.'
  }
})
