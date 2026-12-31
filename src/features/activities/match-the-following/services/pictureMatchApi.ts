import { apiUpload } from '../../../../services/api'
import type { PictureMatchResponse } from '../types'

export async function generatePictureMatch(image: File): Promise<PictureMatchResponse> {
  return apiUpload<PictureMatchResponse>('/generate-picture-match', image)
}
