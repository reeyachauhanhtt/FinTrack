const BASE_URL = 'http://localhost:3000/transactions';

export const TransactionAPI = {
  getAll: async () => {
    const res = await fetch(BASE_URL);
    return res.json();
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return res.json();
  },

  add: async (data) => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  delete: async (id) => {
    await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });
  },

  deleteAll: async () => {
    const res = await fetch(BASE_URL);
    const data = await res.json();

    await Promise.all(
      data.map((tx) => fetch(`${BASE_URL}/${tx.id}`, { method: 'DELETE' }))
    );
  },
};
