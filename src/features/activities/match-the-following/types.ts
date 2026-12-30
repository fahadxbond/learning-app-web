// These must match the backend schema in learning-app-backend/schemas/match_schemas.py

export interface MatchPair {
  left: string   // a term, e.g. "Photosynthesis"
  right: string  // what it matches, e.g. "Plants make food using sunlight"
}

export interface MatchResponse {
  pairs: MatchPair[]
}
