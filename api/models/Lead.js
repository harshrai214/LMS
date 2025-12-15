// import mongoose from "mongoose";

// const leadSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     phone: { type: String, required: true },
//     email: { type: String },
//     service: { type: String },

//     source: {
//       type: String,
//       enum: ["website", "meta", "google"],
//       required: true,
//     },

//     campaign: { type: String },          // ad campaign or keyword
//     status: {
//       type: String,
//       enum: ["new", "in-progress", "converted", "closed"],
//       default: "new",
//     },
//     assignedTo: { type: String },        // sales person name / id
//   },
//   {
//     timestamps: true,                    // adds createdAt & updatedAt
//   }
// );

// const Lead = mongoose.model("Lead", leadSchema);

// export default Lead;


import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    service: { type: String },

    // website | meta | google
    source: {
      type: String,
      enum: ["website", "meta", "google"],
      required: true,
    },

    // For ads
    campaign: { type: String }, // ad campaign name / adset
    keyword: { type: String }, // search keyword for Google Ads

    // Pipeline
    status: {
      type: String,
      enum: ["new", "in-progress", "converted", "closed"],
      default: "new",
    },

    // Sales assignment
    assignedTo: { type: String }, // sales person name / id
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;
