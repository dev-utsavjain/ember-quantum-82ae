package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetExperience(w http.ResponseWriter, r *http.Request) {
	var experiences []models.Experience
	if err := db.DB.Order("start_date DESC").Find(&experiences).Error; err != nil {
		utils.SendError(w, "Failed to fetch experience", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, experiences)
}
