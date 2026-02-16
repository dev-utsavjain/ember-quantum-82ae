package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetRelatedProjects(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id == "" {
		utils.SendError(w, "ID is required", http.StatusBadRequest)
		return
	}

	var currentProject models.Project
	if err := db.DB.Where("id = ?", id).First(&currentProject).Error; err != nil {
		utils.SendError(w, "Project not found", http.StatusNotFound)
		return
	}

	var relatedProjects []models.Project
	if err := db.DB.Where("id != ? AND category_id = ?", id, currentProject.CategoryID).
		Order("created_at DESC").
		Limit(4).
		Preload("Category").
		Find(&relatedProjects).Error; err != nil {
		utils.SendError(w, "Failed to fetch related projects", http.StatusInternalServerError)
		return
	}

	utils.SendSuccess(w, relatedProjects)
}
