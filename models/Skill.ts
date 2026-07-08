import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ISkill extends Document {
  name: string
  category: 'Frontend' | 'Backend' | 'Database' | 'Programming' | 'Tools'
  proficiency: number
  icon?: string
  order: number
}

const SkillSchema = new Schema<ISkill>({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Frontend', 'Backend', 'Database', 'Programming', 'Tools']
  },
  proficiency: {
    type: Number,
    min: 0,
    max: 100,
    default: 80
  },
  icon: String,
  order: {
    type: Number,
    default: 0
  }
})

const Skill: Model<ISkill> = mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema)

export default Skill
