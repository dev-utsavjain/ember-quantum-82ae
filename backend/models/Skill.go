package models

import (
	"gorm.io/gorm"
)

type Skill struct {
	gorm.Model
	Name     string `gorm:"type:varchar(100);not null" json:"name"`
	Category string `gorm:"type:varchar(50);index" json:"category"`
	Level    int    `gorm:"check:level >= 0 AND level <= 100" json:"level"`
	Order    int    `gorm:"default:0" json:"order"`
}

func (Skill) TableName() string {
	return "skills"
}
