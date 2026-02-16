package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetAbout(w http.ResponseWriter, r *http.Request) {
	var about models.About
	if err := db.DB.Where("is_active = ?", true).First(&about).Error; err != nil {
		utils.SendError(w, "About content not found", http.StatusNotFound)
		return
	}

	utils.SendSuccess(w, about)
}
