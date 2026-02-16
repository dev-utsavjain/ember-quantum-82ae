package models

import (
	"time"
	"gorm.io/gorm"
)

type Project struct {
	gorm.Model
	Title        string         `gorm:"type:varchar(255);not null" json:"title"`
	Slug         string         `gorm:"type:varchar(255);unique;not null" json:"slug"`
	Description  string         `gorm:"type:text" json:"description"`
	Content      string         `gorm:"type:text" json:"content"`
	Client       string         `gorm:"type:varchar(255)" json:"client"`
	Date         *time.Time     `gorm:"type:date" json:"date"`
	Link         string         `gorm:"type:varchar(500)" json:"link"`
	Featured     bool           `gorm:"default:false" json:"featured"`
	Images       string         `gorm:"type:jsonb" json:"images"`
	Technologies string         `gorm:"type:jsonb" json:"technologies"`
	CategoryID   int64          `gorm:"index" json:"category_id"`
	Category     Category       `gorm:"foreignKey:CategoryID" json:"category"`
}

func (Project) TableName() string {
	return "projects"
}
