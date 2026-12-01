import { col, fn, Op } from "sequelize";
import { Enquiry, SiteVisit, ensureDatabase } from "@/models";
import { requireAdmin } from "@/lib/require-admin";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    await ensureDatabase();

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysAgo = new Date(startOfToday);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const [
      totalPageViews,
      uniqueVisitors,
      todayPageViews,
      todayVisitors,
      totalEnquiries,
      topPagesRaw,
      recentVisits,
    ] = await Promise.all([
      SiteVisit.count(),
      SiteVisit.count({ distinct: true, col: "visitorId" }),
      SiteVisit.count({ where: { createdAt: { [Op.gte]: startOfToday } } }),
      SiteVisit.count({ distinct: true, col: "visitorId", where: { createdAt: { [Op.gte]: startOfToday } } }),
      Enquiry.count(),
      SiteVisit.findAll({
        attributes: [
          "path",
          [fn("COUNT", col("id")), "views"],
          [fn("COUNT", fn("DISTINCT", col("visitor_id"))), "visitors"],
        ],
        group: ["path"],
        order: [[fn("COUNT", col("id")), "DESC"]],
        limit: 6,
        raw: true,
      }),
      SiteVisit.findAll({
        attributes: ["visitorId", "createdAt"],
        where: { createdAt: { [Op.gte]: sevenDaysAgo } },
        raw: true,
      }),
    ]);

    const dailyMap = new Map();
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(sevenDaysAgo);
      d.setDate(sevenDaysAgo.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      dailyMap.set(key, { date: key, label: d.toLocaleDateString("en-US", { weekday: "short" }), views: 0, visitors: new Set() });
    }

    for (const row of recentVisits) {
      const key = new Date(row.createdAt).toISOString().slice(0, 10);
      const bucket = dailyMap.get(key);
      if (bucket) {
        bucket.views += 1;
        bucket.visitors.add(row.visitorId);
      }
    }

    const daily = Array.from(dailyMap.values()).map((item) => ({
      date: item.date,
      label: item.label,
      views: item.views,
      visitors: item.visitors.size,
    }));

    const topPages = topPagesRaw.map((row) => ({
      path: row.path,
      views: Number(row.views || 0),
      visitors: Number(row.visitors || 0),
    }));

    const conversionRate = uniqueVisitors > 0
      ? Number(((totalEnquiries / uniqueVisitors) * 100).toFixed(1))
      : 0;

    return Response.json({
      totalPageViews,
      uniqueVisitors,
      todayPageViews,
      todayVisitors,
      totalEnquiries,
      conversionRate,
      topPages,
      daily,
    });
  } catch (error) {
    console.error("Failed to fetch admin analytics:", error);
    return Response.json({ error: "Failed to load visitor analytics." }, { status: 500 });
  }
}
