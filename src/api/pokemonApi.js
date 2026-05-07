import axiosInstance from './axiosConfig'

export const getAll = async (limit = 20) => {
  try {
    const response = await axiosInstance.get(`/pokemon?limit=${limit}`)
    return response.data.results
  } catch (error) {
    throw new Error('Kunde inte hämta Pokémon: ' + error.message, { cause: error })
  }
}

export const getById = async (id) => {
  try {
    const response = await axiosInstance.get(`/pokemon/${id}`)
    return response.data
  } catch (error) {
    throw new Error('Kunde inte hämta Pokémon: ' + error.message, { cause: error })
  }
}

export const create = (data) => {
  return { ...data, id: Date.now() }
}

export const update = (id, data) => {
  return { ...data, id }
}

export const deleteById = (id) => {
  return id
}