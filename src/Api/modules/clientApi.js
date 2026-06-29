import { api } from "../index";

export default {
  //get all client
  async getClient() {
    return await api.get(`/client`);
  },

  //store client
  async storeClient(payload) {
    return await api.post(`/client/store`, payload);
  },

  //edit client
  async editClient(id, payload) {
    return await api.put(`/client/edit/${id}`, payload);
  },

  //delete client
  async deleteClient(id) {
    return await api.delete(`/client/delete/${id}`);
  },
};
