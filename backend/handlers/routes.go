package handlers

import "net/http"

// RegisterRoutes registers all generated API routes
func RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/projects", GetRelatedProjects)
	mux.HandleFunc("GET /api/projects/{slug}", GetRelatedProjects)
	mux.HandleFunc("GET /api/projects/related/{id}", GetRelatedProjects)
	mux.HandleFunc("GET /api/categories", GetCategories)
	mux.HandleFunc("GET /api/skills", GetSkills)
	mux.HandleFunc("GET /api/about", GetAbout)
	mux.HandleFunc("GET /api/experience", GetExperience)
	mux.HandleFunc("GET /api/testimonials", GetTestimonials)
}
