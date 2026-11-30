import useFetch from './useFetch.js'
import { searchBooks, getBookDetail } from '../services/bookService.js'

export function useBooks(params) {
  return useFetch((signal) => searchBooks(params, signal), JSON.stringify(params))
}

export function useBookDetail(id) {
  return useFetch((signal) => getBookDetail(id, signal), id)
}
