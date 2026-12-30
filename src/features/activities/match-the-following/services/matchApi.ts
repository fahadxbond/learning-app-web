import { apiPost } from '../../../../services/api'
import type { MatchResponse } from '../types'

export async function generateMatch(text: string): Promise<MatchResponse> {
  return apiPost<MatchResponse>('/generate-match', { text })
}
