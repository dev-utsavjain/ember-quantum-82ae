package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetTestimonials(w http.ResponseWriter, r *http.Request) {
	var testimonials []models.Testimonial
	if err := db.DB.Preload("Project").Order("created_at DESC").Find(&testimonials).Error; err != nil {
		utils.SendError(w, "Failed to fetch testimonials", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, testimonials)
}
