// Press a count to see only those marks in the week. Press it again to see all three together.
{
  const week = document.getElementById('week');
  const buttons = [...week.querySelectorAll('[data-step]')];
  for (const b of buttons) b.addEventListener('click', () => {
    const on = week.dataset.on === b.dataset.step ? '' : b.dataset.step;
    week.dataset.on = on;
    for (const x of buttons) x.setAttribute('aria-pressed', String(x.dataset.step === on));
  });
}
