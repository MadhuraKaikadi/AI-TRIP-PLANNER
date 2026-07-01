import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: false }, // not required for Google OAuth users
    googleId: { type: String },
    profilePhoto: { type: String, default: "" },
    preferences: {
      travelStyle: { type: String, default: "" }, // Adventure, Relaxation, Luxury, Budget, Nature, Cultural
      foodPreference: { type: String, default: "" },
      transportPreference: { type: String, default: "" },
      hotelPreference: { type: String, default: "" },
      defaultBudget: { type: Number, default: 0 },
    },
    savedTrips: [{ type: mongoose.Schema.Types.ObjectId, ref: "Trip" }],
    role: { type: String, enum: ["user", "admin"], default: "user" },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false;
  return bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  return obj;
};

export default mongoose.model("User", userSchema);
