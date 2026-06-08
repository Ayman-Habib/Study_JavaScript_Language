async function isWinner(countryName) {
  try {
    const country = await db.getWinner(countryName)

    if (country.continent !== 'Europe') {
      return `${country.name} is not what we are looking for because of the continent`
    }

    const results = await db.getResults(country.id)

    if (!results || results.length === 0) {
      return `${country.name} never was a winner`
    }

    if (results.length < 3) {
      return `${country.name} is not what we are looking for because of the number of times it was champion`
    }

    const years = results.map(r => r.year).join(', ')
    const scores = results.map(r => r.score).join(', ')

    return `${country.name} won the FIFA World Cup in ${years} winning by ${scores}`

  } catch (err) {
    return `${countryName} never was a winner`
  }
}