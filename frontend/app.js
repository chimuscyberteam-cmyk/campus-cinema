const API_URL = 'http://localhost:3000/api/showtimes';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('showtimeForm');
  const movieInput = document.getElementById('movieTitle');
  const idInput = document.getElementById('showtimeId');
  const tableBody = document.querySelector('#showtimesTable tbody');

  // Handle form submission for create/update
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = idInput.value;
    const title = movieInput.value;

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ movie_title: title })
    });

    resetForm();
    loadShowtimes();
  });

  // Expose edit function globally
  window.editShowtime = (id, title) => {
    idInput.value = id;
    movieInput.value = title;
  };

  // Expose delete function globally
  window.deleteShowtime = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadShowtimes();
  };

  // Expose reset function globally
  window.resetForm = () => {
    idInput.value = '';
    movieInput.value = '';
  };

  // Load and display all showtimes
  async function loadShowtimes() {
    const res = await fetch(API_URL);
    const data = await res.json();
    tableBody.innerHTML = '';
    data.forEach(show => {
      const safeTitle = show.movie_title.replace(/'/g, "\\'");
      tableBody.innerHTML += `
        <tr>
          <td>${show.id}</td>
          <td>${show.movie_title}</td>
          <td>${new Date(show.created_at).toLocaleString()}</td>
          <td>${new Date(show.updated_at).toLocaleString()}</td>
          <td>
            <button onclick="editShowtime(${show.id}, '${safeTitle}')">Edit</button>
            <button onclick="deleteShowtime(${show.id})">Delete</button>
          </td>
        </tr>
      `;
    });
  }

  loadShowtimes();
});