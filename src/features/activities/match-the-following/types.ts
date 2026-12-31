// These must match the backend schema in learning-app-backend/schemas/match_schemas.py

export interface MatchPair {
  left: string   // a term, e.g. "Photosynthesis"
  right: string  // what it matches, e.g. "Plants make food using sunlight"
}

export interface MatchResponse {
  pairs: MatchPair[]
}

// These must match learning-app-backend/schemas/picture_match_schemas.py

export interface PictureMatchPair {
  label: string  // correct name of the picture, e.g. "Doctor"
  box: [number, number, number, number]  // [ymin, xmin, ymax, xmax], each 0-1000
}

export interface PictureMatchResponse {
  pairs: PictureMatchPair[]
}
