function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function failure(error) {
  return { ok: false, error }
}

export function parseResultResponse(response) {
  let outerResponse = response

  if (typeof response === 'string') {
    try {
      outerResponse = JSON.parse(response)
    } catch {
      return failure('The result response is not valid JSON.')
    }
  }

  if (!isRecord(outerResponse)) {
    return failure('The result response must be a JSON object.')
  }

  if (outerResponse.status !== 'OK') {
    return failure('The result service did not return a successful status.')
  }

  if (typeof outerResponse.message !== 'string') {
    return failure('The result response is missing its JSON message.')
  }

  let resultMessage
  try {
    resultMessage = JSON.parse(outerResponse.message)
  } catch {
    return failure('The nested result message is not valid JSON.')
  }

  if (!isRecord(resultMessage)) {
    return failure('The nested result message must be a JSON object.')
  }

  if (!isRecord(resultMessage.stprofile)) {
    return failure('The result message is missing a valid student profile.')
  }

  if (
    !Array.isArray(resultMessage.header)
    || !resultMessage.header.every((header) => typeof header === 'string' || typeof header === 'number')
  ) {
    return failure('The result message is missing a valid result header.')
  }

  if (
    !Array.isArray(resultMessage.stresult)
    || !resultMessage.stresult.every((row) => Array.isArray(row))
  ) {
    return failure('The result message is missing valid result rows.')
  }

  if (
    resultMessage.stresult.some((row) => row.length !== resultMessage.header.length)
    || (resultMessage.stresult.length > 0 && resultMessage.header.length === 0)
  ) {
    return failure('Result rows do not match the supplied result header.')
  }

  return {
    ok: true,
    empty: resultMessage.stresult.length === 0,
    data: {
      stprofile: resultMessage.stprofile,
      header: resultMessage.header.map(String),
      stresult: resultMessage.stresult,
    },
  }
}
