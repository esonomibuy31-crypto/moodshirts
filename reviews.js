"use strict";

(function () {
  const config = window.MOODSHIRTS_SUPABASE_CONFIG;
  const list = document.getElementById("reviews-list");
  const form = document.getElementById("review-form");
  if (!list || !form) return;

  const status = document.getElementById("review-status");
  const submitButton = form.querySelector("button[type='submit']");

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function showUnavailable() {
    list.innerHTML = "<p class='reviews-message'>No se pudieron cargar las reseñas ahora mismo.</p>";
    status.textContent = "El formulario todavía no está disponible. Inténtalo más tarde.";
    status.classList.add("error");
    submitButton.disabled = true;
  }

  if (!config || !window.supabase || typeof window.supabase.createClient !== "function") {
    showUnavailable();
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });

  function renderReview(review) {
    const rating = Math.min(5, Math.max(1, Number(review.rating) || 0));
    const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
    const date = review.created_at ? new Date(review.created_at) : null;
    const validDate = date && !Number.isNaN(date.getTime());
    const dateText = validDate ? date.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }) : "";
    const dateMarkup = validDate ? "<time datetime='" + escapeHtml(date.toISOString()) + "'>" + escapeHtml(dateText) + "</time>" : "";
    return "<article class='review-item'><div class='review-item-head'><strong>" + escapeHtml(review.name || "Cliente") + "</strong><span class='review-stars' aria-label='Valoración: " + rating + " de 5'>" + stars + "</span></div><p>" + escapeHtml(review.comment || "") + "</p>" + dateMarkup + "</article>";
  }

  async function loadReviews() {
    list.innerHTML = "<p class='reviews-message'>Cargando reseñas…</p>";
    const result = await client.from(config.reviewsTable)
      .select("name,rating,comment,created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(12);

    if (result.error) {
      console.error("No se pudieron cargar las reseñas de MoodShirts.", result.error);
      list.innerHTML = "<p class='reviews-message'>Las reseñas se mostrarán aquí cuando terminemos de configurar el acceso.</p>";
      return;
    }

    if (!result.data || result.data.length === 0) {
      list.innerHTML = "<p class='reviews-message'>Todavía no hay reseñas aprobadas. ¡Puedes dejar la primera!</p>";
      return;
    }

    list.innerHTML = result.data.map(renderReview).join("");
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (String(formData.get("website") || "").trim()) return;

    const name = String(formData.get("name") || "").trim();
    const comment = String(formData.get("comment") || "").trim();
    const rating = Number(formData.get("rating"));

    if (name.length < 2 || name.length > 60 || comment.length < 10 || comment.length > 800 || rating < 1 || rating > 5) {
      status.textContent = "Revisa el nombre, la puntuación y la longitud de tu opinión.";
      status.classList.add("error");
      return;
    }

    submitButton.disabled = true;
    status.classList.remove("error");
    status.textContent = "Enviando tu reseña…";

    const result = await client.from(config.reviewsTable).insert({
      name: name,
      rating: rating,
      comment: comment,
      approved: false
    });

    submitButton.disabled = false;
    if (result.error) {
      console.error("No se pudo enviar la reseña de MoodShirts.", result.error);
      status.textContent = "No se pudo enviar. Comprueba la conexión e inténtalo de nuevo.";
      status.classList.add("error");
      return;
    }

    form.reset();
    status.textContent = "¡Gracias! Tu reseña queda pendiente de revisión antes de publicarse.";
  });

  loadReviews();
})();
