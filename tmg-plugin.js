window.aw_tmg_q = window.aw_tmg_q || [];

if (typeof window.aw_tmg_order === "object" && aw_tmg_order.orderId) {
  aw_tmg_q.push({ event: "purchase", order: aw_tmg_order });
} else {
  aw_tmg_q.push({ event: "other" });
}
