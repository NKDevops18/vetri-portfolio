import mongoose from 'mongoose';

const additionalSkillSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 80 },
    summary: { type: String, required: true, trim: true, maxlength: 240 },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    displayName: { type: String, required: true, trim: true, maxlength: 100 },
    monogram: { type: String, required: true, trim: true, maxlength: 4 },
    degree: { type: String, required: true, trim: true, maxlength: 120 },
    graduationYear: { type: String, required: true, trim: true, maxlength: 10 },
    college: { type: String, required: true, trim: true, maxlength: 180 },
    tagline: { type: String, required: true, trim: true, maxlength: 200 },
    locationLabel: { type: String, trim: true, maxlength: 180, default: '' },
    phoneDisplay: { type: String, required: true, trim: true, maxlength: 30 },
    phoneHref: { type: String, required: true, trim: true, maxlength: 40 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    emailHref: { type: String, required: true, trim: true, maxlength: 180 },
    linkedinUrl: { type: String, required: true, trim: true, maxlength: 300 },
    linkedinHandle: { type: String, required: true, trim: true, maxlength: 200 },
    githubUrl: { type: String, required: true, trim: true, maxlength: 300 },
    githubHandle: { type: String, required: true, trim: true, maxlength: 200 },
    profileImageUrl: { type: String, trim: true, maxlength: 500, default: '' },
    profileImagePublicId: { type: String, trim: true, maxlength: 250, default: '' },
    personalStatement: { type: String, required: true, trim: true, maxlength: 2000 },
    careerObjective: { type: String, required: true, trim: true, maxlength: 2000 },
    targetAreas: {
      type: [String],
      default: [],
    },
    languages: {
      type: [String],
      default: [],
    },
    additionalSkills: {
      type: [additionalSkillSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: 'Profile',
  }
);

export const Profile = mongoose.model('Profile', profileSchema);
