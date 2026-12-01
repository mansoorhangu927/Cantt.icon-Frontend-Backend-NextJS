import { col, fn, Op } from "sequelize";
import { Enquiry, SiteVisit, ensureDatabase } from "@/models";
import { requireAdmin } from "@/lib/require-admin";

function toLocalDateKey(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function GET(request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const range = searchParams.get("range") || "weekly";

  try {
    await ensureDatabase();

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let rangeStart = null;
    let bucketCount = 7;

    if (range === "today") {
      rangeStart = startOfToday;
    } else if (range === "monthly") {
      rangeStart = new Date(startOfToday);
      rangeStart.setDate(rangeStart.getDate() - 29);
      bucketCount = 30;
    } else if (range === "all") {
      rangeStart = null;
    } else {
      rangeStart = new Date(startOfToday);
      rangeStart.setDate(rangeStart.getDate() - 6);
      bucketCount = 7;
    }

    const visitWhere = rangeStart ? { createdAt: { [Op.gte]: rangeStart } } : undefined;
    const enquiryWhere = rangeStart ? { createdAt: { [Op.gte]: rangeStart } } : undefined;

    const [
      totalPageViews,
      uniqueVisitors,
      todayPageViews,
      todayVisitors,
      rangeEnquiries,
      topPagesRaw,
      visitsInRange,
    ] = await Promise.all([
      SiteVisit.count({ where: visitWhere }),
      SiteVisit.count({ distinct: true, col: "visitorId", where: visitWhere }),
      SiteVisit.count({ where: { createdAt: { [Op.gte]: startOfToday } } }),
      SiteVisit.count({ distinct: true, col: "visitorId", where: { createdAt: { [Op.gte]: startOfToday } } }),
      Enquiry.count({ where: enquiryWhere }),
      SiteVisit.findAll({
        attributes: [
          "path",
          [fn("COUNT", col("id")), "views"],
          [fn("COUNT", fn("DISTINCT", col("visitor_id"))), "visitors"],
        ],
        where: visitWhere,
        group: ["path"],
        order: [[fn("COUNT", col("id")), "DESC"]],
        limit: 5,
        raw: true,
      }),
      SiteVisit.findAll({
        attributes: ["visitorId", "createdAt"],
        where: visitWhere,
        order: [["createdAt", "ASC"]],
        raw: true,
      }),
    ]);

    let series = [];

    if (range === "today") {
      const hourBuckets = Array.from({ length: 8 }, (_, idx) => {
        const startHour = idx * 3;
        const label = `${String(startHour).padStart(2, "0")}:00`;
        return { key: idx, label, views: 0, visitors: new Set() };
      });
      for (const row of visitsInRange) {
        const hour = new Date(row.createdAt).getHours();
        const idx = Math.min(Math.floor(hour / 3), 7);
        hourBuckets[idx].views += 1;
        hourBuckets[idx].visitors.add(row.visitorId);
      }
      series = hourBuckets.map((b) => ({
        date: b.label,
        label: b.label,
        views: b.views,
        visitors: b.visitors.size,
      }));
    } else if (range === "all") {
      const monthMap = new Map();
      for (let i = 5; i >= 0; i -= 1) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        monthMap.set(key, {
          date: key,
          label: d.toLocaleDateString("en-US", { month: "short" }),
          views: 0,
          visitors: new Set(),
        });
      }
      for (const row of visitsInRange) {
        const d = new Date(row.createdAt);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const bucket = monthMap.get(key);
        if (bucket) {
          bucket.views += 1;
          bucket.visitors.add(row.visitorId);
        }
      }
      series = Array.from(monthMap.values()).map((item) => ({
        date: item.date,
        label: item.label,
        views: item.views,
        visitors: item.visitors.size,
      }));
    } else {
      const dailyMap = new Map();
      for (let i = 0; i < bucketCount; i += 1) {
        const d = new Date(rangeStart);
        d.setDate(rangeStart.getDate() + i);
        const key = toLocalDateKey(d);
        const label = bucketCount === 7
          ? d.toLocaleDateString("en-US", { weekday: "short" })
          : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        dailyMap.set(key, { date: key, label, views: 0, visitors: new Set() });
      }
      for (const row of visitsInRange) {
        const key = toLocalDateKey(row.createdAt);
        const bucket = dailyMap.get(key);
        if (bucket) {
          bucket.views += 1;
          bucket.visitors.add(row.visitorId);
        }
      }
      series = Array.from(dailyMap.values()).map((item) => ({
        date: item.date,
        label: item.label,
        views: item.views,
        visitors: item.visitors.size,
      }));
    }

    const topPages = topPagesRaw.map((row) => ({
      path: row.path,
      views: Number(row.views || 0),
      visitors: Number(row.visitors || 0),
    }));

    const conversionRate = uniqueVisitors > 0
      ? Number(((rangeEnquiries / uniqueVisitors) * 100).toFixed(1))
      : 0;

    return Response.json({
      range,
      totalPageViews,
      uniqueVisitors,
      todayPageViews,
      todayVisitors,
      totalEnquiries: rangeEnquiries,
      conversionRate,
      topPages,
      series,
    });
  } catch (error) {
    console.error("Failed to fetch admin analytics:", error);
    return Response.json({ error: "Failed to load visitor analytics." }, { status: 500 });
  }
}
