export interface CatState {
  now: {
    cat_name: string
    where_to: string
    by_user: string
    timestamp: string
  },
  stats: {
    [place: string]: number
  }
}
