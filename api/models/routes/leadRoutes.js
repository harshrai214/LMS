// import express from "express";
// import Lead from "../Lead.js"

// const router = express.Router();

// // create lead from WEBSITE
// router.post("/website", async (req, res) => {
//   try {
//     console.log("req.body is:", req.body);
//     const { name, phone, email, service } = req.body;

//     if (!name || !phone) {
//       return res.status(400).json({ message: "Name and phone are required" });
//     }

//     // ...


//     const lead = await Lead.create({
//       name,
//       phone,
//       email,
//       service,
//       source: "website",
//     });

//     res.status(201).json(lead);
//   } catch (err) {
//     console.error("Create website lead error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // list leads with optional filters
// router.get("/", async (req, res) => {
//   try {
//     const { source, status } = req.query;

//     const filter = {};

//     if (source && source !== "all") {
//       filter.source = source;           // website | meta | google
//     }

//     if (status && status !== "all") {
//       filter.status = status;           // new | in-progress | converted | closed
//     }

//     const leads = await Lead.find(filter).sort({ createdAt: -1 });

//     res.json(leads);
//   } catch (err) {
//     console.error("Get leads error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// // create lead from META (Facebook / Instagram)
// router.post("/meta", async (req, res) => {
//   try {
//     const { name, phone, email, service, campaign } = req.body;

//     if (!name || !phone) {
//       return res.status(400).json({ message: "Name and phone are required" });
//     }

//     const lead = await Lead.create({
//       name,
//       phone,
//       email,
//       service,
//       campaign,
//       source: "meta",
//     });

//     res.status(201).json(lead);
//   } catch (err) {
//     console.error("Create meta lead error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // create lead from GOOGLE Ads
// router.post("/google", async (req, res) => {
//   try {
//     const { name, phone, email, service, campaign } = req.body;

//     if (!name || !phone) {
//       return res.status(400).json({ message: "Name and phone are required" });
//     }

//     const lead = await Lead.create({
//       name,
//       phone,
//       email,
//       service,
//       campaign,
//       source: "google",
//     });

//     res.status(201).json(lead);
//   } catch (err) {
//     console.error("Create google lead error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// router.put("/:id", async (req, res) => {
//   try {
//     console.log("PUT body:", req.body);          // debug

//     const { status, assignedTo } = req.body || {};  // safe destructuring

//     const update = {};
//     if (status) update.status = status;
//     if (assignedTo) update.assignedTo = assignedTo;

//     const lead = await Lead.findByIdAndUpdate(req.params.id, update, {
//       new: true,
//     });

//     if (!lead) {
//       return res.status(404).json({ message: "Lead not found" });
//     }

//     res.json(lead);
//   } catch (err) {
//     console.error("Update lead error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// export default router;
import express from "express";
import Lead from "../Lead.js";

const router = express.Router();

// Simple notification hook (can be replaced with email/SMS later)
function notifyNewLead(lead) {
  try {
    console.log(
      `New lead from ${lead.source}: ${lead.name} (${lead.phone}) | status=${lead.status} | assignedTo=${lead.assignedTo || "unassigned"}`
    );
  } catch (e) {
    console.error("notifyNewLead error:", e.message);
  }
}

// create lead from WEBSITE
router.post("/website", async (req, res) => {
  try {
    console.log("Website lead body:", req.body);
    const { name, phone, email, service } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const lead = await Lead.create({
      name,
      phone,
      email,
      service,
      source: "website",
    });

    notifyNewLead(lead);

    res.status(201).json(lead);
  } catch (err) {
    console.error("Create website lead error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// list leads with optional filters
router.get("/", async (req, res) => {
  try {
    const { source, status } = req.query;
    const filter = {};

    if (source && source !== "all") {
      filter.source = source; // website | meta | google
    }
    if (status && status !== "all") {
      filter.status = status; // new | in-progress | converted | closed
    }

    const leads = await Lead.find(filter).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    console.error("Get leads error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// create lead from META (Facebook / Instagram)
router.post("/meta", async (req, res) => {
  try {
    console.log("Meta lead body:", req.body);
    const { name, phone, email, service, campaign } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const lead = await Lead.create({
      name,
      phone,
      email,
      service,
      campaign,
      source: "meta",
    });

    notifyNewLead(lead);

    res.status(201).json(lead);
  } catch (err) {
    console.error("Create meta lead error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// create lead from GOOGLE Ads
router.post("/google", async (req, res) => {
  try {
    console.log("Google lead body:", req.body);
    const { name, phone, email, service, campaign, keyword } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const lead = await Lead.create({
      name,
      phone,
      email,
      service,
      campaign,
      keyword,
      source: "google",
    });

    notifyNewLead(lead);

    res.status(201).json(lead);
  } catch (err) {
    console.error("Create google lead error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// update status / assignment
router.put("/:id", async (req, res) => {
  try {
    console.log("PUT body:", req.body); // debug
    const { status, assignedTo } = req.body || {}; // safe destructuring

    const update = {};
    if (status) update.status = status;
    if (assignedTo) update.assignedTo = assignedTo;

    const lead = await Lead.findByIdAndUpdate(req.params.id, update, {
      new: true,
    });

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(lead);
  } catch (err) {
    console.error("Update lead error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// analytics summary (for dashboard cards)
router.get("/summary", async (req, res) => {
  try {
    const total = await Lead.countDocuments();

    const bySourceAgg = await Lead.aggregate([
      { $group: { _id: "$source", count: { $sum: 1 } } },
    ]);

    const byStatusAgg = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const bySource = {};
    bySourceAgg.forEach((i) => {
      bySource[i._id] = i.count;
    });

    const byStatus = {};
    byStatusAgg.forEach((i) => {
      byStatus[i._id] = i.count;
    });

    res.json({ total, bySource, byStatus });
  } catch (err) {
    console.error("Summary error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// export leads as CSV (for Excel)
router.get("/export", async (req, res) => {
  try {
    const { source, status } = req.query;
    const filter = {};

    if (source && source !== "all") {
      filter.source = source;
    }
    if (status && status !== "all") {
      filter.status = status;
    }

    const leads = await Lead.find(filter).sort({ createdAt: -1 });

    const header = [
      "Name",
      "Phone",
      "Email",
      "Service",
      "Source",
      "Campaign",
      "Keyword",
      "Status",
      "AssignedTo",
      "CreatedAt",
    ];

    const rows = leads.map((l) => [
      l.name,
      l.phone,
      l.email || "",
      l.service || "",
      l.source || "",
      l.campaign || "",
      l.keyword || "",
      l.status || "",
      l.assignedTo || "",
      l.createdAt ? l.createdAt.toISOString() : "",
    ]);

    const csvLines = [header, ...rows].map((r) => r.join(","));
    const csv = csvLines.join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=leads.csv"
    );
    res.status(200).end(csv);
  } catch (err) {
    console.error("Export leads error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
