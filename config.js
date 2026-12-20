// =====================================================================
//  ตั้งค่าการเชื่อมต่อ Supabase — ใช้ร่วมกันทั้ง 3 หน้า (index.html, inventory.html, tcs.html)
//  ใส่ค่าที่นี่จุดเดียว: Supabase > Project Settings > API Keys
//  ใส่ได้เฉพาะ anon public key เท่านั้น ห้ามใส่ service_role key เด็ดขาด
// =====================================================================
window.APP_CONFIG = {
  SUPABASE_URL: 'https://rgongmqankagsqhccsgk.supabase.co',        // เช่น 'https://abcd1234.supabase.co'
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJnb25nbXFhbmthZ3NxaGNjc2drIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4NzE1NjEsImV4cCI6MjExMjQ0NzU2MX0.OuZ7Id23qBdFFy552F2xe359rYv9sHvr2PGNQaTJXqU',   // anon public key (ขึ้นต้นด้วย eyJ... หรือ sb_publishable_...)
  IDLE_TIMEOUT_MIN: 30,    // ไม่มีการใช้งานเกินกี่นาที ให้ออกจากระบบอัตโนมัติ
  MAX_SESSION_HOURS: 12    // ใช้งานได้นานสุดกี่ชั่วโมงต่อการ Login 1 ครั้ง
};
