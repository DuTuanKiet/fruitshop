import api from '@/services/api'

export default {

  async getAll(){

    const res = await api.get('/categories')

    return res.data

  },

  async create(data){

    const res = await api.post('/categories',data)

    return res.data

  },

  async update(id,data){

    const res = await api.put(`/categories/${id}`,data)

    return res.data

  },

  async remove(id){

    const res = await api.delete(`/categories/${id}`)

    return res.data

  }

}