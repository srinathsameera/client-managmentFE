import { api } from "../index";

export default {
  //get all client
  async getClient() {
    return await api.get(`/client`);
  },

  //search client by phone
  async searchClient(phone) {
    return await api.get(`/client`, { params: { phone } });
  },

  //store client
  async storeClient(payload) {
    return await api.post(`/client/store`, payload);
  },

  //edit client
  async editClient(id, payload) {
    return await api.put(`/client/update/${id}`, payload);
  },

  //delete client
  async deleteClient(id) {
    return await api.delete(`/client/delete/${id}`);
  },
};
