package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetSkills(w http.ResponseWriter, r *http.Request) {
	var skills []models.Skill
	if err := db.DB.Order("category, \"order\", name").Find(&skills).Error; err != nil {
		utils.SendError(w, "Failed to fetch skills", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, skills)
}
