package models

import (
	"gorm.io/gorm"
)

type About struct {
	gorm.Model
	Title       string `gorm:"type:varchar(255);not null" json:"title"`
	Content     string `gorm:"type:text;not null" json:"content"`
	Image       string `gorm:"type:varchar(500)" json:"image"`
	ResumeLink  string `gorm:"type:varchar(500)" json:"resume_link"`
	Email       string `gorm:"type:varchar(255)" json:"email"`
	Phone       string `gorm:"type:varchar(50)" json:"phone"`
	Location    string `gorm:"type:varchar(255)" json:"location"`
	LinkedIn    string `gorm:"type:varchar(500)" json:"linkedin"`
	GitHub      string `gorm:"type:varchar(500)" json:"github"`
	Twitter     string `gorm:"type:varchar(500)" json:"twitter"`
	IsActive    bool   `gorm:"default:true" json:"is_active"`
}

func (About) TableName() string {
	return "abouts"
}