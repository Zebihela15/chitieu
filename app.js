/* Sổ chi tiêu v7.0. Mã nguồn gốc nằm trong src/ (mỗi phần một file), file này được build.py ghép lại. */
{
/* ===== 00-core.js ===== */
/* ---------- tiện ích ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

/* ---------- phiên bản ---------- */
const APPV={v:'7.0',name:'Rong Chơi',date:'26/12/2026'};
const CHANGES=[
 ['7.0','Rong Chơi','26/12/2026',['Nói để ghi: bấm micro cạnh ô nhập nhanh, hoặc giữ nút + rồi thả tay, và nói “ăn phở 45 nghìn, đổ xăng 80 nghìn”. App tách thành từng khoản, cậu xem lại rồi bấm Lưu','QR nhận tiền: ai nợ cậu thì bấm QR cạnh tên họ, mã có sẵn số tiền và nội dung, theo chuẩn VietQR các ngân hàng dùng chung. Gửi được dưới dạng ảnh','Sổ mừng: đám cưới, sinh nhật, tân gia, lì xì. Gõ tên là thấy ngày trước người ta mừng cậu bao nhiêu để mừng lại. Gần Tết có bảng tính tiền lì xì, nói luôn cần đổi mấy tờ mỗi loại','Chuyến đi: có ngân sách riêng, khoản ghi trong mấy ngày đó tự gom vào. Đi với bạn thì app tính ai chuyển cho ai với ít lần chuyển nhất, gửi được bảng chốt tiền cho cả nhóm','Ảnh đại diện chọn từ máy, kéo và phóng to để căn. Máy khác dùng chung sổ cũng thấy ảnh','Có bản nhạc nền riêng “Chiều mây”, không lời, nhẹ nhàng, nghe được cả khi không có mạng. Thanh âm lượng nhạc nền giờ chỉnh được trên iPhone','Trang Tiện ích gọn thành sáu ô, nhìn là biết ai còn nợ, chuyến nào sắp đi, còn mấy ngày tới Tết','Hiểu số tiền đọc bằng chữ: hai lăm nghìn, trăm hai, triệu tư, một triệu không trăm năm mươi nghìn']],
 ['6.1','Bốn Mùa','25/12/2026',['Thẻ tổng chi thành một khung cảnh vẽ tay có Bông đứng trong đó. Mỗi mùa, mỗi dịp lễ một cảnh, tự đổi ngày, chiều, tối theo giờ thật. Thích giữ một buổi thì chọn trong Cài đặt › Giao diện › Cảnh ở thẻ tổng chi','Mép khung mỗi mùa một kiểu: tuyết, băng, cành mai đào, kem dâu, dây hoa hồng, cỏ hoa, sóng biển, mây, lá đỏ, slime','Bông đứng trong cảnh nói luôn tháng này đã tiêu bằng bao nhiêu tô phở, ly trà sữa…','Nhẹ máy hơn: vật bay ngang (bóng bay, đèn trời, bướm, pháo hoa, sao băng) và cảnh cuối trang không còn làm máy yếu bị khựng. Lá mùa thu, cánh hoa 8/3 bay theo gió giờ hiện đúng','Lịch chi tiêu dễ đọc hơn, tiêu đề trong Thống kê thẳng hàng','Sửa lỗi: số tiền hàng tỷ tràn ra ngoài khung, lớp tuyết bị phẳng ở vài cỡ màn hình, khung chữ mở đầu hẹp hơn chữ trên iPhone']],
 ['6.0.1','Bông Khôn','25/12/2026',['Tuyết phủ đủ bề ngang khung trên máy tính và máy tính bảng']],
 ['6.0','Bông Khôn','25/12/2026',['Không còn mất khoản vừa nhập: nhập liên tiếp bao nhiêu cũng giữ đủ, rớt mạng thì tự gửi lại, và mỗi ngày app tự cất một bản dự phòng ngay trên máy (Cài đặt › Sao lưu & phục hồi)','App nhẹ hẳn: mở nhanh hơn, cuộn mượt hơn, đứng yên gần như không tốn pin. Máy yếu thì app tự giảm hiệu ứng, chỉnh trong Cài đặt › Giao diện','Gõ không dấu app tự thêm dấu: “banh mi 15” thành “Bánh mì” 15k. Cách hiểu khác nằm ngay bên dưới, sai thì chạm để đổi','Hiểu tiền kiểu mình hay nói: 2 xị rưỡi, 3 củ 5, 1 củ 2, 2 tỏi, 5 lít, 1tr2, trăm rưỡi…','Phân biệt thu và chi đúng hơn, và học theo cậu: từng ghi “Be 500k” là thu nhập thì lần sau gõ “be 500k” app tự chọn thu nhập','Gõ nhiều khoản một lúc: “bánh mì 15, trà sữa 45k, đổ xăng 80 hôm qua” tách thành 3 khoản, có nút Lưu và nhập tiếp, có Hoàn tác','Thống kê: dưới biểu đồ có từng ngày, chạm để xem các khoản trong ngày, lùi tới từng tuần, từng tháng','Chuỗi lửa tính theo ngày vào app, không cần ghi gì. Vắng vài hôm không mất chuỗi','Dynamic Island bật tắt được (mặc định tắt cho đỡ vướng), nhạc có nút nhỏ cạnh ảnh đại diện','Giáng sinh: tuyết bám đúng vào mép từng khung, cuộn không bị trôi nữa, thêm quà, người tuyết, cây thông, kẹo gậy']],
 ['5.0.1','Sao Chổi','13/12/2026',['Sửa lỗi “IndexSizeError … ellipse” hiện lên khi mở app trên một số máy Android','Hiệu ứng mở đầu hay hạt bay mà gặp lỗi thì tự tắt êm, không hiện bảng lỗi nữa']],
 ['5.0','Sao Chổi','13/12/2026',['Mở app bằng hiệu ứng sao chổi: 7 viên mochi bay vào ghép thành câu “Hôm nay cậu đã chi tiêu gì?”, chạm để bỏ qua. Chỉnh trong Cài đặt › Giao diện: mỗi lần mở, mỗi ngày 1 lần hoặc tắt','Giao diện mới: nền cực quang, khung kính viền sáng, số tiền đếm chạy, thanh điều hướng có vạch trượt, chạm có gợn sóng','Cả 10 mùa làm lại: dải trang trí riêng (lá thông, lồng đèn, cờ, hoa…), hạt rơi đọng lại trên mép khung, thẻ tổng chi có góc và viền hoa văn theo mùa, nút + đổi dáng, đếm ngược ngày lễ','Thỉnh thoảng có “khách” bay ngang: xe tuần lộc, pháo hoa Tết, đèn trời Trung thu, bóng bay tim, bướm, máy bay kéo băng rôn, phù thuỷ… Chạm màn hình là tung tuyết/hoa/tim','Cài đặt gọn lại còn 3 nhóm: Tiền của cậu, Trải nghiệm, Dữ liệu & bảo mật. Giao diện và Bông gom vào từng ô riêng','Mã PIN giờ không bắt buộc: bật/tắt bằng công tắc “Khoá bằng mã PIN”, lúc tạo có nút “Không dùng mã PIN”','Bỏ icon trước “Dự báo cuối tháng”. Máy bật giảm chuyển động thì hiệu ứng tự tắt']],
 ['4.1','Giai Điệu','12/12/2026',['Thêm Trung tâm nhạc (tab Tiện ích hoặc chạm Dynamic Island): thêm file nhạc trên máy hoặc tìm bài trên YouTube, kết quả hiện ngay khi đang gõ','Nghe nhanh: nhạc theo mùa, bài nghe gần đây, bài yêu thích, chạm một lần là phát','Album cho từng mùa do cậu tự chọn bài, đến mùa là có nút Phát nhạc mùa','Phát/tạm dừng, chuyển bài, ngẫu nhiên, lặp, yêu thích, hàng đợi, âm lượng, điều khiển từ màn hình khoá với file nhạc','Dynamic Island ở đầu màn hình: bài đang phát, tình trạng đồng bộ, thông báo của app. Chạm để mở rộng, vuốt ngang để đổi','Cài đặt › Âm thanh & nhạc nền: 4 kiểu hiệu ứng âm thanh, nhạc nền tự phát khi mở app, tự tạm dừng khi ẩn app, nghe được khi không có mạng','Bông trả lời thông minh cho mọi người qua trạm Bông, khoá Gemini không nằm trong app','Gỡ khung trang trí theo mùa của bản 4.0']],
 ['3.5','Hai Ví','06/12/2026',['Nạp, rút, chuyển ví và chỉnh số dư giờ là từng dòng riêng trong Lịch sử ví, xoá được để hoàn tác. Biểu đồ tài sản các tháng trước không còn bị nhảy số, hai máy cùng chuyển tiền không ghi đè nhau','Sao lưu & phục hồi toàn bộ dữ liệu bằng một file (Cài đặt › Sao lưu & phục hồi)','Đăng nhập Google: mở app là hiện ngay dữ liệu trên máy, chạm Đồng bộ khi cần. Có thay đổi chưa gửi thì app tự gửi lên','Gõ nhanh hiểu đúng “trà sữa 45k 10/11” và “45k 2 ly”; bỏ qua ngày không có thật như 29/02','Ô nhập tiền hiểu “1.500k” là 1,5 triệu','Bỏ vào hũ bằng nút nhanh giờ trừ tiền ở ví, tổng tài sản không còn tăng ảo','Chia bill: đánh dấu đã trả theo từng người nhận, không còn đánh dấu nhầm phần nợ người khác','Đang khoá PIN vẫn đồng bộ ngầm; đồng bộ Google đọc bảng tính ít hơn một lần','Sửa lỗi mở trang Chính sách rồi mất mạng thì lần sau app hiện nhầm trang đó','Đọc được ngày trong thông báo ngân hàng không ghi năm','Bổ sung tiếng Anh cho nhiều màn, có hướng dẫn tiếng Anh riêng','Cho phép phóng to màn hình, icon Android không bị cắt góc']],
 ['3.3','Khoá Bạc','06/12/2026',['Thêm nút Xoá dữ liệu trên Google (Cài đặt › Tài khoản Google): xoá vĩnh viễn bảng tính trong Drive và gỡ quyền của app, có thể xoá luôn dữ liệu trên máy','Đăng xuất giờ gỡ luôn quyền Google của app','Mã đăng nhập Google chỉ giữ trong phiên, đóng app là mất','Chặn mã chạy từ nguồn lạ trên trang app','Thêm trang hướng dẫn xoá dữ liệu và mục Xoá dữ liệu trong Trợ giúp']],
 ['3.2','Kẹo Ngọt','06/12/2026',['Thêm âm thanh “Kẹo ngọt”: ting khi lưu, cha-ching khi có tiền vào, tiếng xoá, lỗi, đồng bộ xong, ăn mừng; Bông có giọng píp píp riêng. Chỉnh trong Cài đặt › Âm thanh','Icon trong Cài đặt đổi sang kiểu nét đen trắng, đồng bộ với thanh menu','Wrapped tháng trước xem xong sẽ ẩn khỏi trang chủ (vẫn xem lại được trong Thống kê)']],
 ['3.1','Tuyết Rơi','06/12/2026',['Màn đồng bộ mới: Bông mang thư lên mây khi đang đồng bộ, che ô khi lỗi, ngủ gật khi mất mạng; chấm trạng thái thành Bông nhỏ nhảy nhảy','Giao diện theo mùa nhiều chi tiết hơn: phong cảnh riêng cuối mỗi trang (Giáng sinh có cây thông, người tuyết, hộp quà, nhà gỗ, gậy kẹo, xe trượt), thẻ tổng chi treo tất và chuông, máy tính có thêm đồ trang trí hai góc','Đủ 10 mùa: Tết, Trung thu, Halloween, Valentine, 8/3 & 20/10, xuân, hạ, thu, đông, Giáng sinh','Gọn chữ ở màn đồng bộ và tài khoản Google']],
 ['3.0','Pháo Hoa','03/12/2026',['Đăng nhập bằng Google: app tự tạo bảng tính “Sổ chi tiêu” trong Drive của cậu, không cần cài Apps Script', 'Màn Tình trạng đồng bộ: lần đồng bộ gần nhất, các thay đổi đang chờ, cách xử lý lỗi, báo khi máy khác vừa sửa cùng khoản', 'Wrapped làm lại: hiệu ứng mới, biểu đồ tự vẽ, bục 3 khoản lớn nhất, lịch tháng; xem lại Wrapped của bất kỳ tháng nào', 'Chuỗi lửa đổi màu theo mốc 30, 100, 200, 300, 365, 500 ngày', 'Lịch sử tìm xuyên tháng: 3 tháng, năm nay, tất cả hoặc tự chọn khoảng ngày', 'Giao dịch tự ghi từ ngân hàng được thêm dấu tiếng Việt (Tra sua → Trà sữa)', 'Thêm Hướng dẫn sử dụng trong Trợ giúp', 'Bỏ chế độ xem thử và thẻ Bông soi', 'Sửa lỗi tiếng Anh khi mở lại app, màu số thu nhập ở chế độ sáng, khoá PIN vẫn đồng bộ ngầm, tên hũ hiện sai trong thẻ Bông soạn sẵn']],
 ['2.1.1','Ting Ting','02/12/2026',['Sửa: đọc đúng thông báo kiểu “số dư vừa tăng/giảm” (Cake và các ngân hàng tương tự), nội dung không còn dính câu “Số dư hiện tại…”']],
 ['2.1','Ting Ting','02/12/2026',['Tự ghi giao dịch từ thông báo ngân hàng (Android: MacroDroid/Tasker · iPhone iOS 27+: Phím tắt · hoặc tin nhắn SMS)','Ô gõ nhanh hiện ngay app hiểu câu thế nào trước khi lưu','Dự báo cuối tháng không còn “hoảng” mấy ngày đầu tháng: tính thêm mức chi các tháng trước, khoản lớn một lần chỉ tính một lần','Màn thêm giao dịch gọn hơn: số tiền luôn ghim trên cùng, kèm danh mục và ví đang chọn']],
 ['2.0','Kẹo Dẻo','26/11/2026',['Bộ icon danh mục dễ thương có hiệu ứng','Bảng màu có sẵn, tự chọn từng màu, phối từ 1 màu','Chia bill nhiều người trả (theo số tiền hoặc %)']],
 ['1.x','Những bản đầu','11/2026',['Ghi chép, thống kê, ngân sách, ví, khoản định kỳ, xuất CSV','Trợ lý Bông, sổ nợ, chia bill, hũ tiết kiệm, thử thách, Wrapped','Mã PIN, chế độ tối, giao diện theo mùa, đồng bộ Google Sheets']]];
const verGE=(a,b)=>{const x=String(a||'0').split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0)}return true};
function whatsNew(){openSheet({title:'Phiên bản & có gì mới',html:()=>`<div class="card" style="text-align:center;margin:4px 0 14px"><div style="font-size:28px;font-weight:900">v${APPV.v}</div><b>“${APPV.name}”</b><p class="note" style="margin:6px 0 0">Phát hành ${APPV.date}</p></div>
  ${CHANGES.map(([v,n,d,l])=>`<div class="chg"><div class="ct"><span>v${v} · ${n}</span><small>${d}</small></div><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}`})}
setTimeout(()=>{try{const seen=LS.get('ct_seenver','');if(seen!==APPV.v){LS.set('ct_seenver',APPV.v);if(seen||LS.get('ct_state',null))toast(`🎉 Đã cập nhật v${APPV.v} “${APPV.name}” · xem có gì mới trong Cài đặt`)}}catch(e){}},2200);

/* ===== 01-bank-parse.js ===== */
/* ---- Đọc thông báo ngân hàng (dùng chung cho Code.gs và app) ---- */
function bankNorm(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase()}
function parseBank(text){
  const raw=String(text||'').replace(/[\r\n\t]+/g,' | ').replace(/\s+/g,' ').trim();if(!raw)return null;
  const low=bankNorm(raw);
  if(/\b(otp|ma xac (thuc|nhan)|mat khau|dang nhap)\b/.test(low)&&!/\b(so du|sd|gd|giao dich)\b/.test(low))return null;
  const NUM='(\\d{1,3}(?:[.,]\\d{3})+|\\d{4,})(?:[.,]\\d{1,2}(?!\\d))?';
  // Bỏ phần số dư để không nhầm thành số tiền giao dịch
  let cut=raw.replace(new RegExp('(s[ốo]\\s*d[ưu](\\s*(kh[aả]\\s*d[ụu]ng|cu[ốo]i|tk|t[àa]i kho[ảa]n))?|\\bSD\\b|\\bSDC\\b|balance|avail(able)?\\s*bal)\\s*[:=]?\\s*(l[àa])?\\s*[+-]?\\s*'+NUM+'\\s*(VND|VNĐ|đ|d)?','gi'),' ');
  cut=cut.replace(new RegExp('s[ốo]\\s*d[ưu][^\\d|]{0,70}?(\\bl[àa]|:)\\s*[+-]?\\s*'+NUM+'\\s*(VND|VNĐ|đ|d)?','gi'),' ');
  const toNum=s=>{s=s.replace(/[.,]\d{1,2}$/,m=>/[.,]\d{3}$/.test(s)?m:'');return Number(s.replace(/[.,]/g,''))};
  let amt=0,sign='',m;
  m=cut.match(new RegExp('(^|[\\s:|(])([+-])\\s?'+NUM+'\\s*(VND|VNĐ|đ|d\\b)?','i'));
  if(m){sign=m[2];amt=toNum(m[3])}
  if(!amt){m=cut.match(new RegExp('(s[ốo]\\s*ti[ềe]n(\\s*(gd|giao d[ịi]ch))?|\\bGD\\b|\\bPS\\b|ph[áa]t sinh|amount|tr[ừu]|c[ộo]ng)\\s*[:=]?\\s*([+-])?\\s*'+NUM,'i'));if(m){sign=m[4]||'';amt=toNum(m[5])}}
  if(!amt){m=cut.match(new RegExp(NUM+'\\s*(VND|VNĐ|đ)(?![a-z])','i'));if(m)amt=toNum(m[1])}
  if(!amt||amt<1000||amt>5e10)return null;
  const lc=bankNorm(cut).replace(/(tai khoan|tk) thanh toan/g,'tk');
  let type=sign==='+'?'income':sign==='-'?'expense':'';
  if(!type&&/(vua tang|duoc tang|bien dong tang|\btang\b)/.test(lc))type='income';
  if(!type&&/(vua giam|bi giam|bien dong giam|\bgiam\b)/.test(lc))type='expense';
  if(!type)type=/(thanh toan|chuyen tien|chuyen khoan di|chuyen di|\btru\b|bi tru|ghi no|\brut\b|debit|payment|paid|\bmua\b)/.test(lc)?'expense':/(nhan duoc|\bnhan\b|ghi co|tien vao|duoc cong|cong tien|credit|received|chuyen den|hoan tien|refund)/.test(lc)?'income':'expense';
  let note='';const nm=raw.match(/(?:\bND\b|N[ộo]i\s*dung(?:\s*(?:GD|giao d[ịi]ch|CK))?|\bND\s*GD\b|Content|Description|M[ôo] t[ảa]|Remark|Di[ễe]n gi[ảa]i|\bRef\b|\bGD\s*:(?=\s*[A-Za-zÀ-ỹ]))\s*[:：]?\s*(.+)/i);
  if(nm)note=nm[1].split(/\s\|\s|(?:^|[\s.,;])S[ốo]\s*d[ưu](?=[\s:]|$)|\bSD\b|\bSDC\b|Th[ôo]ng b[áa]o bi[ếe]n [đd][ộo]ng/i)[0];
  if(!note){const fm=raw.match(/(?:\bcho\b|\bt[ạa]i\b|\bt[ừu]\b|\bfrom\b|\bto\b)\s+([^.|]{2,60})/i);if(fm)note=fm[1]}
  note=note.replace(/\b[A-Z]{2,}\d*\.\d+(\.\d+)*\.?/g,' ').replace(/\b\d{6,}\b/g,' ').replace(/\b(FT|MBVCB|IBFT|QR)\w*\b/gi,' ').replace(/[.\s-]+$/,'').replace(/^[\s.:-]+/,'').replace(/\s+/g,' ').trim().slice(0,80);
  const BANKS=[['Vietcombank',/\b(vcb|vietcombank)\b/],['MB Bank',/\b(mb|mbbank|mb bank)\b/],['Techcombank',/\b(tcb|techcombank)\b/],['ACB',/\bacb\b/],['BIDV',/\bbidv\b/],['VietinBank',/\b(vietinbank|ctg|vtb)\b/],['TPBank',/\btpbank\b/],['VPBank',/\bvpbank\b/],['Sacombank',/\b(sacombank|stb)\b/],['Agribank',/\bagribank\b/],['VIB',/\bvib\b/],['HDBank',/\bhdbank\b/],['SHB',/\bshb\b/],['OCB',/\bocb\b/],['MSB',/\bmsb\b/],['Timo',/\btimo\b/],['Cake',/\bcake\b/],['MoMo',/\bmomo\b/],['ZaloPay',/\bzalopay\b/],['ShopeePay',/\bshopeepay\b/],['VNPay',/\bvnpay\b/]];
  let bank='';for(const[n,re]of BANKS)if(re.test(low)){bank=n;break}
  let date='';const dm=raw.match(/(?:^|[^\d])(\d{1,2})[\/-](\d{1,2})(?:[\/-](\d{2,4}))?(?![\d\/])/);
  if(dm){const now=new Date();let y=dm[3]?+dm[3]:now.getFullYear();if(y<100)y+=2000;const mo=+dm[2],d=+dm[1],t=new Date(y,mo-1,d);
    if(t.getMonth()===mo-1&&t.getDate()===d){if(!dm[3]&&t-now>2*864e5)y--;date=y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0')}}
  return{type,amount:amt,note,bank,date}}
/* ---------- Thêm dấu tiếng Việt cho nội dung không dấu (từ ngân hàng) ---------- */
const VND_DICT=`trà sữa|trà đá|trà chanh|trà đào|trà|cà phê|cafe|cơm|cơm tấm|cơm gà|phở|phở bò|phở gà|bún|bún bò|bún chả|bún đậu|bún riêu|bánh mì|bánh|bánh cuốn|bánh xèo|xôi|cháo|lẩu|nướng|gà rán|gà|vịt|thịt|rau|trái cây|hoa quả|kem|kẹo|sữa|nước|nước mía|nước ngọt|bia|rượu|ăn|ăn sáng|ăn trưa|ăn tối|ăn vặt|ăn uống|đồ ăn|uống|đi chợ|chợ|siêu thị|tạp hoá|xăng|đổ xăng|gửi xe|vé xe|vé máy bay|vé|taxi|xe ôm|tiền|tiền nhà|tiền điện|tiền nước|tiền mạng|tiền ăn|tiền học|tiền phòng|tiền trọ|tiền lương|tiền thưởng|điện|điện thoại|mạng|nạp tiền|nạp|học|học phí|khoá học|sách|vở|quần áo|áo|quần|giày|dép|túi|mỹ phẩm|thuốc|khám bệnh|bệnh viện|phòng khám|nha khoa|tập gym|xem phim|du lịch|khách sạn|quà|quà tặng|sinh nhật|cưới|đám cưới|mừng cưới|lì xì|lương|thưởng|thưởng tết|thu nhập|hoàn tiền|rút tiền|chuyển tiền|chuyển khoản|nhận tiền|trả|trả tiền|trả nợ|nợ|vay|mượn|cho mượn|góp|góp quỹ|quỹ|hoá đơn|đơn hàng|giao hàng|phí|phí ship|phí dịch vụ|đóng|đóng tiền|thanh toán|mua|mua sắm|bán|tháng|năm nay|cuối năm|đầu năm|ngày|hôm nay|hôm qua|tuần|người|gửi|từ|đến|và|của|cho|một|mẹ|bố|ba|anh|chị|em|bạn|bạn bè|nhà|phòng|thuê|thuê nhà|sửa|sửa xe|rửa xe|cắt tóc|làm đẹp|làm tóc|làm móng|chơi|đi chơi|đi|về nhà|quán|nhà hàng|tiệm|cửa hàng|điện máy|thú cưng|tiết kiệm|đầu tư|bảo hiểm|thẻ|tín dụng|trả góp|lãi|gốc|vay tiêu dùng`;
const VND_BRAND={'phuc long':'Phúc Long','highlands':'Highlands','katinat':'Katinat','starbucks':'Starbucks','cong caphe':'Cộng Cà Phê','the coffee house':'The Coffee House','grab':'Grab','grabfood':'GrabFood','shopeefood':'ShopeeFood','shopee':'Shopee','lazada':'Lazada','tiki':'Tiki','momo':'MoMo','zalopay':'ZaloPay','xanh sm':'Xanh SM','gojek':'Gojek','be':'Be','circle k':'Circle K','gs25':'GS25','winmart':'WinMart','bach hoa xanh':'Bách Hoá Xanh','co.op mart':'Co.op Mart','coopmart':'Co.opmart','aeon':'AEON','lotte':'Lotte','cgv':'CGV','netflix':'Netflix','spotify':'Spotify','youtube':'YouTube','apple':'Apple','google':'Google','evn':'EVN','fpt':'FPT','viettel':'Viettel','vnpt':'VNPT','pharmacity':'Pharmacity','long chau':'Long Châu','fahasa':'Fahasa','kfc':'KFC','lotteria':'Lotteria','jollibee':'Jollibee','mcdonalds':"McDonald's",'gong cha':'Gong Cha','toco':'ToCo','mixue':'Mixue','phe la':'Phê La'};
const VND_UP=new Set(['qr','ck','gd','tk','atm','vnd','id','sms','otp','ib','pos']);
let VND_MAP=null;
function vnFix(text){const src=String(text||'').trim();if(!src||/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(src))return src;
  if(!VND_MAP){VND_MAP={};for(const w of VND_DICT.split('|'))VND_MAP[bankNorm(w)]=w;for(const k in VND_BRAND)VND_MAP[k]=VND_BRAND[k]}
  const toks=src.split(/(\s+|[,.;:!?()/-])/),words=[],seps=[];
  for(let i=0;i<toks.length;i++){if(i%2===0)words.push(toks[i]);else seps.push(toks[i])}
  const allCaps=src===src.toUpperCase()&&/[A-Z]/.test(src),out=[];
  for(let i=0;i<words.length;){if(!words[i]){out.push([i,i,'']);i++;continue}let hit=null;
    for(let n=Math.min(3,words.length-i);n>=1;n--){let ok=true,key=[];for(let k=0;k<n;k++){if(k>0&&!/^\s+$/.test(seps[i+k-1]||'')){ok=false;break}key.push(words[i+k].toLowerCase())}if(!ok)continue;const v=VND_MAP[key.join(' ')];if(v){hit=[i,i+n-1,v];break}}
    if(hit){out.push(hit);i=hit[1]+1}else{const w=words[i],lw=w.toLowerCase();out.push([i,i,VND_UP.has(lw)?w.toUpperCase():allCaps&&w.length>1?w[0]+w.slice(1).toLowerCase():w]);i++}}
  let r='';out.forEach(([a,b,v],k)=>{r+=v;if(b<seps.length)r+=seps[b]||''});
  return r.charAt(0).toUpperCase()+r.slice(1)}

/* ===== 02-icons.js ===== */
/* Bộ icon kawaii cho app Chi tiêu — SVG 64x64, viền nâu, màu pastel */
(function(){
const OL='#5a3b30';
const P={pink:'#ff9ec0',rose:'#ff8a9a',red:'#ff7b86',blue:'#8fb6ff',sky:'#cfe0ff',yel:'#ffd86b',gold:'#ffc94d',grn:'#9ed98a',mint:'#9fe3c9',brn:'#c98b5e',dbrn:'#7a5240',cream:'#fff6ea',wht:'#ffffff',org:'#ffb36b',lav:'#c9b5ff',peach:'#ffd0b0'};
const f=(cx,cy,s=1,o={})=>{
  const e=`<g class="eye"><circle cx="${cx-5*s}" cy="${cy}" r="${1.9*s}"/><circle cx="${cx+5*s}" cy="${cy}" r="${1.9*s}"/></g>`;
  const m=o.o?`<ellipse class="moo" cx="${cx}" cy="${cy+2.6*s}" rx="${1.6*s}" ry="${1.9*s}"/>`:`<path class="mo" d="M${cx-2.4*s} ${cy+1.5*s}q${2.4*s} ${2.6*s} ${4.8*s} 0"/>`;
  const b=o.nob?'':`<ellipse class="bl" cx="${cx-8.6*s}" cy="${cy+3*s}" rx="${2.8*s}" ry="${1.7*s}"/><ellipse class="bl" cx="${cx+8.6*s}" cy="${cy+3*s}" rx="${2.8*s}" ry="${1.7*s}"/>`;
  return b+e+m};
const spk=`<g class="spk"><path d="M49 4l-1.6 5.2M55.5 8.2l-4.2 3.2M58.5 14.8l-5.2.8"/></g>`;
const hl=d=>`<path class="hl" d="${d}"/>`;
const stm=(x,y)=>`<g class="stm"><path d="M${x} ${y}c-2.5-2.5 2.5-4.5 0-7.5"/><path d="M${x+6} ${y-1}c-2.5-2.5 2.5-4.5 0-7.5"/><path d="M${x+12} ${y}c-2.5-2.5 2.5-4.5 0-7.5"/></g>`;
const dd=(x,y,s=11,c=OL)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="900" text-anchor="middle" fill="${c}" stroke="none" font-family="Nunito,ui-rounded,system-ui,sans-serif">đ</text>`;
const coin=(cx,cy,r=7,cls='')=>`<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.gold}"/><circle cx="${cx}" cy="${cy}" r="${r*.62}" fill="none" stroke="#e0a72e" stroke-width="1.4"/>${dd(cx,cy+r*.42,r*1.15,'#b07a1c')}</g>`;
const wheel=(cx,cy,r=7)=>`<g class="whl"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.dbrn}"/><circle cx="${cx}" cy="${cy}" r="${r*.42}" fill="${P.cream}"/><path d="M${cx} ${cy-r*.42}v${r*.84}" stroke="${P.dbrn}" stroke-width="1.4"/></g>`;
const thick=(d,c,w=4.6)=>`<path d="${d}" stroke="${OL}" stroke-width="${w+3.4}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`;

const I={
/* ===== MENU ===== */
home:{n:'Tổng quan',g:'menu',a:'bounce',s:`
<path d="M15 30v22a4 4 0 0 0 4 4h26a4 4 0 0 0 4-4V30L32 16z" fill="${P.cream}"/>
<path d="M8.5 30.5 32 10.5l23.5 20a3.2 3.2 0 0 1-4.2 4.8L32 19 12.7 35.3a3.2 3.2 0 0 1-4.2-4.8z" fill="${P.rose}"/>
${hl('M13 30.5 31 15.3a1.4 1.4 0 0 1 1.8 2.1L15 32.3z')}
<path d="M8 56a5 5 0 0 1 2.5-8.5 6 6 0 0 1 11 .5 4.5 4.5 0 0 1 1.5 8z" fill="${P.grn}"/>
<rect x="26.5" y="35" width="11" height="11" rx="2.5" fill="${P.blue}"/><path d="M32 35.5v10M27 40.5h10" stroke="#fff" stroke-width="1.8"/>`},
stats:{n:'Thống kê',g:'menu',a:'grow',s:`
<g class="bar"><rect x="8" y="38" width="13" height="19" rx="4" fill="${P.yel}"/></g>
<g class="bar" style="--d:.08s"><rect x="25.5" y="29" width="13" height="28" rx="4" fill="${P.blue}"/></g>
<g class="bar" style="--d:.16s"><rect x="43" y="21" width="13" height="36" rx="4" fill="${P.grn}"/></g>
${hl('M11 41h3v12h-3z')}${hl('M28.5 32h3v21h-3z')}${hl('M46 24h3v29h-3z')}
<g class="arw">${thick('M9 27c9-1 18-5 27-13',P.pink)}<path d="M33 7.5l10.5-.5-1.5 10.5z" fill="${P.pink}"/></g>`},
add:{n:'Thêm',g:'menu',a:'pop',s:`
<circle cx="32" cy="32" r="25" fill="${P.pink}"/>
${hl('M14 26a19 19 0 0 1 12-12 2 2 0 0 1 1.5 3.6A15 15 0 0 0 17.6 27.4 2 2 0 0 1 14 26z')}
<path d="M27.5 17h9v10.5H47v9H36.5V47h-9V36.5H17v-9h10.5z" fill="#fff"/>`},
calendar:{n:'Lịch',g:'menu',a:'bounce',s:`
<rect x="8" y="13" width="44" height="41" rx="7" fill="${P.cream}"/>
<path d="M8 25v-5a7 7 0 0 1 7-7h30a7 7 0 0 1 7 7v5z" fill="${P.rose}"/>
<rect x="17" y="7" width="5.5" height="11" rx="2.75" fill="#fff"/><rect x="37.5" y="7" width="5.5" height="11" rx="2.75" fill="#fff"/>
<g fill="#f3d3c4" stroke="none"><rect x="14" y="30" width="6" height="5" rx="1.5"/><rect x="23" y="30" width="6" height="5" rx="1.5"/><rect x="32" y="30" width="6" height="5" rx="1.5"/><rect x="41" y="30" width="6" height="5" rx="1.5"/><rect x="14" y="39" width="6" height="5" rx="1.5"/><rect x="23" y="39" width="6" height="5" rx="1.5"/><rect x="14" y="47" width="6" height="4" rx="1.5"/></g>
<circle cx="47" cy="48" r="10" fill="#fff"/><g class="hand"><path d="M47 42.5V48l3.5 2.5" stroke-width="2.4"/></g>`},
history:{n:'Lịch sử',g:'menu',a:'rewind',s:`
<g class="rw">${thick('M13.5 37A19 19 0 1 0 19 18.5',P.blue,5)}<path d="M10.5 12.5l12 3.5-9.5 8z" fill="${P.blue}"/></g>
<path d="M32 22v11.5l7.5 4.5" stroke-width="3.4"/>`},
tools:{n:'Tiện ích',g:'menu',a:'jiggle',s:`
<rect class="t1" x="8" y="8" width="22" height="22" rx="7" fill="${P.pink}"/>
<rect class="t2" x="34" y="8" width="22" height="22" rx="7" fill="${P.blue}"/>
<rect class="t3" x="8" y="34" width="22" height="22" rx="7" fill="${P.yel}"/>
<rect class="t4" x="34" y="34" width="22" height="22" rx="7" fill="${P.grn}"/>
${hl('M12 13a3 3 0 0 1 3-3h4v3h-4v4h-3z')}${hl('M38 13a3 3 0 0 1 3-3h4v3h-4v4h-3z')}
<path d="M19 13.5l1.8 3.7 4 .6-2.9 2.8.7 4L19 22.7l-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#fff" stroke-width="1.6"/>
<path d="M45 14v10M40 19h10" stroke="#fff" stroke-width="3"/><path d="M14 45h10" stroke="#fff" stroke-width="3"/><circle cx="45" cy="45" r="4.5" fill="#fff" stroke-width="1.8"/>`},
settings:{n:'Cài đặt',g:'menu',a:'spin',s:`
<g class="gear">${[0,45,90,135,180,225,270,315].map(r=>`<rect x="27.5" y="6" width="9" height="12" rx="3" fill="${P.lav}" transform="rotate(${r} 32 32)"/>`).join('')}
<circle cx="32" cy="32" r="18" fill="${P.lav}"/></g>
${hl('M20 27a13 13 0 0 1 7-8 1.6 1.6 0 0 1 1.3 2.9A10 10 0 0 0 23 28a1.6 1.6 0 0 1-3-1z')}
${f(32,32,.95)}`},
chat:{n:'Hỏi Bông',g:'menu',a:'bounce',s:`
<path d="M32 9c13.5 0 24 8.5 24 20s-10.5 20-24 20c-2.6 0-5-.3-7.3-.9L13 54l2.2-10.3C10.6 40 8 34.8 8 29 8 17.5 18.5 9 32 9z" fill="${P.sky}"/>
${hl('M15 24a15 15 0 0 1 9-8 1.6 1.6 0 0 1 1.2 3A12 12 0 0 0 18 25.5 1.6 1.6 0 0 1 15 24z')}
<g class="dots" fill="${OL}" stroke="none"><circle cx="22" cy="29" r="3"/><circle cx="32" cy="29" r="3"/><circle cx="42" cy="29" r="3"/></g>`},
budget:{n:'Ngân sách',g:'menu',a:'bounce',s:`
<circle cx="32" cy="34" r="22" fill="#fff"/><circle cx="32" cy="34" r="15" fill="${P.rose}"/><circle cx="32" cy="34" r="8" fill="#fff"/><circle cx="32" cy="34" r="3" fill="${P.rose}" stroke="none"/>
<g class="dart"><path d="M33 33L50 14" stroke-width="3"/><path d="M48 9l2 5 5 2-4 4-4-1-1-4z" fill="${P.yel}"/></g>`},
debt:{n:'Sổ nợ',g:'menu',a:'bounce',s:`
<rect x="13" y="8" width="38" height="49" rx="6" fill="${P.lav}"/>
<path d="M19 8v49" stroke-width="2.2"/>
<rect x="24" y="15" width="21" height="11" rx="3" fill="#fff"/><path d="M28 20.5h13" stroke="#d8c9ff" stroke-width="2.2"/>
${f(34.5,39,.95)}
<g fill="#fff"><rect x="9" y="15" width="8" height="4" rx="2"/><rect x="9" y="28" width="8" height="4" rx="2"/><rect x="9" y="41" width="8" height="4" rx="2"/></g>`},
split:{n:'Chia bill',g:'menu',a:'bounce',s:`
<path d="M12 8h32v46l-4-3-4 3-4-3-4 3-4-3-4 3-4-3-4 3z" fill="#fff"/>
<g stroke="#e8d6cc" stroke-width="2.4"><path d="M18 17h20M18 24h20M18 31h14M18 38h10"/></g>
${coin(45,44,11,'kcn')}`},
jar:{n:'Hũ tiết kiệm',g:'menu',a:'bounce',s:`
<path d="M18 22h28v4c4 2 6 6 6 11v12a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V37c0-5 2-9 6-11z" fill="#e3f0ff"/>
<g class="cdrop">${coin(32,6,5)}</g>
<g stroke="none"><ellipse cx="24" cy="49" rx="6" ry="4" fill="${P.gold}"/><ellipse cx="38" cy="50" rx="6" ry="4" fill="${P.gold}"/><ellipse cx="31" cy="44" rx="6" ry="4" fill="#ffd96e"/></g>
<rect x="16" y="15" width="32" height="8" rx="3.5" fill="${P.pink}"/>
${hl('M16 36c0-4 1.5-6.5 4-8 1-.6 2 .6 1.4 1.5-1.4 1.6-2 3.6-2 6.5v6a1.7 1.7 0 0 1-3.4 0z')}
<path d="M28 34.5c0-2.8 4-3.6 4-.6 0-3 4-2.2 4 .6 0 2.2-4 4.5-4 4.5s-4-2.3-4-4.5z" fill="${P.rose}" stroke-width="1.6"/>`},
trophy:{n:'Thử thách',g:'menu',a:'pop',s:`
<path d="M17 15H9v4c0 7 4 11 10 12M47 15h8v4c0 7-4 11-10 12" stroke-width="3.2"/>
<path d="M16 9h32v14c0 10-7 17-16 17S16 33 16 23z" fill="${P.yel}"/>
<rect x="28" y="39" width="8" height="8" fill="${P.gold}"/>
<rect x="18" y="46" width="28" height="10" rx="3.5" fill="${P.brn}"/>
${hl('M20 13h3v10c0 3 1 6 2.5 8l-2 1.5C21 30 20 26.5 20 23z')}
${f(32,24,.95)}`},

/* ===== CHI TIÊU ===== */
noodle:{n:'Ăn uống',g:'exp',a:'bounce',s:`
${stm(20,10)}
<path d="M40 22L56 6" stroke-width="2.8"/><path d="M43 24L59 10" stroke-width="2.8"/>
<path d="M11 31c-2-6 2.5-11 8-9.5 1.5-4.8 9-4.8 10.5 0z" fill="${P.grn}"/>
<path d="M33 31c0-6 4.5-10 10-10s10 4 10 10" fill="${P.yel}"/><path d="M38 31c0-3 2-5.5 5-5.5s5 2.5 5 5.5M43 26v5" stroke-width="1.8"/>
<ellipse cx="25.5" cy="27" rx="7.5" ry="6" fill="#fff"/><circle cx="25.5" cy="27.5" r="3.4" fill="${P.gold}" stroke-width="1.6"/>
<path d="M7 31h50c0 13.5-11 24-25 24S7 44.5 7 31z" fill="#fff"/>
${hl('M12 35h5c.5 5 3 9.5 7 12.5l-2 2.5C16 46 12.5 41 12 35z')}
${f(32,41)}`},
boba:{n:'Cafe/trà sữa',g:'exp',a:'wobble',s:`
<g class="straw"><path d="M33 20L41 3" stroke="${OL}" stroke-width="8.4"/><path d="M33 20L41 3" stroke="${P.blue}" stroke-width="5"/></g>
<path d="M19 23h26l-3.2 30.5a4 4 0 0 1-4 3.5H26.2a4 4 0 0 1-4-3.5z" fill="#ecc9a3"/>
<g class="boba" fill="#6b4535" stroke="none"><circle cx="26" cy="51" r="2.6"/><circle cx="32" cy="52" r="2.6"/><circle cx="38" cy="51" r="2.6"/><circle cx="29" cy="46.5" r="2.6"/><circle cx="35.5" cy="46.5" r="2.6"/></g>
<path d="M20 17c0-5.5 5.5-8.5 12-8.5s12 3 12 8.5z" fill="#fff" fill-opacity=".85"/>
<rect x="15" y="16.5" width="34" height="7.5" rx="3.75" fill="#fff"/>
${hl('M22.5 27h3l2.2 21h-3z')}
${f(32,34,.95)}`},
coffee:{n:'Cà phê',g:'exp',a:'bounce',s:`
${stm(22,16)}
<ellipse cx="30" cy="53" rx="23" ry="5.5" fill="#fff"/>
<path d="M46 32h3a7 7 0 0 1 0 14h-5" stroke-width="3"/>
<path d="M13 27h34v11c0 9-7.5 15-17 15s-17-6-17-15z" fill="#fff"/>
<ellipse cx="30" cy="27.5" rx="16" ry="4" fill="#8a5a44" stroke-width="2.2"/>
${f(30,38)}`},
burger:{n:'Đồ ăn nhanh',g:'exp',a:'squish',s:`
<rect x="11" y="44" width="42" height="11" rx="5.5" fill="${P.org}"/>
<rect x="10" y="36" width="44" height="9" rx="4.5" fill="#8a5a44"/>
<path d="M15 36l9 6 9-6 9 6 8-6" fill="${P.yel}" stroke-width="2"/>
<path d="M8 33c3 3 5-1 8 1.5s5-1.5 8 1 5-1.5 8 1 5-1.5 8 1 5-1.5 8 1 5-1 8-1.5" stroke="${OL}" stroke-width="6"/><path d="M8 33c3 3 5-1 8 1.5s5-1.5 8 1 5-1.5 8 1 5-1.5 8 1 5-1.5 8 1 5-1 8-1.5" stroke="${P.grn}" stroke-width="3"/>
<path d="M10 31c0-12 10-20 22-20s22 8 22 20z" fill="${P.org}"/>
<g fill="#fff6d8" stroke="none"><ellipse cx="22" cy="16.5" rx="1.8" ry="1" transform="rotate(-25 22 16.5)"/><ellipse cx="42" cy="16.5" rx="1.8" ry="1" transform="rotate(25 42 16.5)"/><ellipse cx="32" cy="14.5" rx="1.8" ry="1"/></g>
${f(32,23,.95)}`},
pizza:{n:'Pizza',g:'exp',a:'wobble',s:`
<path d="M11 55L25 14c11 2 23 11 29 25z" fill="#ffe28a"/>
<path d="M23.5 16.5c-.8-3 1.3-6.5 4.6-6 12.5 2.5 24 11.5 29 24 1.2 3-1.8 5.6-4.8 4.4C47 27 37 19.5 23.5 16.5z" fill="#f0a35e"/>
<g fill="${P.red}" stroke-width="1.8"><circle cx="31" cy="24" r="3.2"/><circle cx="21" cy="46" r="3"/><circle cx="43.5" cy="37" r="2.8"/></g>
<path d="M17 47c1 2.5 1 4.5 0 7" stroke="#ffe28a" stroke-width="3"/>
${f(30,34,.8)}`},
cake:{n:'Ăn vặt',g:'exp',a:'squish',s:`
<rect x="9" y="28" width="46" height="27" rx="6" fill="#fff8f2"/>
<rect x="10.5" y="45" width="43" height="8.5" rx="3" fill="${P.yel}" stroke="none"/>
<path d="M10.5 38h43" stroke="${P.pink}" stroke-width="4"/>
<path d="M9 33c0-5 4-7.5 8-7.5h30c4 0 8 2.5 8 7.5-2 3-5 3-6.5 0-1.5 3.5-5 3.5-6.5 0-1.5 3.5-5 3.5-6.5 0-1.5 3.5-5 3.5-6.5 0-1.5 3.5-5 3.5-6.5 0-1.5 3-4.5 3-7.5 0z" fill="#fff"/>
<path d="M38 10c4-1 8 1 8.5 5.5S43 24 38.5 24.5 30 19 31 15s3-4.5 7-5z" fill="${P.red}"/>
<path d="M36 10.5c1-3 3-4 5-3.5-1 2-2.5 3.5-5 3.5z" fill="${P.grn}" stroke-width="1.8"/>
<g fill="#fff" stroke="none"><circle cx="36" cy="16" r=".9"/><circle cx="40" cy="14" r=".9"/><circle cx="41" cy="19" r=".9"/></g>
${f(32,41,.85)}`},
scooter:{n:'Đi lại',g:'exp',a:'ride',s:`
<g class="ride">
<path d="M40 46l7-27" stroke="${OL}" stroke-width="7.4"/><path d="M40 46l7-27" stroke="${P.rose}" stroke-width="4"/>
<path d="M43 18h9" stroke-width="3.4"/><circle cx="48.5" cy="23" r="3.2" fill="${P.yel}"/>
<path d="M8 46c0-10 7-15 15-15h11c3 0 5 2 5 5v10z" fill="${P.rose}"/>
<path d="M15 31c0-3.5 3-5.5 6.5-5.5h10c3.5 0 4.5 3.5 2 5.5z" fill="${P.dbrn}"/>
<path d="M37 47c3-11 7-17 9-25h5c-1 10-3 19-7 25z" fill="${P.rose}"/>
${hl('M12 41c1-4 4-6.5 8-7.5l.8 2.6C17.5 37 15.5 39 15 42z')}
${wheel(17,50)}${wheel(48,50)}</g>`},
car:{n:'Ô tô / Taxi',g:'exp',a:'ride',s:`
<g class="ride">
<path d="M8 45v-6c0-4 3-7 7-8l5-10c1.5-3 4-4.5 7.5-4.5h12c3.5 0 6 1.5 7.5 4.5l5 10c4 1 7 4 7 8v6c0 2.2-1.8 4-4 4H12c-2.2 0-4-1.8-4-4z" fill="${P.blue}"/>
<path d="M21 30l3.5-7.5c.8-1.6 2-2.5 4-2.5H32v10zM35 30V20h3.5c2 0 3.2.9 4 2.5L46 30z" fill="#e3edff" stroke-width="2"/>
<circle cx="14.5" cy="39" r="3" fill="${P.yel}" stroke-width="1.8"/><circle cx="49.5" cy="39" r="3" fill="${P.yel}" stroke-width="1.8"/>
${wheel(19,50,6.5)}${wheel(45,50,6.5)}
${f(32,39,.85)}</g>`},
fuel:{n:'Xăng xe',g:'exp',a:'bounce',s:`
<path d="M40 22h6a4 4 0 0 1 4 4v18a3 3 0 0 0 6 0V22l-5-6" stroke-width="3"/>
<rect x="12" y="9" width="28" height="46" rx="6" fill="${P.rose}"/>
<rect x="17" y="14" width="18" height="11" rx="3" fill="#fff"/><path d="M21 19.5h10" stroke="${P.pink}" stroke-width="2.4"/>
<rect x="9" y="52" width="34" height="6" rx="3" fill="${P.dbrn}"/>
${hl('M15 30h3v18h-3z')}
${f(26,37,.9)}`},
bag:{n:'Mua sắm',g:'exp',a:'swing',s:`
<path d="M23 23v-4a9 9 0 0 1 18 0v4" stroke="${OL}" stroke-width="7"/><path d="M23 23v-4a9 9 0 0 1 18 0v4" stroke="${P.rose}" stroke-width="3.6"/>
<path d="M11 23h42l-3.5 31a4 4 0 0 1-4 3.5H18.5a4 4 0 0 1-4-3.5z" fill="${P.rose}"/>
${hl('M16 27h3l2.5 24h-3z')}
<path d="M24 31h3l2.2 9h9.5l2-6.5H28" stroke="#fff" stroke-width="2.2"/><circle cx="30.5" cy="43.5" r="1.3" fill="#fff" stroke="none"/><circle cx="37.5" cy="43.5" r="1.3" fill="#fff" stroke="none"/>
${f(32,49,.75)}`},
shirt:{n:'Quần áo',g:'exp',a:'swing',s:`
<path d="M23 9l-14 8 5 12 6-3v28h24V26l6 3 5-12-14-8c-1 4.5-5 7-9 7s-8-2.5-9-7z" fill="${P.blue}"/>
<path d="M23 9c1 4.5 5 7 9 7s8-2.5 9-7" fill="${P.sky}" stroke-width="2.2"/>
<circle cx="27" cy="31" r="3" fill="#fff6ea" stroke="none"/><circle cx="37" cy="31" r="3" fill="#fff6ea" stroke="none"/><ellipse cx="32" cy="37" rx="7.5" ry="6.5" fill="#fff6ea" stroke="none"/>
<g fill="${OL}" stroke="none"><circle cx="29" cy="36" r="1.2"/><circle cx="35" cy="36" r="1.2"/><ellipse cx="32" cy="39" rx="1.4" ry="1"/></g>`},
beauty:{n:'Làm đẹp',g:'exp',a:'wobble',s:`
<path d="M24 26V15c0-4 4-7.5 8-9 4 1.5 8 5 8 9v11z" fill="${P.pink}"/>
${hl('M27.5 23v-8c0-2 1.2-4 3-5.5l1.5 1.5c-1.2 1.2-1.8 2.6-1.8 4v8z')}
<rect x="21" y="25" width="22" height="8" rx="2.5" fill="${P.yel}"/>
<rect x="18" y="32" width="28" height="24" rx="6" fill="${P.lav}"/>
${f(32,43,.9)}`},
bills:{n:'Nhà cửa/hoá đơn',g:'exp',a:'bounce',s:`
<path d="M14 30v22a4 4 0 0 0 4 4h25V30L30 17z" fill="${P.cream}"/>
<rect x="38" y="13" width="6" height="11" rx="1.5" fill="${P.brn}"/>
<path d="M7.5 30.5 30 11l22.5 19.5a3.2 3.2 0 0 1-4.2 4.8L30 19.5 11.7 35.3a3.2 3.2 0 0 1-4.2-4.8z" fill="${P.rose}"/>
<path d="M30 30l-6 10h5l-2 9 7-11h-5l3-8z" fill="${P.yel}" stroke-width="2"/>
<g class="drop"><path d="M48 33c4 5.5 8 10 8 14.5a8 8 0 0 1-16 0c0-4.5 4-9 8-14.5z" fill="${P.blue}"/>${hl('M44 46a4 4 0 0 1 2-4l1 1.6a2.4 2.4 0 0 0-1 2.4z')}</g>`},
phone:{n:'Điện thoại/Internet',g:'exp',a:'ring',s:`
<rect x="16" y="6" width="32" height="52" rx="8" fill="${P.mint}"/>
<rect x="20" y="13" width="24" height="36" rx="4" fill="#fff"/>
<g class="wifi" stroke="${P.blue}" stroke-width="2.6"><path d="M25 26a10 10 0 0 1 14 0"/><path d="M28 30a5.5 5.5 0 0 1 8 0"/></g><circle cx="32" cy="34" r="1.8" fill="${P.blue}" stroke="none"/>
<path d="M28 53.5h8" stroke-width="2.4"/>
${f(32,42,.6,{nob:true})}`},
game:{n:'Giải trí',g:'exp',a:'wobble',s:`
<path d="M20 18h24c8 0 12 6 13.5 14l2 11c1 6-5 10-9.5 6l-6-6H20l-6 6c-4.5 4-10.5 0-9.5-6l2-11C8 24 12 18 20 18z" fill="#fff"/>
<path d="M17 26v10M12 31h10" stroke-width="3.6"/>
<g stroke-width="1.6"><circle cx="45" cy="25.5" r="2.6" fill="${P.red}"/><circle cx="50.5" cy="31" r="2.6" fill="${P.blue}"/><circle cx="39.5" cy="31" r="2.6" fill="${P.yel}"/><circle cx="45" cy="36.5" r="2.6" fill="${P.grn}"/></g>
${f(31,30,.6,{nob:true})}`},
movie:{n:'Phim ảnh',g:'exp',a:'pop',s:`
<g class="corn" stroke-width="2.2"><circle cx="20" cy="20" r="6" fill="#fff8d6"/><circle cx="31" cy="15" r="6.5" fill="#fff8d6"/><circle cx="43" cy="19" r="6" fill="#fff8d6"/><circle cx="26" cy="23" r="5" fill="#fff8d6"/><circle cx="38" cy="23" r="5" fill="#fff8d6"/></g>
<path d="M12 25h40l-5 31H17z" fill="#fff"/>
<path d="M20 25l2.5 31M32 25v31M44 25l-2.5 31" stroke="${P.red}" stroke-width="4.4"/>
<path d="M12 25h40l-5 31H17z"/>
${f(32,39,.85)}`},
health:{n:'Sức khoẻ',g:'exp',a:'beat',s:`
<path d="M25 18v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" stroke="${OL}" stroke-width="7.4"/><path d="M25 18v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" stroke="${P.rose}" stroke-width="4"/>
<rect x="7" y="18" width="50" height="37" rx="8" fill="#fff"/>
<path d="M28.5 26h7v6.5H42v7h-6.5V46h-7v-6.5H22v-7h6.5z" fill="${P.red}" stroke-width="2"/>
<ellipse class="bl" cx="15" cy="40" rx="3" ry="1.9"/><ellipse class="bl" cx="49" cy="40" rx="3" ry="1.9"/>`},
book:{n:'Học tập',g:'exp',a:'bounce',s:`
<rect x="9" y="44" width="44" height="11" rx="3" fill="${P.blue}"/><path d="M47 46v7" stroke="#fff" stroke-width="2"/>
<rect x="12" y="34" width="40" height="11" rx="3" fill="${P.grn}"/><path d="M17 36v7" stroke="#fff" stroke-width="2"/>
<rect x="8" y="24" width="42" height="11" rx="3" fill="${P.pink}"/><path d="M44 26v7" stroke="#fff" stroke-width="2"/>
<path d="M30 21c-2-5 0-10 5-11 5 1 7 6 5 11-3 2-7 2-10 0z" fill="${P.red}"/><path d="M35 10c0-3 2-5 4.5-5" stroke-width="2.2"/><path d="M36 8c3-2 6-1 7 1-2 1.5-5 1.5-7-1z" fill="${P.grn}" stroke-width="1.8"/>
${f(29,40,.6,{nob:true})}`},
travel:{n:'Du lịch',g:'exp',a:'fly',s:`
<g class="cloud"><path d="M8 54a4.5 4.5 0 0 1 2-8.5 6 6 0 0 1 11 .5 4 4 0 0 1 .5 8z" fill="#fff" stroke="${P.blue}" stroke-width="2"/><path d="M42 57a4 4 0 0 1 2-7.5 5.5 5.5 0 0 1 10 .5 3.6 3.6 0 0 1 .3 7z" fill="#fff" stroke="${P.blue}" stroke-width="2"/></g>
<g class="plane">
<path d="M27 30L19 15h6l13 12zM28 39l-4 12h5l9-12z" fill="${P.sky}"/>
<path d="M8 31.5c0-3 2-4 5-4h31c6 0 11 2.5 12 5.5-1 3-6 5.5-12 5.5H14c-4 0-6-3-6-7z" fill="#fff"/>
<path d="M8.5 30L6 22h5l5 6z" fill="${P.sky}"/>
<g fill="${P.blue}" stroke="none"><circle cx="24" cy="33" r="1.8"/><circle cx="31" cy="33" r="1.8"/><circle cx="38" cy="33" r="1.8"/></g><path d="M47 30.5c2.5 0 5 .8 6.5 2" stroke="${P.blue}" stroke-width="2.4"/></g>`},
gift:{n:'Quà tặng',g:'exp',a:'shake',s:`
<rect x="11" y="28" width="42" height="28" rx="5" fill="${P.rose}"/>
<rect x="8" y="20" width="48" height="10" rx="4" fill="${P.pink}"/>
<path d="M32 20v36" stroke="${OL}" stroke-width="9"/><path d="M32 20v36" stroke="${P.yel}" stroke-width="5.6"/>
<path d="M32 20c-6-9-15-10-16-5s9 6 16 5zM32 20c6-9 15-10 16-5s-9 6-16 5z" fill="${P.yel}"/>
${f(22,41,.7,{nob:true})}<ellipse class="bl" cx="16" cy="45" rx="2.4" ry="1.5"/>`},
pet:{n:'Thú cưng',g:'exp',a:'wobble',s:`
<path d="M12 28L11 9l14 9zM52 28l1-19-14 9z" fill="${P.org}"/>
<path d="M15 25l-.5-10 7 5zM49 25l.5-10-7 5z" fill="${P.pink}" stroke="none"/>
<ellipse cx="32" cy="35" rx="23" ry="20" fill="${P.org}"/>
<path d="M27 16c1 3 1 6 0 8M32 15v9M37 16c-1 3-1 6 0 8" stroke="#e8904a" stroke-width="2.4"/>
<path d="M8 38h7M8 43l7-1.5M56 38h-7M56 43l-7-1.5" stroke-width="1.8"/>
${f(32,37,1.05)}`},
love:{n:'Hẹn hò',g:'exp',a:'beat',s:`
<path d="M32 55C18 46 8 37 8 25c0-7 5.5-12.5 12-12.5 5 0 9 3 12 7.5 3-4.5 7-7.5 12-7.5 6.5 0 12 5.5 12 12.5 0 12-10 21-24 30z" fill="${P.rose}"/>
${hl('M13 24c0-3.5 2.5-6.5 6-7 1-.1 1.6 1 1 1.8C18 20 17 22 17 24.5a2 2 0 0 1-4-.5z')}
${f(32,32)}`},
other:{n:'Khác',g:'exp',a:'bounce',s:`
<ellipse cx="32" cy="34" rx="24" ry="21" fill="#ece6ff"/>
${hl('M14 28a16 16 0 0 1 9-9 1.6 1.6 0 0 1 1.3 2.9A12.5 12.5 0 0 0 17.3 29a1.6 1.6 0 0 1-3.3-1z')}
<g class="dots" fill="${OL}" stroke="none"><circle cx="22" cy="34" r="3.2"/><circle cx="32" cy="34" r="3.2"/><circle cx="42" cy="34" r="3.2"/></g>
<ellipse class="bl" cx="15" cy="41" rx="3" ry="1.9"/><ellipse class="bl" cx="49" cy="41" rx="3" ry="1.9"/>`},

/* ===== THU NHẬP ===== */
salary:{n:'Lương',g:'inc',a:'bounce',s:`
<g class="cash"><rect x="14" y="7" width="30" height="20" rx="3" fill="${P.grn}" transform="rotate(-10 29 17)"/><rect x="18" y="9" width="30" height="20" rx="3" fill="#b8e6a6" transform="rotate(6 33 19)"/><circle cx="33" cy="18" r="4" fill="none" stroke="#6fb85a" stroke-width="1.8"/></g>
<rect x="8" y="21" width="44" height="34" rx="8" fill="${P.brn}"/>
<path d="M40 30h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H40a8 8 0 0 1 0-16z" fill="#d89c6c"/><circle cx="42" cy="38" r="3" fill="${P.gold}" stroke-width="1.8"/>
<circle cx="19" cy="34" r="3" fill="#a96f45" stroke="none"/><circle cx="29" cy="34" r="3" fill="#a96f45" stroke="none"/><ellipse cx="24" cy="40" rx="7" ry="6" fill="#a96f45" stroke="none"/>
<g fill="${OL}" stroke="none"><circle cx="21.5" cy="39" r="1.2"/><circle cx="26.5" cy="39" r="1.2"/><ellipse cx="24" cy="42" rx="1.4" ry="1"/></g>
${coin(52,52,7,'kcn')}`},
bonus:{n:'Thưởng',g:'inc',a:'shake',s:`
<g class="coins">${coin(49,52,6.5)}${coin(53,44,6.5)}</g>
<path d="M24 14l-3-6c4-2 8 1 11 1s7-3 11-1l-3 6z" fill="${P.yel}"/>
<path d="M24 14h16c9 8 14 17 14 26 0 9-8 16-22 16S10 49 10 40c0-9 5-18 14-26z" fill="${P.gold}"/>
<path d="M23 14h18" stroke-width="3.2"/>
${hl('M16 36c1.5-6 5-11 9-15l2 1.5c-3.5 4-6.5 8.5-8 14z')}
${dd(32,46,20,'#9a6512')}`},
otherinc:{n:'Thu khác',g:'inc',a:'bounce',s:`
<g class="flt">
<rect x="9" y="20" width="46" height="28" rx="5" fill="${P.grn}"/>
<rect x="14" y="25" width="36" height="18" rx="3" fill="none" stroke="#6fb85a" stroke-width="1.8"/>
<circle cx="32" cy="34" r="7" fill="#c9efb9"/>${dd(32,38.5,12,'#4f8a3c')}
<path d="M5 18l4-4M5 26h5M59 50l-4 4M59 42h-5" stroke="${P.grn}" stroke-width="2.6"/></g>`},
invest:{n:'Đầu tư',g:'inc',a:'grow',s:`
<g class="sprout"><path d="M32 34V18" stroke-width="3"/>
<path d="M32 24c-2-7-9-10-15-8 1 7 8 10 15 8z" fill="${P.grn}"/><path d="M32 20c2-7 9-10 15-8-1 7-8 10-15 8z" fill="${P.grn}"/></g>
<path d="M12 34h40l-4 18a5 5 0 0 1-5 4H21a5 5 0 0 1-5-4z" fill="${P.org}"/>
<rect x="9" y="30" width="46" height="8" rx="4" fill="#ffc78f"/>
${f(32,45,.85)}`},
saving:{n:'Tiết kiệm',g:'inc',a:'bounce',s:`
<g class="cdrop">${coin(33,7,5.5)}</g>
<path d="M18 26l-2-9c4 0 7 2 9 5" fill="${P.pink}"/>
<ellipse cx="31" cy="36" rx="21" ry="16" fill="${P.pink}"/>
<rect x="17" y="47" width="7" height="9" rx="3" fill="${P.pink}"/><rect x="36" y="47" width="7" height="9" rx="3" fill="${P.pink}"/>
<ellipse cx="51" cy="37" rx="6" ry="5.5" fill="#ffb8cf"/><circle cx="50" cy="37" r="1.1" fill="${OL}" stroke="none"/><circle cx="53" cy="37" r="1.1" fill="${OL}" stroke="none"/>
<path d="M27 22h10" stroke-width="3"/>
<path d="M10 36c-4 0-5 4-2 5" stroke-width="2.2"/>
<g class="eye"><circle cx="41" cy="31" r="1.9"/></g><ellipse class="bl" cx="42" cy="38" rx="2.8" ry="1.7"/>`},

/* ===== VÍ ===== */
cash:{n:'Tiền mặt',g:'wal',a:'bounce',s:`
<rect x="10" y="12" width="44" height="26" rx="4" fill="#b8e6a6" transform="rotate(-8 32 25)"/>
<rect x="8" y="22" width="48" height="30" rx="5" fill="${P.grn}"/>
<rect x="13" y="27" width="38" height="20" rx="3" fill="none" stroke="#6fb85a" stroke-width="1.8"/>
${f(32,36,.9)}`},
card:{n:'Thẻ ngân hàng',g:'wal',a:'flip',s:`
<g class="flip">
<rect x="6" y="14" width="52" height="36" rx="7" fill="${P.blue}"/>
<path d="M6 24h52" stroke="${OL}" stroke-width="7"/>
<rect x="12" y="31" width="11" height="9" rx="2" fill="${P.yel}" stroke-width="2"/><path d="M12 35.5h11M17.5 31v9" stroke-width="1.2"/>
<path d="M28 44h10M42 44h8" stroke="#fff" stroke-width="2.6"/>
${f(43,34,.6,{nob:true})}</g>`},
ewallet:{n:'Ví điện tử',g:'wal',a:'ring',s:`
<rect x="14" y="6" width="30" height="52" rx="8" fill="${P.pink}"/>
<rect x="18" y="13" width="22" height="33" rx="4" fill="#fff"/>
<g fill="${OL}" stroke="none"><rect x="21" y="16" width="6" height="6" rx="1"/><rect x="31" y="16" width="6" height="6" rx="1"/><rect x="21" y="26" width="6" height="6" rx="1"/><rect x="32" y="27" width="2.5" height="2.5"/><rect x="34.5" y="29.5" width="2.5" height="2.5"/></g>
<path d="M25 52.5h8" stroke-width="2.4"/>
${coin(47,45,9,'kcn')}`},
};
const ICONS=I;
function kwSvg(k,o={}){const i=I[k];if(!i)return'';
  return `<svg class="kw kw-${k} a-${i.a}" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="${OL}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${i.s}${o.spark===false?'':spk}</g></svg>`}
/* v7: icon cho 6 ô trong Tiện ích, cùng nét với icon danh mục */
Object.assign(ICONS,{
ledger:{n:'Sổ nợ',g:'exp',a:'bounce',s:`
<path d="M19 9h28a6 6 0 0 1 6 6v34a6 6 0 0 1-6 6H19z" fill="${P.blue}"/><path d="M19 9v46h-3a6 6 0 0 1-6-6V15a6 6 0 0 1 6-6z" fill="${P.lav}"/>
<path d="M47 26h9a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-9z" fill="${P.yel}"/><circle cx="52.5" cy="32.5" r="1.7" fill="${OL}" stroke="none"/>
<rect x="27" y="15.5" width="17" height="7" rx="3.5" fill="#fff" stroke-width="2"/>${f(34,34,.85)}<path d="M27 47h17" stroke="#fff" stroke-width="2.6" opacity=".75"/>`},
split:{n:'Chia bill',g:'exp',a:'wobble',s:`
<path d="M11 8h31v45.5l-5.2-3.6-5.1 3.6-5.2-3.6-5.2 3.6-5.1-3.6L11 53.5z" fill="#fff"/><path d="M18 17h17M18 23.5h11" stroke="${P.blue}" stroke-width="3"/>${f(25,34,.8)}
<circle cx="46.5" cy="44" r="11" fill="${P.yel}"/><path d="M40.8 44h11.4" stroke-width="2.8"/><circle cx="46.5" cy="38.8" r="1.7" fill="${OL}" stroke="none"/><circle cx="46.5" cy="49.2" r="1.7" fill="${OL}" stroke="none"/>`},
suitcase:{n:'Chuyến đi',g:'exp',a:'bounce',s:`
<path d="M23.5 17v-5a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v5" fill="none" stroke-width="3"/><circle cx="18" cy="56" r="3" fill="${P.dbrn}"/><circle cx="46" cy="56" r="3" fill="${P.dbrn}"/>
<rect x="8" y="17" width="48" height="37" rx="8" fill="${P.org}"/><path d="M17.5 17.5v36M46.5 17.5v36" stroke="${P.brn}" stroke-width="4.4"/>${hl('M22 21h8a2 2 0 0 1 0 4h-8z')}${f(32,33,.9)}
<path d="M38.5 45.5l2.2 1.3 2.1-1.4-.6 2.5 2 1.6-2.5.2-1 2.4-1-2.3-2.6-.2 2-1.7z" fill="${P.yel}" stroke-width="1.4"/>`},
lixi:{n:'Lì xì, tiền mừng',g:'exp',a:'shake',s:`
<rect x="13" y="7" width="38" height="50" rx="7" fill="#ff6a74"/><path d="M13 17c7 10 31 10 38 0" fill="#f0505f"/><path d="M13 14a7 7 0 0 1 7-7h24a7 7 0 0 1 7 7v3c-7 10-31 10-38 0z" fill="#f0505f"/>
<circle cx="32" cy="23.5" r="6" fill="${P.yel}"/><path d="M29.6 21.3h4.8v4.8h-4.8z" fill="none" stroke-width="1.7"/>${f(32,38,.85)}<path d="M20 50h24" stroke="${P.yel}" stroke-width="2.6"/>`},
jar:{n:'Hũ tiết kiệm',g:'inc',a:'bounce',s:`
<path d="M17 21c0-3 2.6-4.4 5.6-4.4h18.8c3 0 5.6 1.4 5.6 4.4 0 3.8 5.6 6 5.6 13v13.6a9 9 0 0 1-9 9H20.4a9 9 0 0 1-9-9V34c0-7 5.6-9.2 5.6-13z" fill="#e9f3ff"/>
<path d="M12.7 38.5c5.4-3.4 9.9 2.6 19.3 0s13.9-2 19.3 0v9.1a7.7 7.7 0 0 1-7.7 7.7H20.4a7.7 7.7 0 0 1-7.7-7.7z" fill="${P.yel}" stroke="none"/><rect x="18.5" y="8" width="27" height="8.6" rx="3.4" fill="${P.brn}"/>${f(32,42,.85)}${hl('M17 33a4 4 0 0 1 3-4l1 2a3 3 0 0 0-1.6 2.4z')}`},
trophy:{n:'Thử thách',g:'inc',a:'pop',s:`
<path d="M18 15h-6.5c0 9 3 13.5 10 14.5M46 15h6.5c0 9-3 13.5-10 14.5" fill="none" stroke-width="3"/><path d="M29 39h6v8h-6z" fill="${P.org}"/><path d="M22.5 55.5c0-5 3-8.5 9.5-8.5s9.5 3.5 9.5 8.5z" fill="${P.org}"/>
<path d="M17 9.5h30V24c0 9.5-6.5 16-15 16s-15-6.5-15-16z" fill="${P.yel}"/>${hl('M21 13.5h4v9a14 14 0 0 1-4-1z')}${f(32,24,.85)}`}});
window.KWI={ICONS,kwSvg,OL};
})();

const KEMO={noodle:'🍜',boba:'🧋',coffee:'☕',burger:'🍔',pizza:'🍕',cake:'🍰',scooter:'🛵',car:'🚗',fuel:'⛽',bag:'🛍️',shirt:'👕',beauty:'💄',bills:'🏠',phone:'📱',game:'🎮',movie:'🍿',health:'💊',book:'📚',travel:'✈️',gift:'🎁',pet:'🐱',love:'💕',other:'✨',salary:'💰',bonus:'🎁',otherinc:'💸',invest:'📈',saving:'🐷',lixi:'🧧',suitcase:'🧳',ledger:'📒',split:'🧾',jar:'🫙',trophy:'🏆'};
const EMOK={};[['🍜🍲🍚🍛🥢🍱','noodle'],['🧋🥤🍹','boba'],['☕🍵','coffee'],['🍔🍟🌭🍗','burger'],['🍕','pizza'],['🍰🧁🍩🍪🍦🎂🍫🍬','cake'],['🛵🏍🚲','scooter'],['🚗🚕🚙🚌🚖','car'],['⛽','fuel'],['🛍🛒','bag'],['👕👗👟👚👖','shirt'],['💄💅','beauty'],['🏠🏡💡🔌🧾','bills'],['📱☎📶💻','phone'],['🎮🕹🎲🎯🎤','game'],['🍿🎬🎥🎞','movie'],['💊🏥🩺💉🦷','health'],['📚📖🎓✏📝','book'],['✈🏖🗺🏝','travel'],['🎁','gift'],['🧧','lixi'],['🧳','suitcase'],['🐶🐱🐾🐕🐈','pet'],['💕❤💖💗💑🌹','love'],['✨🌸⭐💫','other'],['💰👛','salary'],['💸💵🪙','otherinc'],['📈💹','invest'],['🐷🏦🫙','saving']].forEach(([e,k])=>[...e].forEach(ch=>{EMOK[ch]=k}));
const KWCAT={expense:['noodle','boba','coffee','burger','pizza','cake','scooter','car','fuel','bag','shirt','beauty','bills','phone','game','movie','health','book','travel','suitcase','gift','lixi','pet','love','other'],income:['salary','bonus','otherinc','invest','saving','gift','lixi','other']};
let cuteIco=LS.get('ct_cute',true),kwFx=LS.get('ct_kwfx',true);
function catKey(c){if(!cuteIco||!c)return'';const e=String(c.emoji||'');if(e.startsWith('kw:'))return KWI.ICONS[e.slice(3)]?e.slice(3):'';const ch=[...e.replace(/️/g,'')][0]||'';if(ch==='🎁'&&c.type==='income')return'bonus';return EMOK[ch]||''}
function catEmo(c){const e=String(c&&c.emoji||'');return e.startsWith('kw:')?(KEMO[e.slice(3)]||'✨'):e}
function catIco(c,inl){const k=catKey(c);if(!k)return esc(catEmo(c));const v=KWI.kwSvg(k,{spark:false});return inl?`<span class="kwin">${v}</span>`:v}
function kwApply(){document.body.classList.toggle('kw-live',!!kwFx)}
document.addEventListener('click',e=>{if(!kwFx)return;const b=e.target.closest('.txi,.cat,.row,.cr,.kwpick button,.wemo');const k=b&&b.querySelector('.kw');if(!k)return;k.classList.remove('play');void k.getBoundingClientRect();k.classList.add('play');clearTimeout(k._t);k._t=setTimeout(()=>k.classList.remove('play'),1000)},true);
const ICON='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAAAazUlEQVR42u1d6XPcxpV/r3HMxTl4iJRkibJlK2s7rt1UJdlP+bd3N9ndOEelypvYriRrR95EkmNZkShKJEVyOCeO3g8YoF8DjRnMTA9IcRofUGATwDz063744dfvwH/7IkREzjkiAueIwDkgAuccAQE4AnIexv+NzgQg53DgCAhc3IdzjgAAgADkzsm14hwOgEBaFOdEMmTuA/EmXwWZczLXTp5lcmaeDADxs8vPK98/fnYhg9RvoJQh1W+iz2X5Q9L/6T6fSJ3cbXKL9DnkWp7RsloG2ucMyDUAk5+AaA9xH8WXTnqNQ3xm8vyc3ifpEQBI5CbXyiMDIH0th4nEQgZIy5Bsk96Z3Bk4J9cmMgCRIXrS+HnTMgD5XQSI7zx5iKSXEvkjhQgZEq0AUBmi50p6WJwDYmTEY32yxxwZIDkVEHiknYlKQPSe0B3IuuPxjupOjE7a5wzIaIr6kU9+ezLek9k5GV/xhCXzRpp54lqg1wJiLOtkVsVXyfdP7gzxndMyxH0jRtJkZkzGsUp+SGSY3Bm4mANEhlj8yZybyCDfP3k6oUUx75OnE9qa3Acg83SS/DDpfyQ9jER+IP1P+jyZD5LuomtB1h3GQ1WWHOKnmwwQ0W/471+GcXclo1KM+thEiLkofls6h45ooGeS/4pRJW1i3ot5RkYYJOM9dWfyXyGVfG1sJ1RPx+ndZGtEZSj0dEhlkO4Tj6HUnVG+Vvl0KK7FtAzieaWny8gwuXbW0+XIwJJnk2cVZm0GGfvkXQXJiFbZG1DbDMjO1/icWIb4PZ3IkNYlCjufYzMSNJDM++hRJZyRyEDHHKdWWmEzUk/HqQzC5CcyzLQZGNsMOu9lu5ioOmUzJN1lbQbpPZVVFvIDZnXH5scZUBBnoBpncPU7fkGcwa8KzqDaAjIf9OAMzMMZPBdnwGI4I7pzNFJZEZxB31Vxf8k4AzF7LS+EM8idrwnO4AJnzLIZWBRniJldGGdAEZyh1l08k/E/vggVb1MFzgBp3k99V60OZ4iWHJwhwfrLwBn5T7cszpB6ZmU4A8jbipFROR1ngAJn8II4A3ThjGTUQ67NKBFngIyiCF+yCpwh3hGrxBkUxzDDZxg+I8EZAFTvEeYwfMZ68xkJzgCQvknx518Ehs9Ycz6D4gx6Z2b4DMNn0PsT3SEzfIbhM1J6T+7PDJ9h+AzZ3giLiD//IjB8xprzGXlPxwyfYfgMijNovzHDZxg+g+IMqjtm+AzDZ1CcAcSvDH/xuW/4jDXnM2TdYXItM3yG4TNk3SU2D5jhMwyfocKI0aqs4TPWns+gOIPKgP/5uWf4jDXnMyjOSPmQGj5j3fmMrM2IzmSGzzB8hixDZm3F8BnrzGdIMkRcaCTuf/3BM3zGmvMZOSiQM8NnGD6DykDtCjN8huEzZD9igXWY4TMMn0FxBsU6+N9/GBs+Y835DFlCYcuZ4TMMn8Flu5Lo3S6Zz9io4+4N13UQAMYef/3a6/VCw2dcLp+RliHuc1Ymn7F7w9q/W6lWGbOQWVirsrt33Rs7tuEzLpfPoDJQ3TGlzQDVt4k8q5I3C5CsQPJcnMybyZ1rNdzZdjJcAm5v240G4+kZGd2ZyEDQhpivyayCrAxpmwEKa5dION1mcNlmEJyRsVuYshmyVZ75bSLOoU8n5r1kM4h2sjYjsdlZm4FEwrTdEnoX+TlWz2fcUI2MaK5vbdmGz7hEPkNl7zmC8CFdOZ9RqSDFyfTdXK0yw2dcIp9BcQbtc3YJfAZIXwnUmhg+41L4jOy7Ino6eybOgHlwBsg4gxMOdDQKHduSGY6JVKMhLw1n5KMoBc7g8+CMWH6BMxyL1x1es8FhAWMw9GHkse4IeWGcgVpxBhbAGeTLEez0O35l+UBPjv1Gg4kcmoTbOT4eX6d8oHWXN13ecgPXllioDRcAAi+AF2ds4LPi+UBVuVyn5YEtmpNU1efxtRwR8dPfD9P8Y5pHK5T3JzLMMkOX4kBhb9fe2rJTxN3Ra+/oyEvjWeV9pvOPag40w8PyLP+ImWt5lgPNyMAllIW85fBmJWy63GIcZm0vz9npAJU86RQeVpa/IAfKC+hO3ee2cuzkjOjsfKXXQipTbjaH8OGhd3oabG1ZjYYFAL1ecHLseWMOudcm432KDGmbQZ5foDZxLRSxGTDTbkXvFBt4qxY2nWDDjYONi217zXDg4dhnyqcT2ZWzNgNSNiNtTdM2I3kWZQ8r9R6/K/DT3w+Nf8a86yZVK2xWwlYlrNkcFt3GPnx3jJzM8FX7Z6htRv6qkK0JZyDw8ErkHU/OCZXXLoEzGDTsoOXwViVwLFh+c23YqGJ3AFpwhhIPLYAzqAy28c+YzmdYDJpO2K4ETSdkDPRuDZd3h3jpfIbEqhEZbEiNHd04g77z5JmxapxRtE4AeRYhg8ug5fitatiww7nAxFxb3eWkfwriDFgpzqB2y9bOZ5C1ldTKQqnrJovxGXU7bLthyw2qS4CJ4ptjgWuBF1wyn5H3rrDTM3j96psg581K2HKCthvarIwxIRsPOBvMgTOcmlVpucBh3PO8izHoxhlUBntt400s4O1q0HKCphsyhMvaGhV+NoCC/hmtOxut2xvJtd0X3fNnXb04g9p7Ox1l/3bjjNl8hsPCjhu23aDhhHAFtroL8RLKDD7DqTt0ZABA83ZzdDYanY804gwqg72wf0YWZ/DLxhlT/DMadtB2g7YbVCwOV2ljDKoODL3ZOKPSclPXRiNmfD4u6J9RBGdQ7xObw7XlMxhC0w46lbDlBOWDiTmMRwWG49l8RsJxUWYS0n24LM6gMtjXj8+wkXcqQdvxm84Kv0K1sh3wpgCf4fV8mTsGBPB6Y704g2IdO3++vmV8Rs3mHcdvu0HdDuGt2iqO/GbM4TPG3dHwdFjtVBPtDN4MvK6X28ML4Qzaw/ib/+m/1fEmTSdo236nErhX+MUxczt4A71hoXUTd8NxGy4AeP2x1x3zRddN5HVadTSN/TbyGYi84/gdN2g5voVwDba6C/1RIf+M8cXYu/BEvIlunEG/j+y3iM9wWLjpBB3X37ADvBZjQgyOKvBzbfEmy+AMIH7E9tXEGa6LmzuVas1yq6zKfdcbY7cPI+9Ka5ghMEb2ij85Q2Qs5DwIwB+Hvhd6g6B3NBgN/RL8M4rgDHpn/M1nvavjn1FvWJs33M6WU6tZ0BvA+QC6A/CDMlQbpVa0GDAEZGBltatUedy4nCkbX3i9o37vsD/qjlfnn1EEZ9CoXTvjn3c5fEa9bt3ar25t2vx8gEdduBimPutnqRZUOpPUyZGhhRwRLZbZY/wQi+4BlrmD03A2N9qde63+q8Hx4zf+wF+Ff0YRnEHvg7/9rDeXHyiIgMWMP9VCfqBuhd29W9l0fOwPYTieTF9kwBCsaBJH1hg5MLSRR8qO9MoQGeOIou7YxM2PaOttaweA7vPum29Pg1GwvB9oEZuh0l20KnupOKPZtj/4sMEsRAS+tbHU3L1G+9adZmOv8frr1/2jfsk4g945shyXw2fs3qrs36+nqGBzLI5DOHp4dHHQzcufoRNnqHTHLit/xv79+v779VRwgTmWjhns/HBn8/1NXiCuVeR+ycQzZ3JDwrS4aIriLoXP2Nlzd29VpLA3s8/Zt9/rNO80V8pn5OSiTaLsS8zTtdGy9+/XjeqL77f+abu6WZse10p0N8VmiMhhle44qfDHo+qQpfpnOC6+/+EGyFGRZj9jz3Dnn3ftqr2kf4bkAUMj/VM5myCJsi83H+i7H9RtW4S/i2+51N60y+2Wa219tKMZZ6CqHpew98jKXDdpte1m25mEmYpFAxC3N+357dWdemWztmqcIfJKxPk5SsoHemu/JqVfMMdzHnc+2NSPMyR7j4S/BlZavMnmjrvRsg2IWGbvtqv1vcZSOGMe3bHS8oF2th1OnpNn9qa9SHt1p6GdzxA2A5DqjpXjn8EQWx1HBJETzJUcm/Yi7dXt2kpxRqL3bO7zVeUDbTQty0IOYoUp/Uo17cXaWcWudGp6+QwgKzv0XcHKiTdpbbo8JvjVbI9pL9xevVHXy2fIkcNy7vMS6pvU6lY6d4o5XvTYaVb08hlydkOxdsPK8QN1It9wlXuCOZ73GG22OpxBl/9YOXnHbYckViTmkmf2pn1mu1Wx9fIZee8KVk5cq2UnK3yA5NsdM3vTPrOduZZePgMy/HhcqamU+iaI6m93s19gjwz18hl5tXVYWfkzhG0kJQDAtC/Wrh1nEJsh4qJTUfari2uF5G2l8Nu+Zu2eD4en7NUpdPs49GDkQbBQ+K7FoOJA1eHNOtzshDsdrCSZmKCQHyiSXOmYkz1RFa/E4yj7MvJnpL/Xeeab/nq0ewF+8z17cgBa4naDEPoj6I/w5AKevrIQwvdvw0d3uW3p5TMy74rJWJma+1xj/gziUn9dj/HpK/aXpysMy+PAHr+AZ6/DT95V5TGeHjMgxRlNiXmh59jl5M8gdaZWchxyOOsBItTcKKOB4pyRB4MxcA6dBsVxemRgf3uOf3laRmTeyMMvHzXcRs+t6eIzKM6gurOhpPwZq4ry8AN4+hqeHcPYT1Kwwf2bcLMtznlxAn9/Bb0RJKmD792AezcAQYcMwPHLx/jsdWkxuQjQHvdsHp459eTLpaDu8nFGNhct2KXlA1X0bJ5uCrf3hvDH76A/kvquN4KvnkJwB97ZBkT47hX87SCddPzRARycwo/fA9deVh58fMBKHBnJ1vAGAbKeW1uez0j7lcW6Y+XUa50vvrRYux/AF9+mR0ayPfwHdPvwppceGcl2MYDPnwAsJw8cnuJX311WWH9z3Kv44+X5DFLDD6neWUn5QNPf6BqO/3E8A/w9egmPXk47oT+Cg5MlZPBD9uWjS0wUggDtUVe2GYvwGemKhbGHgA2l5ANdhc/cwemMvjvuzu7fl6dwa3NBGdiTA5wyPB0LH9yG7SZ0GgAApz047vJHL8DTmVHC4rzuDfpubRk+Iy/nvV1OPtBVhPvkvVDm2s4Hi8rAOT55kXvfmx38yQdQJZlD9zqw18H7e/yLx/DyVC/46NtVMg/n5jOIvZcqzLGy6rWuYHhwPTzTYr8Opxe5ZmOvgz/7WBoZyVZ18Wcfw82OXuPhcr+If4baH0zGGfRaVlZ9EylUmOeEEM/Vruz8ebequ6A87MVJ7tvkpw9mYIWffACOrXF8VPzxMnwGZX3oei8rp15raiUJs6tK87e3axq6tVNfUB48yUE07+5C1Zk9JN+9oXFwOEFQxD8j8d3J6E7lVwbAyqtvAqB3f3NLQ7fe2lpUhtFYbRW2moU+NIqdVvjNEizDZ1CcQfXO9PIZ02o8Ay3preF4uwGd+lJ9ut2ETn1BGXDo5d604G/r2xjny/AZqQrZid5ZOfVNEm4AtB5/dAdwicSQH95eQoYwzF1nL7gcr5nzWJzPSPuVxbpjy+EMwsfBtLrw6fhgTceNKjy4vWBvfnwXqu7iMuTi4dNeoZ8veFqxLSQuHhmbIfqf6A7Jd6WEM4jukK2ovkmqjlo2fiu1X7h9fxt223P35t0d2Gsv9bu84lylwcGW4TPy9M508xlpmzHJV5SK5UKQfMOWa//kLuy05gGhHfjBrWV/N2w31E4XT17O5kC9gD95qXFw+Mxahs/I0zsrrV4rp2lItR4jwo/uFSWW7u/Bx3c1/C6/uZ23YMM/fzTDa+fzR3r43cTHw3KW4TMozqB6Z3r5jJTNSOSIq8uQmGCSy0ZL+yd34b29GZ340R14b1fP74Y7LW7nFKZ+ccJ/9xCGqm/d4Zj/7iHkEWiLvVMAPGYvw2dQnEF1Z5dTrxWITU7Fb2lsv78LzQr83wvh+AOkVNbHd6Bd1/e7Fgvfu2k9ep63oMd/8ccSFt4AYGhXo7qSC/MZSr3zJPf5Kuq1SnXhOUjvmpUd32jDdhOeHML3R6L7HtyC/R1SIUvTbwUP3mFPDzE7EhNg8fDZqlftQ8CeUwXI8TvPrYFXyP+Xaa/XqqwLT+pCTG6EJCeJ3nbG4MEt+Jd70KjA5gb86/uwv7Oa37Vt/8cPLrE+FAc4ryQOsYvzGSp8SeNWlq7XKtsMyPiIlJ1BfLsJO62V/0p4YzP86J71zdNLGRw9p+ZZTnH/jJl+OSlfVKaXz5BthoSG9K66XZ12/8E7wf5u+SNjYLuD6IWyNJ8h56IV/j1ML58x+TYBLtU7BWLZZP7gerT7P/og+OG7Zb5Nuk7twm3o4jPkXLTCv4dp5zPIyCU+Isr4sGt07L9/2/vph3p8TKaPjHrF/+mHw4nN0MNnkHku2RVbEXUJ+VU8cnBGEvuQFye3Dlt4a2t0a8v6/pX19wM86+kfFu1G8N6tySvs65dT4k2Kf5tMj3mx9fIZFGfQr7712YL93WB/F0aedfgGzy7wvM+6fcj73J2+uXbYrPNWnbc3gr1NoKs5WvkMtR8x57ZmPkMZW3sZXyuXvHedYH+X890V3R+08hk5sbWJJ5gmPkPlizpBLVLcGJBoItO+ULtGPgMzMS/Rr7DF/DMStcv4luBkkWUXADDwQylujPgZmPZ52yEIF/PPUNXWAWWusMRy6OQzsn5l0X8DL0zHjUFOPJlpn9Uejjy9fIYih8ck97lePoNaPDKi/XGYdvIHUNc2M+2z2vk40MtnKGMPAKNKTRr5DBTXJoOOAw+8cDWBTeu45yNPL5+RtRnRmWxB/4wZOENk5o7G0PjCM2rVtQ+7o8X8M4rYDJqLlunlM1LZ/BPk3D8bmZIpuvbBcVcvn5GnOzY73mRRnEE9fcYXXjAOTP225dvDoRd2h8VxBlfgDMjDGcL2xBFvOvkMijNQLKsAAgxOx6ZO2/LtwdGFdj6DxrwAJnklo3or+vgMadV4MpImX8iD0xFIo00qKGLaC7YHR13tfIac815YAaaXzxA2Q87MjYC9o/647/GcF6lpL9IenvaDo+5KcUY2yl4bzpDYXFGJYXLtm+/OTebyZfbek1er4DPkqmECgzK9fEaCM0h8mGDxhmej4dkIc2qYmePpx+HJRfimtwo+g+IMKW5FL5+Rwhnk2sloO358GniBqd82bzt4wfgvz2H1OIPmUmB6+YwUzkhsRpKZ2x/6R3894SRXmKnfNrud89GfvoexXwLOoLpjevmMLM5IbEbyphydj0//fmZqthU/Hn/zgp/3V8dnEJwh6Z1p5zNUNoPTLLsA0H3ZuzjsmZptRY69p0fhwelK+Yy0L2o2P4cuPkNlMzAZ9UlF0zdP3pw8esNDbuq35baHfPzVM//xYZk4g+rd1s5nZHEGtRm0Akj/dc8fets/2LYqlqnflmqHsT/63+/5+aBknEHfFWwVfEYWZ6h4WECA8fn41Z8Pu8+7nHPDZEz2IfefHY8+exSNjBL4jJTek3cF/unXh+QFR95n5NOK4Az5HA6Za0nkjRhVADnnJHbLqtjte+3qTj2pYCJlQCCVTa53e/DqLHh8yKNsdAnGT33nUowIUg8LTaV1Jy6g58j3SevdjvNnTKvLxGlVUeq1DJl4/Ew0hBRVkcmqnrSEI//kr0fuc7e6Xa9u1+yas1be6sHFkB9d+IdncDFcPt4k3cNK3fE83Qm9459/fUjtQRIVk7UZNOMp+W8hm5G2PXTtRrY9kXm1q3Z1q2bVHKtiWRXbqlioO/3epQa3hOHQg6EXDj3ojYKjc54krpzWM9JcZw3H2dlAxwYA7vnB0UUYlRtaRHcpmzFpodUhFfEmibbkaj/pc/JsxpSYl+kjOhj6/YOufG2YsUazZFDVMBOWbNaskuJuNNdRWzbexN5uONsiKRmzHPZOJzjp+6+7yhp7qrqf4RSbQerKrozPiAoO87SHNGSi+JFmV01qpZJzOK1hJssAuTJMz9+blWEFdeG15ANN8Rms5tCRkchvbdVZw12AzyAjA4jupNznK+EzBLom3y+QIHCiLZ7Y0nR9ZYquucidIkaqQoZsXj3h7YZIV4UWqQuPyrrwgJm841rygaa+O5wtaWSI+AFEa7O+AJ8h500XumMl8BnZqAox8+JBS77aUzYjmXNZm4FEwrTdEnN96hd/js1Ybb3WJeNNsGLLNoPUB6o4C/AZqVy0Ym2lHD6DjFmFzQApHj+xGaiar2kZUnZFkYsTUOAseSVZZTNUdeHJ21q1ZqGtvsk8fIZkM+SEh3PzGaq86RwA2TL+GUqbMS/O4BLOgDycgW8PztCeDzTln8GjiDfZZkx+bORP8c+Yhi+F3UKuzH2+gH8GHfVTcAbPxxko4Qy4ujgDlDhDZ32TgusmwUmfp1LmxkPbP7mYC2eAhDPkvJJxZp/F/TMK4gzUijOwBJwxX61dPfVNCq6bhP1RcNJL2QwA8I8uoD+eB2dwGWek7FZSV3YJ/4zV4QzIwRm8BJyRrrWrs17r8vEm/uuL8Xev/dMe9wPu+eHZYPztUXh8Md0/I2MzMIsz6LcVfvWrg8zax8x1E1GNssi6iXrthquuAulNIV/LpfvkyUCskcT9pa9Ns4TZczIy0K8+ac0CU/nc8tYscpnKUtdNEGlKafltIl/LDJ9xZfkM7f4ZeXwGxRnUbjHDZ1xZPkO7f0Yen5GNPcA4yt7wGVeZz9Dpn5HHZ2RtBvEhNXzGleQzFo43mZfPyNqMSEJm+Iwry2doxBnT+YyszYjugl//6qAE/4w8BJ7/bQIpHUz7PsrxYJjybaKQYfrT5X6bTPs+mss/o/C3yeL+GfKdZ38fMcNnXGU+Y7F4k3n5DFXO+4ghNf4Zl+2foT3eJM8/YzbOkFE5M3yG4TMyX22TOcMMn2H4jLyc98zwGYbP4KlI2Fh3zPAZhs+gb2eqO2b4DMNnEN1J7wp8+Olzw2esOZ+RebrJtczwGYbPyOhO8iE1fMZa8xmpb5xE78zwGYbPoLEHnPQePvz0+aXgDJLfaGU4Q7yJ1D5dJB/G24szsj2zFM6gD8EMn2H4DJXek0pNhs9Ybz4jj+Flhs8wfEbWZkRPh9/88h+Gz1hzPiPv6ZjhMwyfoX5XIDDDZxg+Qx2bGEe8GT5jrfmMLD8e6Y4Z/4z18c+Y/m1Cct4DibI3fMZ68xkUZ+TlPjd8xpryGdI3vJz73PAZ685nqL4rOQDgX3/5zPAZa85n5OgOmOEzDJ+h0h1gEmVv+Ix15jPy8v4ww2cYPkOWQZzDDJ9h+Iy82IP/BzX7KY3FjoVIAAAAAElFTkSuQmCC';
const GAS=typeof google!=='undefined'&&google.script&&google.script.run;
const TABLES=['transactions','categories','wallets','budgets','recurring','debts','pays','groups','bills','goals','saves','challenges','moves','gifts','trips','prefs'];   // v7: sổ mừng, chuyến đi, và vài thiết lập dùng chung giữa các máy
const COLORS=['#ff8fb1','#8fb0ff','#ffb877','#6fd3a8','#b99bff','#ffd25e','#62c8ff','#ff8f8f','#a3aed3','#f39cf0'];
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const ymOf=d=>d.slice(0,7);
const addMonth=(m,k)=>{let[y,mo]=m.split('-').map(Number);mo+=k;while(mo>12){mo-=12;y++}while(mo<1){mo+=12;y--}return y+'-'+pad(mo)};
const dim=m=>{const[y,mo]=m.split('-').map(Number);return new Date(y,mo,0).getDate()};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const fmt=n=>Math.round(n||0).toLocaleString('vi-VN')+' ₫';
const fmtS=n=>{n=Math.round(n||0);const a=Math.abs(n),d=x=>String(+x.toFixed(1)).replace('.',',');if(a>=1e9)return d(n/1e9)+' tỷ';if(a>=1e6)return d(n/1e6)+'tr';if(a>=1e3)return Math.round(n/1e3)+'k';return String(n)};
/* v3.4: "1.500k" = 1,5 triệu (dấu chấm + đúng 3 số là phân cách hàng nghìn), "1.5tr" / "1,5tr" = 1,5 triệu */
const moneyNum=x=>{x=String(x||'');if(/^\d{1,3}([.,]\d{3})+$/.test(x)&&!/^\d{1,3},\d{3}$/.test(x))return Number(x.replace(/[.,]/g,''));if(/^\d{1,3}(\.\d{3})+,\d+$/.test(x))return parseFloat(x.replace(/\./g,'').replace(',','.'));return parseFloat(x.replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'))};
const parseMoney=s=>moneyField(s);   // v6: hiểu cả “2 xị rưỡi”, “3 củ 5”… (09d-money.js)
const WD=['CN','T2','T3','T4','T5','T6','T7'],WDL=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const dlabel=d=>{const x=new Date(d+'T00:00:00');const t=today(),y=ymd(new Date(Date.now()-864e5));const en=typeof lang!=='undefined'&&lang==='en';return (d===t?(en?'Today':'Hôm nay'):d===y?(en?'Yesterday':'Hôm qua'):en?x.toLocaleDateString('en-US',{weekday:'long'}):WDL[x.getDay()])+', '+pad(x.getDate())+'/'+pad(x.getMonth()+1)};
const monLabel=m=>typeof lang!=='undefined'&&lang==='en'?new Date(m+'-01T00:00:00').toLocaleDateString('en-US',{month:'long',year:'numeric'}):'Tháng '+Number(m.slice(5))+', '+m.slice(0,4);

/* ===== 03-state.js ===== */
/* ---------- trạng thái ---------- */
const blank=()=>({transactions:[],categories:[],wallets:[],budgets:[],recurring:[],debts:[],pays:[],groups:[],bills:[],goals:[],saves:[],challenges:[],moves:[],gifts:[],trips:[],prefs:[]});
let cfg=LS.get('ct_cfg',null);           // {mode:'sheet'|'local'|'demo', url, key}
let S=LS.get('ct_state',null)||blank();
let Q=LS.get('ct_queue',[]).filter(o=>o&&o.table).map(o=>o.k?o:{...o,k:uid()});   // v6: mỗi thay đổi có mã riêng (k) để biết chính xác cái nào đã gửi
let REV=LS.get('ct_rev','');   // số hiệu bản ghi gần nhất trên máy, để hai cửa sổ cùng mở không đè nhau
let pin=LS.get('ct_pin',null);           // {h,n}
let ui={dtab:'debt',dfilter:'open',tab:'home',month:ymOf(today()),period:'week',bsel:null,f:{type:'',cat:'',wal:'',q:'',range:'month',from:'',to:'',lim:200}};
let srvTables=LS.get('ct_srvtables',null);
const OLDGS='Code.gs trên Apps Script là bản cũ nên chưa lưu được một số dữ liệu mới (Sổ mừng, Chuyến đi, chuyển ví, hũ…) lên Google Sheets. Dữ liệu vẫn được giữ trên máy này. Cậu thay Code.gs bản mới rồi Triển khai → Quản lý → ✏️ → Phiên bản mới.';
const missingTables=()=>srvTables&&cfg&&cfg.mode==='sheet'?TABLES.filter(t=>!srvTables.includes(t)&&t!=='prefs'&&(S[t]||[]).length):[];   // chỉ nhắc khi thật sự có dữ liệu chưa lưu lên được
const soft=o=>o.table==='prefs'&&srvTables&&!srvTables.includes('prefs');   // ảnh đại diện, tài khoản nhận tiền: máy chủ cũ chưa nhận thì để yên trên máy, không báo lỗi
const qWait=()=>Q.reduce((n,o)=>n+(soft(o)?0:1),0);
let status='local',statusMsg='',syncing=false,syncTimer=0;
/* v6: kết quả tính sẵn, tự hết hạn khi sổ đổi (DV) hoặc sang ngày mới */
let DV=0;const MEMO=new Map();
function memo(k,f){const d=today(),c=MEMO.get(k);if(c&&c.v===DV&&c.s===S&&c.d===d)return c.r;const r=f();if(MEMO.size>400)MEMO.clear();MEMO.set(k,{v:DV,s:S,d,r});return r}

/* v6: ghi xuống máy và kiểm tra là ghi được. Hết chỗ thì dọn bộ nhớ tạm rồi ghi lại; vẫn không được thì cất vào kho dự phòng và báo ngay. */
let lastJ='',saveWarned=false;
function writeAll(){try{const j=JSON.stringify(S);localStorage.setItem('ct_state',j);localStorage.setItem('ct_queue',JSON.stringify(Q));REV=uid();localStorage.setItem('ct_rev',JSON.stringify(REV));lastJ=j;return true}catch(e){return false}}
function save(){DV++;let ok=writeAll();
  if(!ok){for(const k of ['ct_snap','ct_chat','ct_conflicts'])LS.del(k);ok=writeAll()}
  if(!ok){LS.set('ct_vault',1);vaultSave(true);if(!saveWarned){saveWarned=true;setTimeout(()=>toast('⚠️ Máy hết chỗ lưu cho app. Em đã cất tạm vào kho dự phòng, cậu tải bản sao lưu trong Cài đặt nhé'),50)}}
  else vaultSave();
  return ok}
/* Cửa sổ khác của app vừa ghi thì lấy bản của nó trước, rồi mới áp thay đổi của mình lên */
function adopt(){const r=LS.get('ct_rev','');if(!r||r===REV)return false;const s=LS.get('ct_state',null);if(!s)return false;S=normalize(s);Q=LS.get('ct_queue',[]).map(o=>o.k?o:{...o,k:uid()});REV=r;DV++;return true}
addEventListener('storage',e=>{if(e.key==='ct_rev'&&cfg&&adopt()&&!document.body.classList.contains('gated'))render()});

/* Kho dự phòng (IndexedDB): bản mới nhất + mỗi ngày một bản, giữ 10 ngày. Phục hồi trong Cài đặt › Sao lưu & phục hồi. */
const vaultDB=()=>new Promise((res,rej)=>{let r;try{r=indexedDB.open('sochitieu-vault',1)}catch(e){return rej(e)}r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function vaultDo(mode,f){const db=await vaultDB();try{return await new Promise((res,rej)=>{const t=db.transaction('kv',mode),st=t.objectStore('kv'),q=f(st);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}finally{db.close()}}
const vaultPut=(k,v)=>vaultDo('readwrite',st=>st.put(v,k)),vaultGet=k=>vaultDo('readonly',st=>st.get(k)),vaultKeys=()=>vaultDo('readonly',st=>st.getAllKeys());
const vaultWipe=()=>new Promise(r=>{try{const q=indexedDB.deleteDatabase('sochitieu-vault');q.onsuccess=q.onerror=q.onblocked=()=>r()}catch(e){r()}});
/* xoá sạch trên máy: sổ, hàng chờ, thói quen đã học, chuỗi, kho dự phòng */
function wipeLocal(){clearTimeout(vaultT);vaultDay='';lastJ='';for(const k of ['ct_cfg','ct_state','ct_queue','ct_pin','ct_rev','ct_snap','ct_conflicts','ct_lastsync','ct_learn','ct_visits','ct_vault','ct_gtabs','ct_chat','ct_badges_seen','ct_srvtables','ct_srvver'])LS.del(k);VIS=[];LRN=LRN0();DV++;vaultWipe()}
let vaultT=0,vaultDay='';
function vaultSave(now){if(!cfg||cfg.mode==='demo')return;clearTimeout(vaultT);const go=()=>{const at=Date.now(),data=now===true||!lastJ?JSON.stringify({S,Q}):`{"S":${lastJ},"Q":${JSON.stringify(Q)}}`,n=S.transactions.length;
    vaultPut('last',{at,n,data}).catch(()=>{});
    if(vaultDay!==today()&&n){vaultDay=today();vaultGet('day:'+vaultDay).then(h=>{if(!h)return vaultPut('day:'+vaultDay,{at,n,data})}).then(()=>vaultKeys()).then(ks=>{const old=(ks||[]).filter(k=>String(k).startsWith('day:')).sort().slice(0,-10);return old.length?vaultDo('readwrite',st=>{old.forEach(k=>st.delete(k))}):0}).catch(()=>{})}};
  if(now===true)go();else vaultT=setTimeout(go,1500)}

function applyOp(st,o){const t=st[o.table];if(!t)return;const id=o.row?o.row.id:o.id;const i=t.findIndex(r=>r.id===id);if(o.op==='delete'){if(i>=0)t.splice(i,1)}else if(i>=0)t[i]=o.row;else t.push(o.row)}
let BATCH=0;
function commit(o){if(!BATCH)adopt();o.k=uid();applyOp(S,o);if(cloud())Q.push(o);if(BATCH){DV++;return}save();queueSync()}
/* nhiều thay đổi một lúc (vd nhập 3 khoản bằng 1 câu): chỉ ghi xuống máy và đồng bộ một lần */
function batch(f){if(!BATCH)adopt();BATCH++;try{return f()}finally{if(!--BATCH){save();queueSync()}}}
function put(table,row){commit({op:'upsert',table,row})}
function drop(table,id){commit({op:'delete',table,id})}
const isOn=v=>!(v===false||v==='false'||v==='FALSE'||v===0||v==='0');
function normalize(d){const s=blank();for(const k of TABLES)s[k]=Array.isArray(d&&d[k])?d[k].filter(r=>r&&r.id!==''&&r.id!=null).map(r=>({...r,id:String(r.id)})):[];
  s.transactions.forEach(t=>{t.amount=Number(t.amount)||0;t.date=String(t.date).slice(0,10);t.type=t.type==='income'?'income':'expense';t.categoryId=String(t.categoryId??'');t.walletId=String(t.walletId??'');t.note=String(t.note??'');t.createdAt=Number(t.createdAt)||0;t.receipt=String(t.receipt??'');t.recurringId=String(t.recurringId??'');t.src=String(t.src??'')});
  s.categories.forEach(c=>{c.order=Number(c.order)||0;c.type=c.type==='income'?'income':'expense'});
  s.wallets.forEach(w=>{w.initial=Number(w.initial)||0;w.order=Number(w.order)||0});
  s.budgets.forEach(b=>{b.amount=Number(b.amount)||0;b.categoryId=String(b.categoryId??'')});
  s.recurring.forEach(r=>{r.amount=Number(r.amount)||0;r.day=Number(r.day)||1;r.start=String(r.start).slice(0,7);r.last=r.last?String(r.last).slice(0,7):'';r.active=isOn(r.active)});
  const pj=(v,d)=>{if(v&&typeof v==='object')return v;try{return v?JSON.parse(v):d}catch(e){return d}},on=v=>v===true||v==='true'||v==='TRUE',dd=v=>v?String(v).slice(0,10):'';
  s.debts.forEach(d=>{d.amount=Number(d.amount)||0;d.dir=d.dir==='out'?'out':'in';d.kind=String(d.kind||'vay');d.person=String(d.person??'');d.date=dd(d.date)||today();d.due=dd(d.due);d.walletId=String(d.walletId??'');d.note=String(d.note??'');d.closed=on(d.closed);d.interest=Number(d.interest)||0;d.createdAt=Number(d.createdAt)||0});
  s.pays.forEach(p=>{p.amount=Number(p.amount)||0;p.debtId=String(p.debtId);p.date=dd(p.date);p.note=String(p.note??'')});
  s.groups.forEach(g=>{g.members=pj(g.members,[]).map(String);if(!g.members.includes('Tôi'))g.members.unshift('Tôi');g.name=String(g.name??'');g.createdAt=Number(g.createdAt)||0});
  s.bills.forEach(b=>{b.total=Number(b.total)||0;const sh=pj(b.shares,{});b.shares={};for(const k in sh)b.shares[k]=Number(sh[k])||0;b.paid=pj(b.paid,[]);b.groupId=String(b.groupId);b.date=dd(b.date);b.payers=payersOf(b);b.payer=mainPayer(b.payers)||String(b.payer||'Tôi');b.txId=String(b.txId??'');b.title=String(b.title??'');b.createdAt=Number(b.createdAt)||0});
  s.goals.forEach(g=>{g.target=Number(g.target)||0;g.color=Number(g.color)||0;g.deadline=dd(g.deadline);g.name=String(g.name??'');g.emoji=String(g.emoji||'🫙');g.pinned=on(g.pinned);g.createdAt=Number(g.createdAt)||0});
  s.saves.forEach(x=>{x.amount=Number(x.amount)||0;x.goalId=String(x.goalId);x.date=dd(x.date);x.note=String(x.note??'');x.walletId=String(x.walletId??'');x.createdAt=Number(x.createdAt)||0});
  s.challenges.forEach(c=>{c.days=Number(c.days)||7;c.unit=Number(c.unit)||10000;c.start=dd(c.start)||today();c.catId=String(c.catId??'');c.keyword=String(c.keyword??'');c.goalId=String(c.goalId??'');c.title=String(c.title??'');c.emoji=String(c.emoji||'🎯');c.createdAt=Number(c.createdAt)||0});
  // v3.5: chuyển ví / nạp / rút / chỉnh số dư là từng dòng riêng (kind: move|in|out|adjust), không sửa số dư đầu của ví nữa
  s.moves.forEach(m=>{m.kind=['move','in','out','adjust'].includes(m.kind)?m.kind:'move';m.amount=Number(m.amount)||0;m.date=dd(m.date)||today();m.fromId=String(m.fromId??'');m.toId=String(m.toId??'');m.note=String(m.note??'');m.createdAt=Number(m.createdAt)||0});
  s.gifts.forEach(g=>{g.person=String(g.person??'').trim();g.dir=g.dir==='out'?'out':'in';g.occ=String(g.occ||'khac');g.title=String(g.title??'');g.amount=Number(g.amount)||0;g.date=dd(g.date)||today();g.note=String(g.note??'');g.walletId=String(g.walletId??'');g.txId=String(g.txId??'');g.createdAt=Number(g.createdAt)||0});
  s.trips.forEach(t=>{t.name=String(t.name??'');t.kind=String(t.kind||'nui');t.from=dd(t.from)||today();t.to=dd(t.to)||t.from;if(t.to<t.from)t.to=t.from;t.budget=Number(t.budget)||0;t.groupId=String(t.groupId??'');t.ex=pj(t.ex,[]).map(String);t.inc=pj(t.inc,[]).map(String);t.note=String(t.note??'');t.createdAt=Number(t.createdAt)||0});
  s.prefs.forEach(p=>{p.v=typeof p.v==='string'?p.v:JSON.stringify(p.v??null);p.createdAt=Number(p.createdAt)||0});
  return s}
S=normalize(S);
/* v7: thiết lập đi theo sổ (đổi máy vẫn còn): 'me' = tên và ảnh đại diện, 'bank' = tài khoản nhận tiền, 'mung' = quỹ lì xì */
const prefGet=(id,d)=>{const r=S.prefs.find(x=>x.id===id);if(!r)return d;try{const v=JSON.parse(r.v);return v==null?d:v}catch(e){return d}};
const prefSet=(id,v)=>put('prefs',{id,v:JSON.stringify(v),createdAt:Date.now()});

const DEF_EXP=[['Ăn uống','🍜'],['Cafe/trà sữa','🧋'],['Đi lại','🛵'],['Mua sắm','🛍️'],['Nhà cửa/hoá đơn','🏠'],['Giải trí','🎮'],['Sức khoẻ','💊'],['Học tập','📚'],['Khác','✨']];
const DEF_INC=[['Lương','💰'],['Thưởng','🎁'],['Thu khác','💸']];
const DEF_WAL=[['Tiền mặt','💵'],['Thẻ ngân hàng','💳'],['Ví điện tử','📱']];
function seed(){if(S.categories.length&&S.wallets.length)return;batch(()=>{
  if(!S.categories.length){DEF_EXP.forEach((c,i)=>put('categories',{id:'c'+i,name:c[0],emoji:c[1],color:COLORS[i%10],type:'expense',order:i}));
    DEF_INC.forEach((c,i)=>put('categories',{id:'i'+i,name:c[0],emoji:c[1],color:COLORS[(i+3)%10],type:'income',order:50+i}))}
  if(!S.wallets.length)DEF_WAL.forEach((w,i)=>put('wallets',{id:'w'+i,name:w[0],emoji:w[1],initial:0,order:i}))})}

/* ---------- tra cứu & tính toán ---------- */
const cats=t=>S.categories.filter(c=>!t||c.type===t).sort((a,b)=>a.order-b.order);
const wals=()=>S.wallets.slice().sort((a,b)=>a.order-b.order);
const cat=id=>S.categories.find(c=>c.id===id)||{id,name:'Chưa phân loại',emoji:'❔',color:'#a3aed3'};
const wal=id=>S.wallets.find(w=>w.id===id)||{id,name:'Không rõ ví',emoji:'👛',initial:0};
const byTime=(a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.createdAt||0)-(a.createdAt||0);
/* v6: quét sổ đúng một lượt rồi chia sẵn theo tháng, danh mục, ví; mọi màn hình dùng lại đến khi sổ đổi */
const txIdx=()=>memo('idx',()=>{const M=new Map(),C=new Map(),W=new Map(),N=new Map(),wid=new Set(S.wallets.map(w=>w.id));for(const t of S.transactions){const m=t.date.slice(0,7);let L=M.get(m);if(!L)M.set(m,L=[]);L.push(t);
  if(t.type==='expense'){C.set(m,(C.get(m)||0)+t.amount);const k=m+'|'+t.categoryId;C.set(k,(C.get(k)||0)+t.amount)}const n=t.type==='income'?t.amount:-t.amount;W.set(t.walletId,(W.get(t.walletId)||0)+n);if(wid.has(t.walletId))N.set(m,(N.get(m)||0)+n)}return{M,C,W,N,wid}});
const txIn=pre=>pre.length===7?(txIdx().M.get(pre)||[]).slice():S.transactions.filter(t=>t.date.startsWith(pre));
const sums=l=>{let i=0,e=0;for(const t of l)t.type==='income'?i+=t.amount:e+=t.amount;return{i,e}};
const spent=(m,cid)=>m.length===7?txIdx().C.get(cid?m+'|'+cid:m)||0:S.transactions.reduce((s,t)=>s+(t.type==='expense'&&t.date.startsWith(m)&&(!cid||t.categoryId===cid)?t.amount:0),0);
const budget=cid=>{const b=S.budgets.find(b=>b.categoryId===(cid||''));return b?b.amount:0};
const balance=w=>{let b=(w.initial||0)+(txIdx().W.get(w.id)||0);for(const d of S.debts)if(d.walletId===w.id){b+=d.dir==='in'?-d.amount:d.amount;for(const p of S.pays)if(p.debtId===d.id)b+=d.dir==='in'?p.amount:-p.amount}for(const x of S.saves)if(x.walletId===w.id)b-=x.amount;for(const m of S.moves){if(m.toId===w.id)b+=m.amount;if(m.fromId===w.id)b-=m.amount}return b};

function ensureRecurring(){
  const now=ymOf(today()),td=today();
  for(const r of S.recurring.slice()){
    if(!r.active||!r.start)continue;
    let m=r.last?addMonth(r.last,1):r.start,last=r.last,ch=false;
    while(m<=now){const d=m+'-'+pad(Math.min(r.day,dim(m)));if(d>td)break;
      const id='r_'+r.id+'_'+m;
      if(!S.transactions.some(t=>t.id===id))put('transactions',{id,date:d,type:r.type,amount:r.amount,categoryId:r.categoryId,walletId:r.walletId,note:r.name,recurringId:r.id,createdAt:Date.now()});
      last=m;ch=true;m=addMonth(m,1)}
    if(ch)put('recurring',{...r,last})}
}

/* ===== 04-google.js ===== */
/* ---------- v3: Đăng nhập Google, lưu thẳng vào Google Sheets của người dùng ----------
 * Không cần Apps Script. App xin quyền drive.file (chỉ thấy file do app tạo),
 * tự tạo bảng tính "Sổ chi tiêu" trong Drive, đọc/ghi qua Sheets API.
 * Đăng nhập bằng cách chuyển trang sang Google rồi quay lại (chạy được cả khi app ở màn hình chính iPhone).
 * Người cài app phải điền GOOGLE_CLIENT_ID (xem HUONG-DAN.md › Đăng nhập Google).
 */
const GOOGLE_CLIENT_ID=String((window.SO_CONFIG&&window.SO_CONFIG.googleClientId)||'').trim();   // điền trong index.html (SO_CONFIG)
const GLOGO='<svg class="glogo-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const GSCOPE='https://www.googleapis.com/auth/drive.file';
const GCOLS={transactions:['id','date','type','amount','categoryId','walletId','note','recurringId','createdAt','receipt','src'],categories:['id','name','emoji','color','type','order'],wallets:['id','name','emoji','initial','order'],budgets:['id','categoryId','amount'],recurring:['id','name','type','amount','categoryId','walletId','day','start','last','active'],debts:['id','person','dir','kind','amount','interest','date','due','walletId','note','closed','createdAt'],pays:['id','debtId','amount','date','note','createdAt'],groups:['id','name','emoji','members','createdAt'],bills:['id','groupId','title','date','total','payer','shares','paid','txId','createdAt'],goals:['id','name','emoji','target','deadline','color','pinned','createdAt'],saves:['id','goalId','amount','date','note','walletId','createdAt'],challenges:['id','type','title','emoji','start','days','catId','keyword','unit','goalId','status','createdAt'],moves:['id','date','kind','fromId','toId','amount','note','createdAt'],gifts:['id','person','dir','occ','title','amount','date','note','walletId','txId','createdAt'],trips:['id','name','kind','from','to','budget','groupId','ex','inc','note','createdAt'],prefs:['id','v','createdAt']};
const GSH='https://sheets.googleapis.com/v4/spreadsheets',GDR='https://www.googleapis.com/drive/v3/files';
const gOn=()=>!!GOOGLE_CLIENT_ID&&!GAS&&/^https?:$/.test(location.protocol);
const gHere=()=>location.origin+location.pathname.replace(/index\.html$/,'');
/* v3.3: mã truy cập chỉ nằm trong bộ nhớ phiên (sessionStorage), đóng app là mất. Bản cũ để ở localStorage thì dọn đi. */
const SS={get(k){try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
LS.del('ct_gtok');
const gTok=()=>{const x=SS.get('ct_gtok');return x&&Date.now()<x.e-60000?x.t:null};
/* Thu hồi quyền: Google gỡ hẳn quyền của app với tài khoản này (mọi máy). Không đọc được kết quả (no-cors) nên chỉ gửi đi. */
async function gRevoke(){const x=SS.get('ct_gtok');SS.del('ct_gtok');if(!x||!x.t)return false;
  try{await fetch('https://oauth2.googleapis.com/revoke',{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'token='+encodeURIComponent(x.t)});return true}catch(e){return false}}
/* Xoá vĩnh viễn mọi bảng tính do app tạo (drive.file chỉ cho xoá file của app) */
async function gWipe(){const q=encodeURIComponent("appProperties has { key='app' and value='sochitieu' }");
  const j=await gFetch(`${GDR}?q=${q}&fields=files(id)&pageSize=50`),ids=[...new Set([...(j.files||[]).map(f=>f.id),cfg&&cfg.sheetId].filter(Boolean))];
  for(const id of ids){try{await gFetch(`${GDR}/${id}`,{method:'DELETE'})}catch(e){if(e.message!=='gnosheet')throw e}}
  return ids.length}
const cloud=()=>!!cfg&&(cfg.mode==='sheet'||cfg.mode==='google');
let gRows={};
function gAuth(silent){const st=uid();LS.set('ct_gstate',st);LS.set('ct_gbounce',Date.now());
  const p=new URLSearchParams({client_id:GOOGLE_CLIENT_ID,redirect_uri:gHere(),response_type:'token',scope:GSCOPE,include_granted_scopes:'true',state:st,prompt:silent?'none':'select_account'});
  if(cfg&&cfg.email)p.set('login_hint',cfg.email);location.href='https://accounts.google.com/o/oauth2/v2/auth?'+p}
function gCatch(){const h0=location.hash||'';if(!/access_token=|error=/.test(h0))return null;const h=new URLSearchParams(h0.slice(1));
  try{history.replaceState(null,'',gHere()+location.search)}catch(e){}
  if(h.get('state')!==LS.get('ct_gstate',''))return{error:'state'};LS.del('ct_gstate');
  if(h.get('error'))return{error:h.get('error')};
  SS.set('ct_gtok',{t:h.get('access_token'),e:Date.now()+(+h.get('expires_in')||3600)*1000});SS.set('ct_gsess',1);return{ok:true}}
/* v3.4: người dùng chạm đồng bộ → thử lấy phiên không cần bấm gì (prompt=none); Google đòi xác nhận thì mở màn chọn tài khoản */
function gSyncTap(){LS.set('ct_gtap',Date.now());gAuth(true)}
async function gFetch(url,opt={}){const t=gTok();if(!t)throw new Error('glogin');let r;
  try{r=await fetch(url,{...opt,headers:{...(opt.headers||{}),Authorization:'Bearer '+t,'Content-Type':'application/json'}})}catch(e){throw new Error(navigator.onLine?'gnoreach':'offline')}
  if(r.status===401){SS.del('ct_gtok');throw new Error('glogin')}
  const j=await r.json().catch(()=>({}));
  if(r.status===404)throw new Error('gnosheet');
  if(!r.ok)throw new Error('gapi:'+((j.error&&j.error.message)||r.status));return j}
async function gWho(){const j=await gFetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)');return{email:j.user&&j.user.emailAddress||'',name:j.user&&j.user.displayName||''}}
async function gFind(){const q=encodeURIComponent("appProperties has { key='app' and value='sochitieu' } and trashed=false");
  const j=await gFetch(`${GDR}?q=${q}&fields=files(id,name,modifiedTime)&orderBy=modifiedTime desc&pageSize=5`);return(j.files||[])[0]||null}
async function gCreate(){const j=await gFetch(GSH,{method:'POST',body:JSON.stringify({properties:{title:'Sổ chi tiêu',locale:'vi_VN',timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Ho_Chi_Minh'},sheets:TABLES.map(t=>({properties:{title:t,gridProperties:{frozenRowCount:1}}}))})});
  await gFetch(`${GDR}/${j.spreadsheetId}`,{method:'PATCH',body:JSON.stringify({appProperties:{app:'sochitieu'},description:'Dữ liệu của app Sổ chi tiêu. Đừng đổi tên các trang tính.'})});
  gRows={};await gWrite(j.spreadsheetId,TABLES,blank());return j.spreadsheetId}
/* v6: nhớ vị trí dòng của từng id để chỉ ghi đúng dòng cần ghi, không chép lại cả bảng mỗi lần lưu */
let gIdx={};
async function gEnsure(id,tabs){const meta=await gFetch(`${GSH}/${id}?fields=sheets.properties.title`),have=(meta.sheets||[]).map(s=>s.properties.title),miss=tabs.filter(t=>!have.includes(t));
  if(miss.length)await gFetch(`${GSH}/${id}:batchUpdate`,{method:'POST',body:JSON.stringify({requests:miss.map(t=>({addSheet:{properties:{title:t,gridProperties:{frozenRowCount:1}}}}))})});
  LS.set('ct_gtabs',id+':'+TABLES.length)}
async function gRead(id,tabs){const get=()=>gFetch(`${GSH}/${id}/values:batchGet?${tabs.map(t=>'ranges='+encodeURIComponent(t)).join('&')}&valueRenderOption=UNFORMATTED_VALUE`);
  if(LS.get('ct_gtabs','')!==id+':'+TABLES.length)await gEnsure(id,TABLES);
  let r;try{r=await get()}catch(e){if(!/^gapi:/.test(e.message))throw e;await gEnsure(id,TABLES);r=await get()}   // ai đó xoá mất một trang tính: tạo lại rồi đọc
  const out={};(r.valueRanges||[]).forEach((vr,i)=>{const t=tabs[i],v=vr.values||[],hd=(v[0]||[]).map(String),row=new Map();gRows[t]=v.length;
    out[t]=[];for(let k=1;k<v.length;k++){const x=v[k];if(!x||x[0]===''||x[0]==null)continue;row.set(String(x[0]),k+1);const o={};hd.forEach((h,j)=>{let c=x[j];if(c===undefined)c='';if(typeof c==='string'&&/^[\[{]/.test(c.trim())){try{c=JSON.parse(c)}catch(e){}}o[h]=c});out[t].push(o)}
    gIdx[t]={hd,n:v.length,row}});
  return out}
const gVals=(t,o)=>GCOLS[t].map(h=>{const x=o[h];return x==null?'':typeof x==='object'?JSON.stringify(x):x});
/* Ghi từng dòng: sửa đúng dòng cũ, khoản mới nối vào cuối (Google tự tìm dòng trống nên hai máy cùng ghi không đè nhau). Bảng lệch cột hoặc quá nhiều dòng trống thì mới chép lại cả bảng. */
async function gPatch(id,ops,base){const upd=[],add={},full=new Set();
  for(const t of new Set(ops.map(o=>o.table))){const X=gIdx[t];if(!X||GCOLS[t].some((h,j)=>X.hd[j]!==h)||X.n-1-X.row.size>300)full.add(t)}
  for(const o of ops){const t=o.table;if(full.has(t))continue;const rid=String(o.row?o.row.id:o.id),at=gIdx[t].row.get(rid);
    if(o.op==='delete'){if(at)upd.push({range:`${t}!A${at}`,values:[GCOLS[t].map(()=>'')]})}else if(at)upd.push({range:`${t}!A${at}`,values:[gVals(t,o.row)]});else(add[t]=add[t]||[]).push(gVals(t,o.row))}
  if(upd.length)await gFetch(`${GSH}/${id}/values:batchUpdate`,{method:'POST',body:JSON.stringify({valueInputOption:'RAW',data:upd})});
  for(const t in add)await gFetch(`${GSH}/${id}/values/${t}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,{method:'POST',body:JSON.stringify({values:add[t]})});
  if(full.size){const tabs=[...full],cur=Object.fromEntries(tabs.map(t=>[t,(base[t]||[]).slice()]));ops.forEach(o=>{if(full.has(o.table))opTo(cur,o)});await gWrite(id,tabs,cur)}}
async function gWrite(id,tabs,data){const body=tabs.map(t=>{const hd=GCOLS[t],rows=(data[t]||[]).map(o=>gVals(t,o));
    const vals=[hd,...rows];while(vals.length<(gRows[t]||0))vals.push(hd.map(()=>''));gRows[t]=rows.length+1;return{range:`${t}!A1`,values:vals}});
  await gFetch(`${GSH}/${id}/values:batchUpdate`,{method:'POST',body:JSON.stringify({valueInputOption:'RAW',data:body})})}
async function gApi(b){const id=cfg.sheetId;
  if(b.action==='load'){const data=await gRead(id,TABLES);LS.set('ct_lastsync',Date.now());return{ok:true,data,version:''}}
  if(b.action==='sync'){const ops=b.ops.filter(o=>GCOLS[o.table]);if(!ops.length)return{ok:true};
    await gPatch(id,ops,b.base||await gRead(id,TABLES));return{ok:true}}
  return{ok:false,error:'needgas'}}
/* Lần đầu đăng nhập: tìm bảng tính cũ của app hoặc tạo mới, gộp dữ liệu đang có trên máy */
async function gSetup(){const g=$('#gate');document.body.classList.add('gated');
  if(g)g.innerHTML=`<div class="gw" style="max-width:420px">${syncScene('busy',true)}<h1>Đang chuẩn bị…</h1><p id="gProg">Đang kết nối tài khoản Google</p></div>`;
  const prog=t=>{const e=$('#gProg');if(e)e.textContent=t};
  try{const who=await gWho();prog('Đang tìm bảng tính “Sổ chi tiêu” trong Drive');
    let f=await gFind(),id=f&&f.id,srv=blank();
    if(id){prog('Đã thấy bảng tính cũ, đang tải dữ liệu');srv=normalize(await gRead(id,TABLES))}else{prog('Đang tạo bảng tính mới trong Drive');id=await gCreate()}
    const local=S,keep=local.transactions.length||local.goals.length||local.debts.length||local.gifts.length||local.trips.length;
    cfg={mode:'google',sheetId:id,email:who.email,name:who.name};LS.set('ct_cfg',cfg);S=srv;Q=[];
    if(keep)for(const k of TABLES)for(const row of local[k])if(!S[k].some(x=>x.id===row.id))put(k,row);
    seed();ensureRecurring();save();status=Q.length?'pending':'ok';
    toast(f?'Đã nối với bảng tính “Sổ chi tiêu” trong Drive':'Đã tạo bảng tính “Sổ chi tiêu” trong Drive của cậu');
    G={step:pin?'':'new',buf:'',first:'',err:''};if(pin)unlockDone();else gate()}
  catch(e){G={step:'welcome',buf:'',first:'',err:''};gate();toast(errText(e.message))}}

/* ===== 05-sync.js ===== */
/* ---------- đồng bộ Google Sheets ---------- */
function api(body){
  if(cfg&&cfg.mode==='google')return gApi(body);
  body.key=cfg.key;
  if(GAS)return new Promise((res,rej)=>google.script.run.withSuccessHandler(r=>{try{res(JSON.parse(r))}catch(e){rej(e)}}).withFailureHandler(e=>{const m=String(e&&e.message||e);rej(new Error(/authoriz|quyền/i.test(m)?'needauth':!navigator.onLine?'offline':m))}).api(JSON.stringify(body)));
  return fetch(cfg.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),redirect:'follow'})
    .then(async r=>{const t=await r.text();try{return JSON.parse(t)}catch(e){throw new Error(/authoriz|permission|quyền/i.test(t)?'needauth':'badpage:'+r.status)}},
      e=>{throw new Error(navigator.onLine?'noreach':'offline')});
}
const FIXAUTH='Mở Apps Script → chọn hàm "kiemTraBong" ở thanh trên → bấm ▶ Chạy → Cho phép quyền. Xong thì Triển khai → Quản lý → ✏️ → Phiên bản mới → Triển khai.';
function errText(m){m=String(m||'');
  if(m==='unauthorized')return 'Sai mã bí mật. Vào Cài đặt → Google Sheets để sửa.';
  if(m==='needauth')return 'Apps Script cần cấp quyền mới. '+FIXAUTH;
  if(m==='noreach')return 'Có mạng nhưng không gọi được Apps Script. Thường là do chưa cấp quyền mới sau khi thay Code.gs, hoặc chưa triển khai phiên bản mới. '+FIXAUTH;
  if(m.startsWith('badpage'))return 'Apps Script trả về trang lỗi ('+m.slice(8)+'). '+FIXAUTH;
  if(m==='offline')return 'Không có mạng.';
  if(m==='glogin')return 'Phiên đăng nhập Google đã hết. Chạm “Đăng nhập lại”, dữ liệu chờ vẫn được giữ trên máy.';
  if(m==='gnoreach')return 'Có mạng nhưng không gọi được Google. Thử lại sau ít phút.';
  if(m==='gnosheet')return 'Không tìm thấy bảng tính “Sổ chi tiêu” (có thể đã bị xoá). Đăng xuất rồi đăng nhập lại để app tạo bảng mới.';
  if(m==='needgas')return 'Tính năng này cần kết nối nâng cao qua Apps Script.';
  if(m.startsWith('gapi:'))return 'Google báo lỗi: '+m.slice(5);
  return m}
function setStatus(s,msg){const was=statusMsg;status=s;statusMsg=msg||'';setTimeout(()=>{if($('#sheet #sysc')){const sc=$('#sheetBody');const y=sc?sc.scrollTop:0;refreshSheet();const sc2=$('#sheetBody');if(sc2)sc2.scrollTop=y}else syncSceneUpdate()},0);if(((statusMsg==='glogin')!==(was==='glogin')||(statusMsg==='gidle')!==(was==='gidle'))&&ui.tab==='home'&&cfg)setTimeout(render,0);const d=$('#sdot'),t=$('#stxt');if(d){d.className='dot '+s;t.textContent=stLabel()}const u=document.querySelector('.u08-dot');if(u)u.className='u08-dot '+s}
const stLabel=()=>({idle:'Chạm để đồng bộ',local:'Trên máy',demo:'Xem thử',ok:'Đã lưu',pending:'Chờ đồng bộ',busy:'Đang đồng bộ',err:'Lỗi',off:'Ngoại tuyến'})[status]||'';
function queueSync(){if(!cloud())return;if(Q.length)setStatus('pending');clearTimeout(syncTimer);syncTimer=setTimeout(sync,700)}
/* dấu vân tay của từng dòng để biết máy khác có sửa cùng khoản hay không */
const hRow=(t,r)=>{let h=5381;const str=(GCOLS[t]||Object.keys(r)).map(k=>{const v=r[k];return v&&typeof v==='object'?JSON.stringify(v):String(v??'')}).join('\u0001');for(let i=0;i<str.length;i++)h=(h*33^str.charCodeAt(i))>>>0;return h.toString(36)};
function snapOf(st,skip,data){const m={};for(const t of TABLES){if(data&&!(t in data))continue;for(const r of st[t]||[]){const k=t+':'+r.id;if(!skip||!skip.has(k))m[k]=hRow(t,r)}}return m}
function opDesc(o){const r=o.row||(S[o.table]||[]).find(x=>x.id===o.id)||{};const T={transactions:'giao dịch',categories:'danh mục',wallets:'ví',budgets:'ngân sách',recurring:'khoản định kỳ',debts:'khoản nợ',pays:'lần trả nợ',groups:'nhóm',bills:'hoá đơn',goals:'hũ',saves:'lần bỏ hũ',challenges:'thử thách',moves:'chuyển ví',gifts:'khoản mừng',trips:'chuyến đi',prefs:'thiết lập'}[o.table]||o.table;
  const nm=o.table==='transactions'?((r.note||cat(r.categoryId).name)+' '+fmtS(r.amount)):(r.name||r.title||r.person||'');return(o.op==='delete'?'Xoá ':'Lưu ')+T+(nm?' “'+nm+'”':'')}
function conflictCheck(srv,ops){const snap=LS.get('ct_snap',null);if(!snap)return 0;const out=[];
  for(const o of ops){const id=o.row?o.row.id:o.id,k=o.table+':'+id,was=snap[k];if(was===undefined)continue;const row=(srv[o.table]||[]).find(r=>r.id===String(id));
    if(!row){if(o.op!=='delete')out.push({d:opDesc(o)+' (máy khác đã xoá)',at:Date.now()})}else if(hRow(o.table,row)!==was)out.push({d:opDesc(o),at:Date.now()})}
  if(out.length){LS.set('ct_conflicts',LS.get('ct_conflicts',[]).concat(out).slice(-10));setTimeout(()=>toast(`⚠️ ${out.length} khoản vừa được sửa ở máy khác. Chạm chấm trạng thái để xem.`),300)}return out.length}
const ago=t=>{const d=(Date.now()-t)/1000;if(d<60)return 'vừa xong';if(d<3600)return Math.floor(d/60)+' phút trước';const x=new Date(t),hm=pad(x.getHours())+':'+pad(x.getMinutes());if(ymd(x)===today())return 'hôm nay '+hm;if(ymd(x)===ymd(new Date(Date.now()-864e5)))return 'hôm qua '+hm;return pad(x.getDate())+'/'+pad(x.getMonth()+1)+' '+hm};
function syncAgo(){const t=LS.get('ct_lastsync',0);return(t?ago(t):'chưa đồng bộ')+(qWait()?' · '+qWait()+' chờ':'')}
/* v6: gộp nhiều lần sửa cùng một dòng, chỉ gửi bản cuối */
function compactOps(ops){const m=new Map();for(const o of ops)m.set(o.table+':'+(o.row?o.row.id:o.id),o);return[...m.values()].map(o=>o.op==='delete'?{op:'delete',table:o.table,id:o.id}:{op:'upsert',table:o.table,row:o.row})}
const opTo=(db,o)=>{const t=db[o.table];if(!t)return;const id=String(o.row?o.row.id:o.id),i=t.findIndex(r=>String(r.id)===id);if(o.op==='delete'){if(i>=0)t.splice(i,1)}else if(i>=0)t[i]=o.row;else t.push(o.row)};
/* Nhận dữ liệu từ máy chủ: áp lại những gì vừa gửi + những gì còn chờ, rồi cứu các dòng trên máy chưa từng lên máy chủ (không để rơi mất). */
function mergeServer(data,pushed){const local=S,snap=LS.get('ct_snap',null),srv={};
  for(const k of TABLES)srv[k]=(data[k]||[]).slice();
  pushed.forEach(o=>opTo(srv,o));const st=normalize(srv);for(const k of TABLES)if(!(k in data))st[k]=local[k];
  const nsnap=snapOf(st,null,data);Q.forEach(o=>applyOp(st,o));const lost=[];
  if(snap)for(const k of TABLES){if(!(k in data))continue;const have=new Set(st[k].map(r=>r.id));for(const r of local[k]||[])if(!have.has(r.id)&&!((k+':'+r.id) in snap))lost.push([k,r])}
  S=st;DV++;LS.set('ct_snap',nsnap);
  if(lost.length)batch(()=>lost.forEach(([k,r])=>put(k,r)));
  return lost.length}
let retryN=0,retryT=0,syncAgain=false;
const NORETRY=/unauthorized|needauth|glogin|gnosheet|needgas|^offline$/;
function retryLater(){clearTimeout(retryT);const s=[3,8,20,60,180][Math.min(retryN++,4)];retryT=setTimeout(()=>{if(Q.length&&navigator.onLine)sync()},s*1000)}
async function sync(full){
  if(!cloud())return;if(syncing){syncAgain=true;return}
  // v3.4: chưa có phiên Google trong lần mở app này thì chỉ báo nhẹ “chạm để đồng bộ”, hết phiên giữa chừng mới báo lỗi
  if(cfg.mode==='google'&&!gTok()){if(SS.get('ct_gsess'))setStatus('err','glogin');else setStatus('idle','gidle');return}
  syncing=true;syncAgain=false;clearTimeout(retryT);setStatus('busy');let fail='';const c0=cfg;
  const known=t=>!srvTables||srvTables.includes(t);
  try{
    // v6: chốt đúng những thay đổi sẽ gửi (theo mã k). Khoản nhập thêm trong lúc đang gửi vẫn nằm yên trong hàng chờ.
    const sent=Q.filter(o=>known(o.table)),ops=compactOps(sent);let data=null,ver='';
    const chk=r=>{if(!r.ok)throw new Error(r.error);return r};
    if(ops.length){
      if(cfg.mode==='sheet'&&verGE(LS.get('ct_srvver','')||'0','6.0')){const r=chk(await api({action:'sync',ops,full:1}));if(r.before){data=r.before;ver=r.version}}   // Code.gs v6: một lượt gọi là xong
      if(!data){const r0=chk(await api({action:'load'}));chk(await api(cfg.mode==='google'?{action:'sync',ops,base:r0.data}:{action:'sync',ops}));data=r0.data||{};ver=r0.version}
      conflictCheck(normalize(data),ops)}
    else if(full!==false){const r=chk(await api({action:'load'}));data=r.data||{};ver=r.version}
    if(cfg!==c0){fail='offline';return}   // người dùng vừa đổi/ngắt kết nối giữa chừng
    adopt();
    if(data){const mt=missingTables().length;srvTables=Object.keys(data);LS.set('ct_srvtables',srvTables);LS.set('ct_srvver',ver||'');
      const done=new Set(sent.filter(o=>o.table in data).map(o=>o.k));Q=Q.filter(o=>!done.has(o.k));
      const was=lastJ||JSON.stringify(S);mergeServer(data,ops.filter(o=>o.table in data));seed();ensureRecurring();bankFix();save();
      if((lastJ!==was||mt!==missingTables().length)&&!document.body.classList.contains('gated'))render()}   // đang khoá PIN: vẫn đồng bộ, chỉ không vẽ lại; dữ liệu không đổi thì khỏi vẽ
    LS.set('ct_lastsync',Date.now());retryN=0;
    if(Q.some(o=>!known(o.table)&&o.table!=='prefs'))setStatus('err',OLDGS);else setStatus(qWait()?'pending':'ok');
  }catch(e){const m=fail=String(e&&e.message||e);
    if(m==='offline')setStatus('off','Không có mạng. Dữ liệu vẫn lưu trên máy và sẽ tự đồng bộ lại.');
    else if(m==='glogin')setStatus('err','glogin');
    else setStatus('err',errText(m))}
  finally{syncing=false;
    if(!fail){if(syncAgain||Q.some(o=>known(o.table)))queueSync()}
    else if(Q.length&&!NORETRY.test(fail))retryLater()}
}
/* Ẩn app là gửi luôn phần còn chờ, khỏi đợi */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Q.length&&!syncing){clearTimeout(syncTimer);sync(false)}});
function syncSheet(){openSheet({title:'Đồng bộ',html:()=>{const cf=LS.get('ct_conflicts',[]),lt=LS.get('ct_lastsync',0),where=cfg.mode==='google'?'Google Sheets':cfg.mode==='sheet'?'Apps Script':'Trên máy';
  return `${syncScene(status)}
  <div class="sytiles"><div><i>☁️</i><small>Nơi lưu</small><b>${where}</b></div><div><i>🕒</i><small>Gần nhất</small><b>${lt?ago(lt):'Chưa có'}</b></div><div><i>📮</i><small>Đang chờ</small><b>${qWait()}</b></div></div>
  ${Q.length?`<div class="qchips">${Q.slice(-4).reverse().map(o=>`<span>${esc(opDesc(o))}</span>`).join('')}${Q.length>4?`<span>+${Q.length-4}</span>`:''}</div>`:''}
  ${(status==='err'||status==='off')&&statusMsg&&statusMsg!=='glogin'?`<div class="help"><p>${esc(statusMsg)}</p></div>`:''}
  ${statusMsg==='glogin'?`<button class="btn gbtn" data-act="gRelogin">${GLOGO}Đăng nhập lại Google</button>`:''}
  ${statusMsg==='gidle'?`<button class="btn gbtn" data-act="gSync">${GLOGO}Đồng bộ với Google</button>`:''}
  ${cloud()&&statusMsg!=='glogin'&&statusMsg!=='gidle'?`<button class="btn" data-act="syncNow" ${status==='busy'?'disabled':''}>Đồng bộ ngay</button>`:''}
  ${cf.length?`<div class="help warn"><b>Sửa trùng với máy khác</b>${cf.slice(-3).reverse().map(c=>`<p>${esc(c.d)} · ${ago(c.at)}</p>`).join('')}<p class="note" style="margin:4px 0 8px">App đã giữ bản của máy này.</p><button class="btn ghost" data-act="cfClear">Đã xem</button></div>`:''}
  ${!cloud()?`<button class="btn" data-act="setConn">Đăng nhập để lưu lên Google</button>`:''}`}})}
addEventListener('online',()=>sync());

/* ===== 06-pin.js ===== */
/* ---------- PIN ---------- */
async function hash(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ct::'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of 'ct::'+s)h=(h*33^c.charCodeAt(0))>>>0;return 'd'+h}}
let G={step:'',buf:'',first:'',err:''};
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else{if(cfg&&adopt()&&!pin)render();if(pin&&cfg&&cfg.mode!=='demo'&&hiddenAt&&Date.now()-hiddenAt>60000)lock();if(Q.length||Date.now()-LS.get('ct_lastsync',0)>20000)sync()}});   // v3.4: khoá PIN rồi vẫn đồng bộ ngầm
function lock(){G={step:'unlock',buf:'',first:'',err:''};closeSheet();gate()}

function pinPad(){const k=[1,2,3,4,5,6,7,8,9];return `<div class="pk">${k.map(n=>`<button data-act="pin" data-k="${n}">${n}</button>`).join('')}
  <button class="nk" data-act="${G.step==='new'?'pinok':'noop'}">${G.step==='new'&&G.buf.length>=4?'Xong':''}</button><button data-act="pin" data-k="0">0</button><button class="nk" data-act="pin" data-k="del">Xoá</button></div>`}
function gate(){
  document.body.classList.add('gated');
  const g=$('#gate'),logo=`<img class="logo pop" alt="" src="${ICON}">`;
  let h='';
  if(G.step==='welcome')h=`${logo}<h1>Sổ chi tiêu của tui</h1><p>Ghi lại từng đồng, xem tiền đi đâu mỗi tháng.</p>
    ${gOn()?`<button class="btn gbtn" data-act="gGoogle">${GLOGO}Đăng nhập bằng Google</button><p class="note" style="margin:-2px 0 12px">App tự tạo bảng tính “Sổ chi tiêu” trong Google Drive của cậu. App chỉ thấy file do chính nó tạo.</p>`:''}
    <button class="btn ${gOn()?'ghost':''}" data-act="gSheet">${gOn()?'Kết nối qua Apps Script (nâng cao)':'Kết nối Google Sheets'}</button>
    <button class="btn ghost" data-act="gLocal">Chỉ lưu trên máy này</button>${GAS?'':'<p class="legal"><a href="privacy.html" target="_blank" rel="noopener">Chính sách quyền riêng tư</a> · <a href="terms.html" target="_blank" rel="noopener">Điều khoản sử dụng</a></p>'}`;
  else if(G.step==='connect')h=`${logo}<h1>Kết nối Google Sheets</h1><p>Dán thông tin từ bước deploy Apps Script.</p>
    ${GAS?'':`<input class="inp" id="gUrl" placeholder="URL Web App (https://script.google.com/…/exec)" autocapitalize="off" autocorrect="off" value="${esc(cfg&&cfg.url||'')}">`}
    <input class="inp" id="gKey" placeholder="Mã bí mật (SECRET_KEY)" autocapitalize="off" autocorrect="off" value="${esc(cfg&&cfg.key||'')}">
    <div class="err">${esc(G.err)}</div>
    <button class="btn" data-act="gConnect">Kết nối</button><button class="btn ghost" data-act="gBack">Quay lại</button>`;
  else{const n=G.step==='unlock'?pin.n:6,t={unlock:'Nhập mã PIN',new:'Tạo mã PIN',confirm:'Nhập lại mã PIN',old:'Nhập PIN hiện tại'}[G.step];
    h=`${logo}<h1>${t}</h1><p>${G.step==='new'?'4 đến 6 số, dùng mỗi khi mở app':G.step==='unlock'?'Nhập mã để mở khoá':'&nbsp;'}</p>
    ${u06Html()}
    <div class="err">${esc(G.err)}</div>${pinPad()}
    ${G.step==='old'?'<button class="btn red" data-act="gCancel">Huỷ</button>':''}`}
  g.innerHTML=`<div class="gw">${h}</div>`;
}
function unlockDone(){G={step:'',buf:'',first:'',err:''};document.body.classList.remove('gated');$('#gate').innerHTML='';render();sync();if(typeof postLogin==='function')postLogin();if(typeof bgmAuto==='function')bgmAuto()}

/* ===== 07-views.js ===== */
/* ---------- hiển thị chính ---------- */
const empty=(t)=>`<div class="empty"><svg width="84" height="64" viewBox="0 0 84 64"><ellipse cx="42" cy="58" rx="26" ry="4" fill="var(--line)"/><rect x="16" y="14" width="52" height="38" rx="12" fill="var(--blue2)"/><path d="M22 16l34-10q6-2 7 4l1 6z" fill="var(--pink2)"/><rect x="48" y="26" width="24" height="15" rx="7.5" fill="var(--pink)"/><circle cx="56" cy="33.5" r="3.5" fill="#fff"/><circle cx="30" cy="31" r="2" fill="#7c82a9"/><circle cx="40" cy="31" r="2" fill="#7c82a9"/><path d="M32 38q3 3 6 0" stroke="#7c82a9" stroke-width="2" fill="none" stroke-linecap="round"/></svg>${t}</div>`;
function txRow(t,swipe=true){const c=cat(t.categoryId),w=wal(t.walletId);
  return `<div class="tx" data-id="${esc(t.id)}">${swipe?`<div class="acts"><button class="ed" data-act="editTx" data-id="${esc(t.id)}">Sửa</button><button class="de" data-act="delTx" data-id="${esc(t.id)}">Xoá</button></div>`:''}
  <div class="txi" data-act="editTx" data-id="${esc(t.id)}"><div class="ce" style="background:${esc(c.color)}33">${catIco(c)}</div>
  <div class="tm"><b>${esc(t.note||TL(c.name))}</b><span>${t.note?esc(TL(c.name))+' · ':''}${esc(TL(w.name))}${t.recurringId?' · '+TL('định kỳ'):''}${t.receipt?' · 🧾':''}${String(t.src||'').startsWith('bank')?' · 🏦 '+TL('tự ghi'):''}</span></div>
  <div class="amt num ${t.type==='income'?'inc':'exp'}">${t.type==='income'?'+':'−'}${fmt(t.amount)}</div></div></div>`}
function bar(label,s,l){const p=l?s/l*100:0,cl=p>=100?'over':p>=80?'warn':'';
  return `<div class="brow"><div class="bh"><span>${label}</span><span class="num"><b>${fmtS(s)}</b> / ${fmtS(l)}</span></div><div class="track"><i class="${cl}" style="width:${Math.min(p,100)}%"></i></div></div>`}

const heroNum=v=>{const t=fmt(v);return `<b class="num${t.length>13?' sm':''}">${t}</b>`};
function vHome(){
  const m=ui.month,cur=m===ymOf(today()),list=txIn(m),{i,e}=sums(list);
  let cmp='';const pm=addMonth(m,-1);
  const dd=new Date().getDate(),pe=cur?txIn(pm).reduce((s,t)=>s+(t.type==='expense'&&+t.date.slice(8)<=dd?t.amount:0),0):spent(pm);
  if(pe>0){const p=Math.round((e-pe)/pe*100);cmp=`<span class="chip ${p>0?'up':'down'}">${p>0?'▲':'▼'} ${Math.abs(p)}% so với ${cur?'cùng kỳ'+(innerWidth<385?'':' tháng trước'):'tháng trước'}</span>`}
  const days=cur?new Date().getDate():dim(m);
  const tb=budget(''),cb=S.budgets.filter(b=>b.categoryId&&b.amount>0).map(b=>({c:cat(b.categoryId),s:spent(m,b.categoryId),l:b.amount})).sort((a,b)=>b.s/b.l-a.s/a.l);
  const over=[...(tb&&spent(m)>=tb?['tổng tháng']:[]),...cb.filter(x=>x.s>=x.l).map(x=>x.c.name)];
  const recent=list.slice().sort(byTime).slice(0,5),W=wals(),tot=W.reduce((s,w)=>s+balance(w),0);
  const SEC={alerts:()=>(statusMsg==='gidle'&&Q.length?`<div class="banner soft" data-act="gSync">${ico('☁️')}${Q.length} thay đổi chưa lên Google. Chạm để đồng bộ.</div>`:'')+(statusMsg==='glogin'?`<div class="banner" data-act="gRelogin">${ico('🔑')}Phiên đăng nhập Google đã hết. Chạm để đăng nhập lại, dữ liệu chờ vẫn được giữ.</div>`:'')+(missingTables().length?`<div class="banner" data-act="stat">${ico('⚠️')}Code.gs trên Apps Script là bản cũ. Sổ mừng, Chuyến đi mới chỉ lưu trên máy này. Chạm để xem cách sửa.</div>`:'')+wrapBanner()+`${over.length?`<div class="banner">${ico('⚠️')}Vượt ngân sách: ${esc(over.join(', '))}</div>`:''}${dueBanner()}`,hero:()=>`<div class="hero pop${fmt(e).length>13?' lg':''}">${heroDeco()}<small>Đã chi · ${monLabel(m)}</small><div class="big num" id="bigN" data-v="${e}">${fmt(e)}</div>
    <div class="hrow"><div><span>Thu nhập</span>${heroNum(i)}</div><div><span>Còn dư</span>${heroNum(i-e)}</div></div>
    <div class="hch">${cmp}<span class="chip">TB ${fmtS(e/days)}/ngày</span></div>${heroSay(conv(e,1))}</div>`,trip:tripHome,forecast:fcCard,goals:goalsCard,streak:streakMini,budget:()=>`<div class="card"><div class="ct">Ngân sách <a href="#" data-act="budget">Chỉnh</a></div>
    ${tb||cb.length?(tb?bar(ico('💗')+'Tổng tháng',spent(m),tb):'')+cb.slice(0,4).map(x=>bar(catIco(x.c,1)+esc(x.c.name),x.s,x.l)).join(''):`<p class="note" style="margin:0">Chưa đặt ngân sách. Đặt hạn mức để app nhắc khi sắp tiêu quá tay.</p><button class="btn ghost" data-act="budget">Đặt ngân sách</button>`}</div>`,wallets:()=>`<div class="card"><div class="ct">Ví của tui <span class="num" style="font-size:15px">${fmt(tot)}</span></div>
    <div class="wals">${W.map(w=>`<button type="button" class="wal" data-act="walQuick" data-id="${esc(w.id)}" aria-label="${esc(w.name)}: nạp, rút, chuyển tiền"><div class="e">${esc(w.emoji)}</div><span>${esc(w.name)}</span><b class="num">${fmt(balance(w))}</b></button>`).join('')}<button type="button" class="wal add" data-act="walEdit"><i aria-hidden="true">＋</i><span>Thêm ví</span></button></div></div>`,recent:()=>`<div class="card"><div class="ct">Gần đây <a href="#" data-act="tab" data-tab="hist">Xem tất cả</a></div>
    ${recent.length?recent.map(t=>txRow(t,false)).join(''):empty('Tháng này chưa có giao dịch nào.<br>Bấm nút + để ghi khoản đầu tiên.')}</div>`};
  return ``+secWrap('home',SEC)
}

function vStats(){
  const m=ui.month,list=txIn(m).filter(t=>t.type==='expense'),tot=list.reduce((s,t)=>s+t.amount,0);
  const bc={};list.forEach(t=>bc[t.categoryId]=(bc[t.categoryId]||0)+t.amount);
  const rows=Object.entries(bc).map(([id,v])=>({c:cat(id),v})).sort((a,b)=>b.v-a.v);
    const daily={};list.forEach(t=>daily[t.date]=(daily[t.date]||0)+t.amount);
  const n=dim(m),first=(new Date(m+'-01T00:00:00').getDay()+6)%7,td=today(),srt=Object.values(daily).filter(v=>v>0).sort((a,b)=>a-b),lv=v=>{if(!v)return 0;const r=srt.filter(x=>x<=v).length/srt.length;return r<=.25?1:r<=.5?2:r<=.8?3:4};
  let cal=['T2','T3','T4','T5','T6','T7','CN'].map(w=>`<div class="wd">${w}</div>`).join('')+'<div></div>'.repeat(first);
  for(let d=1;d<=n;d++){const k=m+'-'+pad(d),v=daily[k]||0,l=lv(v);
    cal+=`<button class="l${l} ${k===td?'td':''} ${k>td?'fu':''}" data-act="day" data-d="${k}">${d}${v?`<small>${fmtS(v)}</small>`:''}</button>`}
  const cur=m===ymOf(td),days=cur?new Date().getDate():n,maxDay=Object.entries(daily).sort((a,b)=>b[1]-a[1])[0],big=list.slice().sort((a,b)=>b.amount-a.amount)[0];
  const SEC={wrap:()=>{const ms=[...new Set(S.transactions.filter(t=>t.type==='expense').map(t=>ymOf(t.date)))].sort().reverse().slice(0,12);return `<button class="wrapcta" data-act="wrap" data-m="${m}"><i>🎁</i><div><b>Wrapped ${monLabel(m).toLowerCase()}</b><span>Xem lại tháng này, lưu ảnh để chia sẻ</span></div></button>${ms.length>1?`<div class="wmons">${ms.map(x=>`<button data-act="wrap" data-m="${x}" class="${x===m?'on':''}">T${Number(x.slice(5))}${x.slice(0,4)!==ymOf(today()).slice(0,4)?'/'+x.slice(2,4):''}</button>`).join('')}</div>`:''}`},bar:u95Html,donut:u97Html,cmp:cmpCard,hours:hoursCard,worth:worthCard,cal:()=>`<div class="card"><div class="ct">Lịch chi tiêu</div><div class="cal">${cal}</div>
    <div class="scale">Ít <i style="background:var(--h0)"></i><i style="background:var(--h1)"></i><i style="background:var(--h2)"></i><i style="background:var(--h3)"></i><i style="background:var(--h4)"></i> Nhiều</div></div>`,kpi:()=>`<div class="card"><div class="ct">Chỉ số tháng</div><div class="kpis">
    <div class="kpi"><span>Trung bình/ngày</span><b class="num">${fmtS(tot/days)}</b></div>
    <div class="kpi"><span>Số khoản chi</span><b class="num">${list.length}</b></div>
    <div class="kpi"><span>Ngày tiêu nhiều nhất</span><b class="num">${maxDay?fmtS(maxDay[1]):'—'}</b><small>${maxDay?dlabel(maxDay[0]):''}</small></div>
    <div class="kpi"><span>Khoản lớn nhất</span><b class="num">${big?fmtS(big.amount):'—'}</b><small>${big?esc(big.note||cat(big.categoryId).name):''}</small></div></div></div>`};
  return secWrap('stats',SEC)
}

function histRange(){const f=ui.f,td=today(),y=td.slice(0,4);if(f.range==='3m')return[addMonth(ymOf(td),-2)+'-01',td];if(f.range==='year')return[y+'-01-01',y+'-12-31'];if(f.range==='all')return['0000','9999'];if(f.range==='custom')return[f.from||'0000',f.to||'9999'];return[ui.month+'-01',ui.month+'-31']}
function histList(){
  const f=ui.f,q=bankNorm(f.q.trim()),[r0,r1]=histRange();
  const all=S.transactions.filter(t=>t.date>=r0&&t.date<=r1).filter(t=>(!f.type||t.type===f.type)&&(!f.cat||t.categoryId===f.cat)&&(!f.wal||t.walletId===f.wal)&&(!q||bankNorm(t.note+' '+cat(t.categoryId).name+' '+wal(t.walletId).name+' '+t.amount).includes(q))).sort(byTime);
  const l=all.slice(0,f.lim||200),g={};l.forEach(t=>(g[t.date]=g[t.date]||[]).push(t));const sm=sums(all);
  const more=all.length>l.length?`<button class="btn ghost" data-act="hMore">Xem thêm (${all.length-l.length} giao dịch)</button>`:'';
  const head=all.length?`<div class="hsum"><span>${all.length} giao dịch</span>${sm.e?`<span class="e">−${fmtS(sm.e)}</span>`:''}${sm.i?`<span class="i">+${fmtS(sm.i)}</span>`:''}</div>`:'';
  const wider=!all.length&&f.range==='month'&&(q||f.cat||f.wal)?`<button class="btn ghost" data-act="hRange" data-r="all">Tìm trong tất cả các tháng</button>`:'';
  return l.length?head+`<p class="note">Vuốt sang trái để sửa hoặc xoá.</p>`+Object.entries(g).map(([d,a])=>{const s=sums(a);return `<div class="dh"><span>${dlabel(d)}</span><span class="num">${s.i?'+'+fmtS(s.i)+' ':''}${s.e?'−'+fmtS(s.e):''}</span></div><div class="list">${a.map(t=>txRow(t)).join('')}</div>`}).join('')+more:`<div class="list">${empty('Không có giao dịch nào khớp.')}</div>${wider}`}
function vHist(){
  const f=ui.f;
  return `<input class="inp srch" id="hq" type="search" placeholder="${noico?'':'🔎 '}Tìm theo ghi chú, danh mục" value="${esc(f.q)}">
  <div class="seg ty">${[['','Tất cả'],['expense','Chi','e'],['income','Thu','i']].map(([k,t,c])=>`<button class="${f.type===k?'on':''} ${c||''}" data-act="ftype" data-t="${k}">${t}</button>`).join('')}</div>
  <div class="filters"><select class="inp" id="fcat"><option value="">Mọi danh mục</option>${cats().map(c=>`<option value="${esc(c.id)}" ${f.cat===c.id?'selected':''}>${esc(catEmo(c)+' '+c.name)}</option>`).join('')}</select>
  <select class="inp" id="fwal"><option value="">Mọi ví</option>${wals().map(w=>`<option value="${esc(w.id)}" ${f.wal===w.id?'selected':''}>${esc(w.emoji+' '+w.name)}</option>`).join('')}</select></div>
  <div class="hrng">${[['month','Tháng đang xem'],['3m','3 tháng'],['year','Năm nay'],['all','Tất cả'],['custom','Chọn ngày']].map(([k,t])=>`<button class="${f.range===k?'on':''}" data-act="hRange" data-r="${k}">${t}</button>`).join('')}</div>
  ${f.range==='custom'?`<div class="filters"><input class="inp" type="date" id="hFrom" value="${esc(f.from)}" aria-label="Từ ngày"><input class="inp" type="date" id="hTo" value="${esc(f.to)}" aria-label="Đến ngày"></div>`:''}
  <div id="hlist">${histList()}</div>`
}

function vSet(){
  const st=cloud()?(status==='ok'?'Đã đồng bộ':stLabel()):'Chỉ trên máy';
  const r=(act,ic,t,em,cl='')=>`<button class="row ${cl}" data-act="${act}"><i class="ri li">${liSvg(act)}</i><span>${t}</span><em>${em||''}</em></button>`;
  return `<div class="grp"><h3>Chung</h3>${u48Html()}${u47Html()}${r('noicoTg','🔣','Hiện icon trước chữ',noico?'Tắt':'Bật')}${r('cuteTg','🧸','Icon danh mục',cuteIco?'Dễ thương':'Emoji')}${r('soundOpen','','Âm thanh & nhạc nền',sndOn?'Bật · '+Math.round(sndVol*100)+'%':'Tắt')}${r('kwfxTg','✨','Hiệu ứng icon danh mục',kwFx?'Bật':'Tắt')}${r('profile','🙂','Hồ sơ',esc(PROF.name||''))}${r('palette','🖌️','Bảng màu app',PAL?'Tuỳ chỉnh':'Mặc định')}</div><div class="grp"><h3>Quản lý</h3>${r('setCats','🏷️','Danh mục',S.categories.length)}${r('setWals','👛','Ví & tài khoản',S.wallets.length)}${r('budget','🎯','Ngân sách',budget('')?fmtS(budget('')):'')}${r('setRec','🔁','Khoản định kỳ',S.recurring.length)}${r('layout','🧩','Tuỳ chỉnh giao diện','Ẩn/hiện, sắp xếp')}${r('units','🍜','Đơn vị quy đổi',UNITS.map(u=>u.e).join(' '))}${r('bunny','🐰','Trò chuyện với Bông','')}${r('remind','📧','Nhắc ghi chép qua email','')}${r('bankOpen','🏦','Tự ghi từ ngân hàng',(S.transactions.some(t=>String(t.src||'').startsWith('bank'))?'Đang chạy':'Chưa cài'))}${r('wardrobe','👗','Tủ đồ của Bông','')}${r('themeOpen','🎨','Giao diện theo mùa',SEASONS[season()][1]+(themePref==='auto'?' · tự động':''))}${r('chatClear','🐰','Xoá lịch sử chat với Bông',chat.length?chat.length+' tin':'')}</div>
  <div class="grp"><h3>Dữ liệu</h3>${r('setConn','☁️',cfg.mode==='google'?'Tài khoản Google':'Google Sheets',st)}${cloud()?r('stat','🔄','Đồng bộ',syncAgo()):''}${r('backup','💾','Sao lưu & phục hồi',LS.get('ct_lastbk',0)?ago(LS.get('ct_lastbk',0)):'Chưa sao lưu')}${r('csv','📄','Xuất CSV','')}</div>
  <div class="grp"><h3>Bảo mật</h3>${cfg.mode==='demo'?'':r('setPin','🔑',pin?'Đổi mã PIN':'Tạo mã PIN','')+(pin?r('lockNow','🔒','Khoá ngay',''):'')}
  ${cfg.mode==='demo'?r('exitDemo','🚪','Thoát xem thử, bắt đầu dùng thật','','danger'):r('reset','🗑️','Đặt lại app trên máy này','','danger')}${r('whatsNew','🆕','Phiên bản','v'+APPV.v+' · '+APPV.name)}</div>
  <p class="note" style="text-align:center">Sổ chi tiêu · ${S.transactions.length} giao dịch</p>`
}

function render(){
  if(!cfg)return;markVisit();
  const titles={home:'',stats:'',hist:'',set:'Cài đặt'};
  const head=ui.tab==='set'?`<div class="hi">Cài đặt</div>`:ui.tab==='debt'?`<div class="hi">Tiện ích</div>`:`<div class="mon"><button class="ib" data-act="mon" data-d="-1" aria-label="Tháng trước">‹</button><b>${monLabel(ui.month)}</b><button class="ib" data-act="mon" data-d="1" aria-label="Tháng sau">›</button></div>`;
  $('#app').innerHTML=`<header>${head}<div class="hdr"><span id="hm"></span>${acctHtml()}</div></header><main class="view">${{home:vHome,stats:vStats,hist:vHist,set:vSet,debt:vDebt}[ui.tab]()}${seasonFoot(season())}</main>`;
  $$('#nav [data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===ui.tab));
  if(ui.tab==='stats'){mountBar();mountDonut();drawWorth()}
  clearTimeout(window.__bt);window.__bt=setTimeout(checkBadges,400);
  if(ui.tab==='set')langBind();
  acctBind();renderSide();
  if(ui.tab==='hist')bindHist();
  applySeason();updateBunny();if(ui.tab==='home')greetOnce();
}
let rT;addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{if(ui.tab==='stats'&&typeof drawWorth==='function'&&$('#worthFig'))drawWorth()},150)});
function bindHist(){
  const up=()=>{openRow=null;$('#hlist').innerHTML=histList();secsReady()};
  $('#hq').oninput=e=>{ui.f.q=e.target.value;up()};
  $('#fcat').onchange=e=>{ui.f.cat=e.target.value;up()};$('#fwal').onchange=e=>{ui.f.wal=e.target.value;up()};
  const hf=$('#hFrom'),ht=$('#hTo');if(hf)hf.onchange=e=>{ui.f.from=e.target.value;up()};if(ht)ht.onchange=e=>{ui.f.to=e.target.value;up()};
}

/* ---------- vuốt để sửa/xoá ---------- */
let sw=null,openRow=null;
document.addEventListener('touchstart',e=>{const r=e.target.closest('.tx');if(!r||!r.querySelector('.acts'))return;const t=e.touches[0];sw={r,x:t.clientX,y:t.clientY,dx:0,lock:null,base:openRow===r?-144:0};if(openRow&&openRow!==r)closeRow()},{passive:true});
document.addEventListener('touchmove',e=>{if(!sw)return;const t=e.touches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y;if(sw.lock==null&&(Math.abs(dx)>8||Math.abs(dy)>8))sw.lock=Math.abs(dx)>Math.abs(dy);if(!sw.lock)return;sw.dx=dx;const v=Math.max(-160,Math.min(0,sw.base+dx));const i=sw.r.querySelector('.txi');i.style.transition='none';i.style.transform=`translateX(${v}px)`},{passive:true});
document.addEventListener('touchend',()=>{if(!sw)return;const i=sw.r.querySelector('.txi');i.style.transition='';if(sw.lock){const v=sw.base+sw.dx;if(v<-60){i.style.transform='translateX(-144px)';openRow=sw.r}else{i.style.transform='';if(openRow===sw.r)openRow=null}sw.r.dataset.swiped=Date.now()}sw=null});
function closeRow(){if(openRow){openRow.querySelector('.txi').style.transform='';openRow=null}}

/* ===== 08-forms.js ===== */
/* ---------- bảng trượt (sheet) ---------- */
let stack=[];
function openSheet(s){stack.push(s);showSheet()}
function replaceSheet(s){stack[stack.length-1]=s;showSheet()}
function showSheet(){const s=stack[stack.length-1];if(!s)return closeSheet();
  $('#sheetHead').innerHTML=`<button class="ib" data-act="${stack.length>1?'back':'close'}" aria-label="${stack.length>1?'Quay lại':'Đóng'}">${stack.length>1?'‹':'✕'}</button><h2>${esc(s.title)}</h2><span style="width:38px"></span>`;
  $('#sheetBody').innerHTML=s.html();$('#sheetBody').scrollTop=0;s.bind&&s.bind();enhanceMoney($('#sheetBody'));document.body.classList.add('sh')}
function popSheet(){stack.pop();stack.length?showSheet():closeSheet()}
function closeSheet(){stack=[];document.body.classList.remove('sh')}
function refreshSheet(){if(stack.length)showSheet()}
let confirmFn=null;
function ask(msg,yes,fn){confirmFn=fn;openSheet({title:'Xác nhận',html:()=>`<p style="text-align:center;font-weight:700;margin:10px 0">${msg}</p><button class="btn" style="background:#f0608f" data-act="yes">${yes}</button><button class="btn ghost" data-act="back">Thôi</button>`})}

/* --- thêm/sửa giao dịch --- */
let F={};
function txSheet(t,pre){
  const ty=t?t.type:'expense',d0=t?t.date:(ui.month===ymOf(today())?today():ui.month+'-01'),w0=t?t.walletId:(wals()[0]||{}).id||'';qDone=[];
  F={id:t?t.id:null,type:ty,amt:t?String(Math.round(t.amount)):'',cat:t?t.categoryId:'',wal:w0,wal0:w0,date:d0,date0:d0,note:t?t.note:'',rec:t?t.recurringId||'':'',created:t?t.createdAt:0,receipt:t?t.receipt||'':'',src:t?t.src||'':'',uploading:false,lock:{},q:null,multi:null,was:t?{...t}:null};if(pre)Object.assign(F,pre);
  openSheet({title:t?'Sửa giao dịch':'Thêm giao dịch',bind:()=>{amtPrev='';bindQuick();drawAmt(false);const sb=$('#sheetBody'),u=$('#u35');if(sb&&u)sb.onscroll=()=>u.classList.toggle('stuck',sb.scrollTop>4&&u.getBoundingClientRect().top<=sb.getBoundingClientRect().top+2)},html:()=>`${F.id?'':`<div class="qb"><i aria-hidden="true">✨</i><input id="fQuick" placeholder="bánh mì 15, trà sữa 45k" aria-label="Nhập nhanh" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button type="button" class="qb-x" data-act="qClear" aria-label="Xoá chữ" hidden>×</button><button type="button" class="qb-m" data-act="voGo" aria-label="Nói để ghi">${MIC}</button></div><div class="qp" id="fQp" aria-live="polite"></div>`}
    <div id="fForm"><div class="seg ty"><button class="e ${F.type==='expense'?'on':''}" data-act="fType" data-t="expense">Chi tiêu</button><button class="i ${F.type==='income'?'on':''}" data-act="fType" data-t="income">Thu nhập</button></div>
    ${amtHtml()}
    <div class="cats" id="fCats">${catGrid()}</div>
    <div class="chips" id="fWals">${wals().map(w=>`<button class="${F.wal===w.id?'on':''}" data-act="fWal" data-id="${esc(w.id)}">${esc(w.emoji+' '+w.name)}</button>`).join('')}</div>
    <div class="two"><input class="inp" type="date" id="fDate" value="${F.date}" aria-label="Ngày"><input class="inp" id="fNote" placeholder="Ghi chú" value="${esc(F.note)}" maxlength="80" autocomplete="off"></div><div class="qp-s ns" id="fNs"></div><div id="fTrip"></div><div id="rcBox">${rcHtml()}</div>
    <div class="keys">${[1,2,3,4,5,6,7,8,9,'000',0,'⌫'].map(k=>`<button class="key" data-act="kp" data-k="${k}">${k}</button>`).join('')}</div></div>
    ${F.id?`<button class="btn red" data-act="delTx" data-id="${esc(F.id)}">Xoá giao dịch</button>`:''}<div class="stick ${F.id?'':'sv2'}">${F.id?'':'<button class="btn ghost" data-act="fSaveMore">Lưu, nhập tiếp</button>'}<button class="btn" data-act="fSave">${F.id?'Lưu thay đổi':'Lưu'}</button></div>`});
}
const catGrid=()=>cats(F.type).map(c=>`<button class="cat ${F.cat===c.id?'on':''}" data-act="fCat" data-id="${esc(c.id)}"><i style="background:${esc(c.color)}33">${catIco(c)}</i><span>${esc(c.name)}</span></button>`).join('')||'<p class="note">Chưa có danh mục, thêm trong Cài đặt nhé.</p>';
function checkBudget(t){const m=ymOf(t.date);
  const chk=(cid,name)=>{const l=budget(cid);if(!l)return false;const s=spent(m,cid),b=s-t.amount,p=s/l;
    if(p>=1&&b<l){toast(`🚨 Vượt ngân sách ${name}: ${fmtS(s)}/${fmtS(l)}`);return true}
    if(p>=.8&&b<l*.8){toast(`⚠️ Đã dùng ${Math.round(p*100)}% ngân sách ${name}`);return true}return false};
  chk(t.categoryId,cat(t.categoryId).name)||chk('','tháng')}

/* --- danh sách theo ngày / danh mục --- */
function listSheet(title,l){openSheet({title,html:()=>{const a=l().sort(byTime),s=sums(a);return a.length?`<p class="note" style="text-align:center">${s.e?'Chi <b class="num">'+fmt(s.e)+'</b>':''}${s.e&&s.i?' · ':''}${s.i?'Thu <b class="num">'+fmt(s.i)+'</b>':''}</p>`+a.map(t=>txRow(t,false)).join(''):empty('Không có giao dịch.')}})}

/* --- danh mục --- */
function catsSheet(){let ty='expense';openSheet({title:'Danh mục',html:()=>`<div class="seg ty"><button class="e ${ty==='expense'?'on':''}" data-act="cTy" data-t="expense">Chi tiêu</button><button class="i ${ty==='income'?'on':''}" data-act="cTy" data-t="income">Thu nhập</button></div>
  ${cats(ty).map(c=>`<button class="row" data-act="catEdit" data-id="${esc(c.id)}"><i class="ri" style="background:${esc(c.color)}33">${catIco(c)}</i><span>${esc(c.name)}</span><em>›</em></button>`).join('')}
  <button class="btn ghost" data-act="catEdit" data-t="${ty}">+ Thêm danh mục</button>`,setTy:t=>{ty=t},ty:()=>ty})}
function catEdit(c,ty){c=c||{id:null,name:'',emoji:'🌸',color:COLORS[S.categories.length%10],type:ty||'expense'};let col=c.color;window.cePick=String(c.emoji).startsWith('kw:')&&cuteIco?c.emoji.slice(3):'';
  openSheet({title:c.id?'Sửa danh mục':'Danh mục mới',html:()=>{const pk=window.cePick,ty2=c.type==='income'?'income':'expense',ks=[...KWCAT[ty2],...KWCAT[ty2==='income'?'expense':'income'].filter(k=>!KWCAT[ty2].includes(k))],eo=String(c.emoji).startsWith('kw:')?'':c.emoji,hk=pk||(eo&&catKey({emoji:eo,type:c.type}));return `${cuteIco?`<label class="f">Biểu tượng</label><div class="kwpick">${ks.map(k=>`<button type="button" class="${hk===k?'on':''}" data-act="ceK" data-k="${k}" aria-label="${esc(KWI.ICONS[k].n)}">${KWI.kwSvg(k,{spark:false})}</button>`).join('')}</div><label class="f">Hoặc dùng emoji</label>`:'<label class="f">Biểu tượng (emoji)</label>'}<input class="inp" id="ceE" value="${esc(String(c.emoji).startsWith('kw:')?(cuteIco?'':catEmo(c)):c.emoji)}" maxlength="4" style="font-size:24px;width:90px;text-align:center" oninput="window.cePick='';document.querySelectorAll('.kwpick .on').forEach(b=>b.classList.remove('on'))">
  <label class="f">Tên</label><input class="inp" id="ceN" value="${esc(c.name)}" maxlength="30" placeholder="VD: Thú cưng">
  <label class="f">Màu</label><div class="sw">${COLORS.map(x=>`<button class="${x===col?'on':''}" style="background:${x}" data-act="ceC" data-c="${x}" aria-label="Màu"></button>`).join('')}</div>
  <button class="btn" data-act="ceSave">Lưu</button>${c.id?'<button class="btn red" data-act="ceDel">Xoá danh mục</button>':''}`},
  col:v=>{if(v)col=v;return col},c})}
/* --- ví --- */
function walsSheet(){openSheet({title:'Ví & tài khoản',html:()=>`${wals().map(w=>`<button class="row" data-act="walEdit" data-id="${esc(w.id)}"><i class="ri">${esc(w.emoji)}</i><span>${esc(w.name)}</span><em class="num">${fmt(balance(w))}</em></button>`).join('')}
  <button class="btn ghost" data-act="walEdit">+ Thêm ví</button>`})}
function walEdit(w){w=w||{id:null,name:'',emoji:'👛',initial:0,order:S.wallets.length};
  openSheet({title:w.id?'Sửa ví':'Ví mới',html:()=>`<label class="f">Biểu tượng</label><input class="inp" id="weE" value="${esc(w.emoji)}" maxlength="4" style="font-size:24px;width:90px;text-align:center">
  <label class="f">Tên ví</label><input class="inp" id="weN" value="${esc(w.name)}" maxlength="30" placeholder="VD: MoMo">
  <label class="f">Số dư ban đầu</label><input class="inp num" id="weI" inputmode="decimal" value="${w.initial?Math.round(w.initial).toLocaleString('vi-VN'):''}" placeholder="VD: 2tr, 500k">
  <p class="note">Số tiền đang có trong ví lúc bắt đầu dùng app. Số dư hiện tại = ban đầu + thu − chi.</p>
  <button class="btn" data-act="weSave">Lưu</button>${w.id?'<button class="btn red" data-act="weDel">Xoá ví</button>':''}`,w})}
/* --- ngân sách --- */
function budgetSheet(){openSheet({title:'Ngân sách hằng tháng',html:()=>`<p class="note">Gõ tắt được: 5tr, 800k. Để trống nếu không giới hạn.</p>
  <label class="f">💗 Tổng chi mỗi tháng</label><input class="inp num" data-b="" inputmode="decimal" value="${budget('')?Math.round(budget('')).toLocaleString('vi-VN'):''}" placeholder="VD: 8tr">
  ${cats('expense').map(c=>`<label class="f">${catIco(c,1)}${esc(c.name)}</label><input class="inp num" data-b="${esc(c.id)}" inputmode="decimal" value="${budget(c.id)?Math.round(budget(c.id)).toLocaleString('vi-VN'):''}" placeholder="Không giới hạn">`).join('')}
  <button class="btn" data-act="bSave">Lưu ngân sách</button>`})}
/* --- định kỳ --- */
function recSheet(){openSheet({title:'Khoản định kỳ',html:()=>`<p class="note">Tự ghi mỗi tháng vào ngày đã chọn khi bạn mở app.</p>
  ${S.recurring.map(r=>`<button class="row" data-act="recEdit" data-id="${esc(r.id)}"><i class="ri">${catIco(cat(r.categoryId))}</i><span>${esc(r.name)}<br><small style="color:var(--mute)">Ngày ${r.day} hằng tháng${r.active?'':' · đang tắt'}</small></span><em class="num">${r.type==='income'?'+':'−'}${fmtS(r.amount)}</em></button>`).join('')||empty('Chưa có khoản định kỳ nào.')}
  <button class="btn ghost" data-act="recEdit">+ Thêm khoản định kỳ</button>`})}
function recEdit(r){r=r?{...r}:{id:null,name:'',type:'expense',amount:0,categoryId:'',walletId:(wals()[0]||{}).id||'',day:new Date().getDate(),start:ymOf(today()),last:'',active:true};
  const opts=()=>cats(r.type).map(c=>`<option value="${esc(c.id)}" ${r.categoryId===c.id?'selected':''}>${esc(catEmo(c)+' '+c.name)}</option>`).join('');
  openSheet({title:r.id?'Sửa khoản định kỳ':'Khoản định kỳ mới',html:()=>`<div class="seg ty"><button class="e ${r.type==='expense'?'on':''}" data-act="reTy" data-t="expense">Chi</button><button class="i ${r.type==='income'?'on':''}" data-act="reTy" data-t="income">Thu</button></div>
  <label class="f">Tên</label><input class="inp" id="reN" value="${esc(r.name)}" placeholder="VD: Tiền nhà, Netflix" maxlength="40">
  <label class="f">Số tiền</label><input class="inp num" id="reA" inputmode="decimal" value="${r.amount?Math.round(r.amount).toLocaleString('vi-VN'):''}" placeholder="VD: 3,5tr">
  <div class="two"><div><label class="f">Ngày trong tháng</label><select class="inp" id="reD">${Array.from({length:31},(_,i)=>`<option ${r.day===i+1?'selected':''}>${i+1}</option>`).join('')}</select></div>
  <div><label class="f">Ví</label><select class="inp" id="reW">${wals().map(w=>`<option value="${esc(w.id)}" ${r.walletId===w.id?'selected':''}>${esc(w.emoji+' '+w.name)}</option>`).join('')}</select></div></div>
  <label class="f">Danh mục</label><select class="inp" id="reC">${opts()}</select>
  <div class="tog">Đang bật<button class="${r.active?'on':''}" data-act="reOn" aria-label="Bật/tắt"></button></div>
  ${r.id?'':'<p class="note">Nếu ngày đã qua trong tháng này, app sẽ ghi luôn khoản của tháng này.</p>'}
  <button class="btn" data-act="reSave">Lưu</button>${r.id?'<button class="btn red" data-act="reDel">Xoá khoản định kỳ</button>':''}`,r,
  sync:()=>{r.name=$('#reN').value;r.amount=parseMoney($('#reA').value);r.day=+$('#reD').value;r.walletId=$('#reW').value;r.categoryId=$('#reC').value}})}
/* --- CSV --- */
function csvText(){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';return '﻿'+['Ngày,Loại,Số tiền,Danh mục,Ví,Ghi chú'].concat(S.transactions.slice().sort(byTime).map(t=>[t.date,t.type==='income'?'Thu':'Chi',t.amount,cat(t.categoryId).name,wal(t.walletId).name,t.note].map(q).join(','))).join('\n')}
function csvSheet(){openSheet({title:'Xuất CSV',html:()=>`<p class="note">${S.transactions.length} giao dịch. Tải file hoặc sao chép rồi dán vào Numbers/Excel.</p><button class="btn" data-act="csvDl">Tải file CSV</button><button class="btn ghost" data-act="csvCp">Sao chép nội dung</button>`})}

/* --- v3.3: xoá dữ liệu trên Google --- */
function gWipeSheet(){openSheet({title:'Xoá dữ liệu trên Google',html:()=>`<div class="wipe">${ico('🗑️')}<p>App sẽ <b>xoá vĩnh viễn</b> bảng tính “Sổ chi tiêu” trong Google Drive của <b>${esc(cfg.email||'cậu')}</b>, rồi gỡ quyền của app khỏi tài khoản Google.</p>
  <p class="note">Không lấy lại được. Muốn giữ một bản thì sao lưu trước.</p><button class="btn ghost" data-act="backup">💾 Sao lưu trước</button></div>
  <label class="chk"><input type="checkbox" id="wLocal"> Xoá luôn dữ liệu trên máy này</label>
  <div class="err" id="wErr"></div>
  <button class="btn" style="background:#e5484d" data-act="gWipeGo" id="wGo">Xoá vĩnh viễn</button><button class="btn ghost" data-act="back">Thôi</button>`})}

/* --- kết nối --- */
function connSheet(){if(cfg.mode==='google')return openSheet({title:'Tài khoản Google',html:()=>`<div class="card" style="display:flex;gap:12px;align-items:center;margin-bottom:12px">${GLOGO}<div><b>${esc(cfg.name||'Tài khoản Google')}</b><p class="note" style="margin:2px 0 0">${esc(cfg.email||'')}</p></div></div>
  <button class="btn" data-act="gOpen">Mở bảng tính “Sổ chi tiêu”</button><button class="btn ghost" data-act="stat">Tình trạng đồng bộ</button><button class="btn red" data-act="gOut">Đăng xuất</button>
  <button class="btn ghost danger-t" data-act="gWipeAsk">Xoá dữ liệu trên Google…</button>`});
  openSheet({title:'Google Sheets',html:()=>`${gOn()&&cfg.mode!=='sheet'?`<button class="btn gbtn" data-act="gGoogle">${GLOGO}Đăng nhập bằng Google (dễ nhất)</button><p class="note" style="margin:-2px 0 14px">Hoặc kết nối qua Apps Script bên dưới nếu cậu đã tự cài Code.gs.</p>`:''}${cfg.mode==='sheet'?`<p class="note">Trạng thái: <b>${esc(stLabel())}</b>${statusMsg?'<br>'+esc(statusMsg):''}</p>`:'<p class="note">Hiện dữ liệu chỉ lưu trên máy này. Kết nối Google Sheets để không sợ mất và xem được trên máy tính. Dữ liệu đang có sẽ được đẩy lên Sheets.</p>'}
  ${GAS?'':`<label class="f">URL Web App</label><input class="inp" id="cUrl" value="${esc(cfg.url||'')}" placeholder="https://script.google.com/macros/s/…/exec" autocapitalize="off" autocorrect="off">`}
  <label class="f">Mã bí mật</label><input class="inp" id="cKey" value="${esc(cfg.key||'')}" autocapitalize="off" autocorrect="off" placeholder="SECRET_KEY trong Code.gs">
  <div class="err" id="cErr"></div><button class="btn" data-act="cSave">${cfg.mode==='sheet'?'Lưu & đồng bộ lại':'Kết nối'}</button>
  ${cfg.mode==='sheet'?'<button class="btn red" data-act="cOff">Ngắt kết nối (giữ dữ liệu trên máy)</button>':''}`})}
async function testConn(url,key){/* kiểm tra kết nối */
  if(!GAS&&!/^https:\/\/script\.google(usercontent)?\.com\//.test(url))throw new Error('URL phải bắt đầu bằng https://script.google.com/');
  const old=cfg;cfg={mode:'sheet',url,key};
  try{const r=await api({action:'load'});if(!r.ok)throw new Error(r.error==='unauthorized'?'Sai mã bí mật':r.error);return r.data}catch(e){cfg=old;throw new Error(e.message==='unauthorized'||e.message==='Sai mã bí mật'?'Sai mã bí mật':e.message==='offline'?'Không có mạng':errText(e.message)+' Kiểm tra cả URL và quyền truy cập "Bất kỳ ai".')}}
async function connectWith(url,key,errEl){
  errEl.textContent='Đang kết nối…';
  try{const data=await testConn(url,key);const local=S,srv=normalize(data);
    const hadLocal=local.transactions.length&&cfg&&LS.get('ct_cfg',{}).mode==='local';
    cfg={mode:'sheet',url,key};LS.set('ct_cfg',cfg);S=srv;Q=[];
    if(hadLocal){for(const k of TABLES)for(const row of local[k])if(!S[k].some(x=>x.id===row.id))put(k,row)}
    seed();ensureRecurring();save();return true}
  catch(e){errEl.textContent=e.message;return false}}

/* ---------- dữ liệu mẫu ---------- */

/* ===== 09-quick-forecast.js ===== */
/* ---------- ngày & tên ---------- */
const fmtD=d=>d?d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(0,4):'';
const dShort=d=>{if(!d)return '';const t=today();if(d===t)return 'hôm nay';const y=ymd(new Date(Date.now()-864e5));if(d===y)return 'hôm qua';return d.slice(8,10)+'/'+d.slice(5,7)};
const ME='Tôi';
const avatar=(name,size=40)=>{name=String(name||'?');const h=[...name].reduce((s,c)=>s+c.charCodeAt(0),0);if(name===ME&&meImg())return `<span class="av me-p" style="width:${size}px;height:${size}px"></span>`;return `<span class="av" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.4)}px;background:${name===ME?'#8fb0ff':COLORS[h%10]}">${esc(name===ME?'🫶':(name.trim()[0]||'?').toUpperCase())}</span>`};
const people=()=>[...new Set([...S.debts.map(d=>d.person),...S.groups.flatMap(g=>g.members),...S.gifts.map(g=>g.person)].filter(n=>n&&n!==ME))].sort();

/* ---------- gõ nhanh: xem 09a–09f (v6) ---------- */
function matchCat(name,type){type=type==='income'?'income':'expense';const l=cats(type),n=String(name||'').toLowerCase().trim();
  const g=guessCat(n,type);return l.find(c=>c.name.toLowerCase()===n)||l.find(c=>n&&(c.name.toLowerCase().includes(n)||n.includes(c.name.toLowerCase())))||l.find(c=>c.id===g)||l.find(c=>/khac|other/.test(deac(c.name)))||l[l.length-1]||cat('')}
const matchWal=n=>{n=String(n||'').toLowerCase();return wals().find(w=>n&&w.name.toLowerCase().includes(n))||wals()[0]||{id:''}};

/* ---------- dự báo & tâm trạng ---------- */
function histRate(m){const v=[1,2,3].map(k=>{const pm=addMonth(m,-k),l=txIn(pm).filter(t=>t.type==='expense'&&!t.recurringId);return l.length>=5?l.reduce((s,t)=>s+t.amount,0)/dim(pm):null}).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function forecast(){return memo('fc',forecast0)}
function forecast0(){const m=ymOf(today()),n=dim(m),d=new Date().getDate(),list=txIn(m).filter(t=>t.type==='expense');
  const e=list.reduce((s,t)=>s+t.amount,0),rec=list.filter(t=>t.recurringId).reduce((s,t)=>s+t.amount,0),hr=histRate(m);
  // khoản lớn một lần (tiền nhà, học phí…) chỉ tính một lần, không nhân lên cả tháng
  const big=Math.max(500000,(hr||0)*5),lumps=list.filter(t=>!t.recurringId&&t.amount>=big),lump=lumps.reduce((s,t)=>s+t.amount,0);
  const cur=(e-rec-lump)/d,w=Math.min(1,d/7),blend=hr!=null&&d<7,rate=blend?w*cur+(1-w)*hr:cur;
  const upcoming=S.recurring.filter(r=>r.active&&r.type==='expense'&&Math.min(r.day,n)>d&&r.last!==m&&r.start<=m).reduce((s,r)=>s+r.amount,0);
  return{e,rate,proj:Math.round(e+rate*(n-d)+upcoming),left:n-d,upcoming,blend,lump,lumpN:lumps.length,hr}}
function mood(){const m=ymOf(today()),e=spent(m),tb=budget(''),f=forecast();
  if(tb&&e>tb)return 'sad';let r;if(tb)r=f.proj/tb;else{const pe=spent(addMonth(m,-1));r=pe?f.proj/pe:.9}
  return r<=.9?'happy':r<=1.05?'normal':r<=1.2?'worried':'sad'}
const MOODTXT={happy:['Tháng này cậu giữ tiền giỏi ghê 💗','Em vui quá, cứ đà này nha!','Ví của cậu đang cười nè 🥰'],normal:['Đang ổn áp nè, giữ nhịp nha cậu!','Mọi thứ trong tầm kiểm soát ✨'],worried:['Hơi nhanh tay rồi đó cậu ơi 🥺','Chậm lại xíu nha, sắp chạm ngân sách rồi'],sad:['Vượt ngân sách mất rồi… mình cùng tiết kiệm nha 😢','Huhu ví mỏng quá, tuần này nhẹ tay nha cậu']};
function fcCard(){if(ui.month!==ymOf(today()))return '';const f=forecast(),tb=budget('');if(!f.e)return '';
  const mx=Math.max(f.proj,tb||0,1),pct=v=>Math.min(100,v/mx*100);
  let pill='',tip='';
  if(tb){const diff=f.proj-tb;pill=diff>0?`<span class="pill bad">có thể vượt ${fmtS(diff)}</span>`:`<span class="pill good">dư khoảng ${fmtS(-diff)}</span>`;
    const allow=Math.max(0,(tb-f.e-f.upcoming)/Math.max(1,f.left));tip=f.e>tb?`Đã vượt ngân sách <b class="num">${fmtS(f.e-tb)}</b>.${f.left?` ${f.left} ngày còn lại cậu tiêu nhẹ tay nha.`:''}`:!f.left?'':allow<1000?`Các khoản sắp tới đã dùng hết phần ngân sách còn lại.`:`Để vừa ngân sách, ${f.left} ngày còn lại mỗi ngày tiêu tối đa <b class="num">${fmtS(allow)}</b>.`}
  else tip=`Đang tiêu khoảng <b class="num">${fmtS(f.rate)}</b>/ngày. Đặt ngân sách để biết mỗi ngày nên tiêu bao nhiêu.`;
  return `<div class="card fc"><div class="ct"><span>${ico('🔮')}Dự báo cuối tháng</span></div><div class="fct num">khoảng ${fmtS(Math.round(f.proj/1e4)*1e4)} ${pill}</div>
  <div class="fcb"><i class="p" style="width:${pct(f.proj)}%"></i><i class="s" style="width:${pct(f.e)}%"></i>${tb?`<span class="lim" style="left:calc(${pct(tb)}% - 1.5px)"></span>`:''}</div>
  <div class="lg"><span><i style="background:#8fb0ff"></i>Đã chi ${fmtS(f.e)}</span><span><i style="background:var(--pink)"></i>Dự kiến</span>${tb?'<span><i style="background:var(--ink)"></i>Ngân sách '+fmtS(tb)+'</span>':''}</div>
  <p class="note" style="margin-bottom:0">${tip}${f.upcoming?` Đã tính cả ${fmtS(f.upcoming)} khoản định kỳ sắp tới.`:''}${f.lumpN?` ${f.lumpN} khoản lớn một lần (${fmtS(f.lump)}) chỉ tính một lần.`:''}${f.blend?` Mới đầu tháng nên em dựa thêm vào mức chi các tháng trước (~${fmtS(f.hr)}/ngày).`:''}</p></div>`}

/* ===== 09a-lexicon.js ===== */
/* ===== v6: Kho từ vựng chi tiêu của Bông =====
   Mỗi nhóm nghĩa (role) gồm: re = nhận ra danh mục của người dùng theo tên, up = nhóm cha nếu người dùng không có danh mục riêng, w = cụm từ.
   Dùng cho 2 việc: đoán danh mục / thu-chi, và thêm dấu cho chữ gõ không dấu. */
const ROLES={
 food:{id:'c0',re:/an uong|do an|thuc an|am thuc|\ban\b|food|com nuoc/,w:`ăn|ăn sáng|ăn trưa|ăn tối|ăn khuya|ăn xế|ăn vặt|ăn nhẹ|ăn ngoài|ăn tiệm|ăn quán|ăn liên hoan|ăn nhậu|ăn cơm|ăn uống|đồ ăn|đồ ăn vặt|đồ nhậu|bữa sáng|bữa trưa|bữa tối|cơm|cơm trưa|cơm tối|cơm tấm|cơm gà|cơm sườn|cơm rang|cơm chiên|cơm bình dân|cơm văn phòng|cơm hộp|cơm niêu|cơm cháy|cơm nắm|phở|phở bò|phở gà|phở cuốn|phở xào|bún|bún bò|bún bò huế|bún chả|bún chả cá|bún đậu|bún đậu mắm tôm|bún riêu|bún thịt nướng|bún mắm|bún cá|bún mọc|bún thang|bún ốc|miến|miến gà|miến lươn|bánh|bánh mì|bánh mì thịt|bánh mì trứng|bánh mì chảo|bánh mì que|bánh bao|bánh cuốn|bánh xèo|bánh tráng|bánh tráng trộn|bánh tráng nướng|bánh canh|bánh ướt|bánh bèo|bánh khọt|bánh giò|bánh chưng|bánh tét|bánh ngọt|bánh kem|bánh quy|bánh kẹo|bánh rán|bánh cam|bánh tiêu|bánh căn|bánh đa|bánh gối|bánh su|bánh flan|bánh plan|bánh pía|bánh trung thu|bánh sinh nhật|bánh gạo|mì|mì gói|mì tôm|mì ly|mì cay|mì quảng|mì vằn thắn|mì ý|mì xào|mì trộn|hủ tiếu|hủ tíu|hủ tiếu gõ|cao lầu|nui|lẩu|lẩu thái|lẩu bò|lẩu gà|lẩu mắm|nướng|đồ nướng|thịt nướng|xiên nướng|xiên que|xiên bẩn|xúc xích|cá viên|cá viên chiên|xôi|xôi gà|xôi mặn|xôi xéo|cháo|cháo lòng|cháo sườn|cháo gà|cháo vịt|gà|gà rán|gà nướng|gà ủ muối|chân gà|chân gà sả tắc|cánh gà|đùi gà|vịt|vịt quay|heo quay|thịt|thịt bò|thịt heo|thịt lợn|thịt gà|bò|bò khô|bò né|bò kho|bò bít tết|bít tết|cá|cá kho|cá nướng|tôm|mực|mực nướng|cua|ghẹ|ốc|sò|hàu|nghêu|hải sản|ếch|lươn|trứng|trứng vịt lộn|hột vịt lộn|trứng cút|đậu hũ|đậu phụ|tàu hũ|tào phớ|rau|rau củ|nem|nem rán|nem chua|nem nướng|chả|chả giò|chả lụa|giò|giò chả|gỏi|gỏi cuốn|gỏi khô bò|nộm|há cảo|xíu mại|sủi cảo|dimsum|bột chiên|chè|chè bưởi|chè thái|kem|kem que|kem ly|kẹo|sô cô la|snack|bim bim|khoai tây chiên|khoai lang|khoai|bắp|bắp xào|bắp rang|ngô|hạt dưa|hạt điều|sữa chua|phô mai|pizza|burger|hamburger|sandwich|kfc|lotteria|jollibee|mcdonald|mcdonalds|popeyes|texas|domino|pizza hut|pizza 4ps|buffet|sushi|sashimi|gimbap|kimbap|tokbokki|mì udon|ramen|cơm nhà|tiệc|liên hoan|nhậu|đi nhậu|quán nhậu|quán ăn|quán cơm|nhà hàng|hàng quán|suất ăn|phần ăn|shopeefood|grabfood|befood|gofood|baemin|loship|food|lunch|dinner|breakfast|trái cây|hoa quả|cam|quýt|bưởi|xoài|ổi|dưa hấu|dưa|chuối|táo|nho|dâu|dâu tây|sầu riêng|mít|vải|nhãn|chôm chôm|măng cụt|thanh long|dứa|thơm|cóc|me|bơ|hấp|luộc|xào|canh|canh chua|súp|món ăn|đồ ăn sáng|cơm chay|đồ chay|ăn chay|cơm đảo|cơm phần|đồ hộp|xoài lắc|trứng gà|bò viên|gân|lòng|lòng lợn|tiết canh|tré|ruốc|chà bông|pate|yến|cháo dinh dưỡng|bò bía|sinh nhật bánh kem|mực khô|khô gà|khô bò|cơm cuộn|bún trộn|nước chấm|gà tần|gà ác|bò tơ|dê|lẩu dê|thịt dê|nai|cầy tơ|brunch|snacks|noodles`},
 drink:{id:'c1',re:/ca ?phe|cafe|coffee|tra sua|do uong|thuc uong|nuoc uong|drink/,up:'food',w:`cà phê|cafe|coffee|cà phê sữa|cà phê đen|cà phê muối|cà phê trứng|cafe sữa|bạc xỉu|cacao|ca cao|trà|trà sữa|trà đá|trà chanh|trà đào|trà tắc|trà vải|trà dâu|trà xanh|trà ô long|trà hoa cúc|trà gừng|hồng trà|lục trà|trà trái cây|nước|nước ngọt|nước ép|nước cam|nước mía|nước dừa|nước suối|nước khoáng|nước lọc|nước sâm|nước chanh|nước mát|nước đá|nước tăng lực|sinh tố|sinh tố bơ|sữa|sữa tươi|sữa đậu nành|sữa hạt|sữa bắp|sữa tươi trân châu đường đen|trân châu|matcha|matcha latte|latte|cappuccino|espresso|americano|soda|soda chanh|coca|coca cola|pepsi|sting|redbull|bò húc|number one|lavie|aquafina|yakult|milo|đá xay|rau má|chanh muối|đi cafe|đi cà phê|uống|uống nước|uống cafe|uống cà phê|uống trà|uống bia|uống trà sữa|đồ uống|thức uống|highlands|phúc long|starbucks|katinat|the coffee house|cộng cà phê|trung nguyên|koi|koi thé|gong cha|toco|tocotoco|mixue|ding tea|phê la|la siesta|passio|milano|cheese coffee|maycha|bobapop|the alley|royaltea|laika|rau má mix|bia|bia hơi|bia lon|tiger|heineken|sài gòn special|rượu|rượu vang|soju|cocktail|trà thảo mộc|trà túi lọc|nước yến|sâm dứa|dừa tắc|chè thái ly|kombucha|trà mãng cầu|trà bí đao|trà lài|trà nóng|nâu đá|đen đá|sữa đá|phin|pha máy|bubble tea|milk tea|smoothie|juice|beer`},
 grocery:{re:/sieu thi|di cho|tap hoa|thuc pham|grocer|nhu yeu pham/,up:'food',w:`đi chợ|chợ|tiền chợ|đi siêu thị|siêu thị|tạp hoá|tiệm tạp hoá|winmart|vinmart|bách hoá xanh|coopmart|co.op mart|co.opmart|big c|go!|lotte mart|aeon|mega market|emart|gạo|mắm|nước mắm|dầu ăn|gia vị|đường|muối|bột ngọt|hạt nêm|tương ớt|nước tương|xì dầu|hành|tỏi|ớt|chanh|sả|gừng|rau sống|thực phẩm|đồ tươi|nấu ăn|nguyên liệu|mua đồ nấu ăn|mua đồ ăn|groceries|grocery|supermarket`},
 conv:{re:/cua hang tien loi/,up:'shopping',w:`circle k|circlek|gs25|7-eleven|seven eleven|ministop|family mart|familymart|b's mart|cửa hàng tiện lợi`},
 move:{id:'c2',re:/di lai|di chuyen|xe co|giao thong|van chuyen|transport|xang xe/,w:`grab|grabbike|grabcar|grab bike|grab car|be|bebike|becar|be bike|gojek|gocar|goride|xanh sm|xanhsm|taxi|taxi mai linh|vinasun|xe ôm|xe buýt|xe bus|bus|buýt|xe khách|xe đò|xe limousine|vé xe|vé xe buýt|vé tàu|vé tàu điện|tàu|tàu hoả|tàu điện|metro|phà|gửi xe|giữ xe|tiền gửi xe|vé gửi xe|đỗ xe|đậu xe|rửa xe|thuê xe|bắt xe|đặt xe|gọi xe|phí cầu đường|cao tốc|bot|vetc|epass|đi lại|đi làm|về quê|xe đi làm|tiền xe|cước xe|đi grab|đi taxi|đi xe|phạt nguội|đăng kiểm|vá xe|bơm xe|thay lốp|lốp xe|ắc quy|sửa xe|bảo dưỡng xe|thay nhớt|thay dầu|nhớt|nón bảo hiểm|mũ bảo hiểm|bảo hiểm xe|phụ tùng|xe máy|sạc xe|trạm sạc|vinfast|parking|bus ticket|train ticket|motorbike taxi`},
 fuel:{re:/xang/,up:'move',w:`xăng|đổ xăng|tiền xăng|xăng xe|đổ dầu|petrolimex|đổ đầy bình|bơm xăng|petrol|gasoline`},
 shop:{id:'c3',re:/mua sam|shopping|quan ao|do dung/,w:`mua|mua đồ|mua sắm|shopping|shopee|lazada|tiki|tiktok|tiktok shop|sendo|temu|shein|amazon|đơn hàng|đơn shopee|đặt hàng|order|hàng order|ship|phí ship|tiền ship|cod|áo|áo thun|áo phông|áo sơ mi|áo khoác|áo len|áo dài|áo mưa|áo lót|áo ngực|áo hoodie|quần|quần áo|quần jean|quần bò|quần short|quần đùi|quần tây|quần lót|đồ lót|đồ ngủ|đồ bơi|đồ mặc nhà|váy|đầm|chân váy|giày|giày dép|giày thể thao|dép|dép lê|sandal|tất|vớ|mũ|nón|túi|túi xách|balo|ba lô|ví da|thắt lưng|dây nịt|kính|kính mát|kính râm|khăn|khăn quàng|găng tay|cà vạt|trang sức|nhẫn|dây chuyền|vòng tay|bông tai|khuyên tai|đồng hồ|mỹ phẩm|skincare|son|son môi|son dưỡng|phấn|kem nền|kem dưỡng|kem chống nắng|sữa rửa mặt|nước tẩy trang|tẩy trang|toner|serum|mặt nạ|nước hoa|lăn khử mùi|dầu gội|dầu xả|sữa tắm|bàn chải|kem đánh răng|nước súc miệng|giấy|giấy vệ sinh|khăn giấy|khăn ướt|bột giặt|nước giặt|nước xả vải|nước rửa chén|nước rửa bát|nước lau sàn|băng vệ sinh|dao cạo|đồ gia dụng|đồ dùng|đồ nhà bếp|nồi|chảo|chén bát|bát đĩa|ly cốc|bình nước|bình giữ nhiệt|hộp cơm|quạt|máy sấy|bàn ủi|bàn là|ấm đun nước|nồi cơm điện|nồi chiên không dầu|máy lọc|tủ lạnh|máy giặt|máy lạnh|điều hoà|tivi|bàn ghế|kệ|gối|chăn|mền|ga giường|nệm|đệm|rèm|thảm|gương|đèn|ốp lưng|ốp điện thoại|dán màn hình|cường lực|tai nghe|airpods|sạc|cục sạc|dây sạc|cáp sạc|sạc dự phòng|loa|chuột|bàn phím|màn hình|laptop|máy tính|máy tính bảng|ipad|macbook|iphone|samsung|điện thoại mới|mua điện thoại|thẻ nhớ|usb|ổ cứng|uniqlo|zara|h&m|muji|miniso|the gioi di dong|thế giới di động|điện máy xanh|fpt shop|cellphones|hasaki|guardian|watsons|coolmate|decathlon|biti's|bitis|vascara|juno|sale|săn sale|đồ linh tinh|đồ secondhand|đồ si|hoa|bó hoa|cây cảnh|chậu cây`},
 home:{id:'c4',re:/nha cua|hoa don|sinh hoat|dien nuoc|tien nha|bills?|\bnha\b/,w:`tiền điện|tiền nước|tiền điện nước|điện nước|tiền nhà|tiền trọ|tiền phòng|thuê nhà|thuê phòng|thuê trọ|nhà trọ|phòng trọ|trọ|tiền cọc nhà|đặt cọc|tiền mạng|mạng|internet|wifi|tiền wifi|tiền internet|truyền hình|truyền hình cáp|điện lực|evn|điện|cấp nước|hoá đơn|hoá đơn điện|hoá đơn nước|gas|bình gas|tiền gas|đổi gas|nước bình|bình nước 20l|tiền rác|rác|phí quản lý|phí chung cư|chung cư|phí dịch vụ|sửa nhà|sửa điện|sửa ống nước|sửa máy lạnh|sửa máy giặt|vệ sinh máy lạnh|thợ|thợ sửa|sơn nhà|xây nhà|giúp việc|dọn nhà|dọn phòng|chuyển nhà|chuyển trọ|giặt ủi|giặt sấy|giặt đồ|tiệm giặt|bóng đèn|ổ điện|khoá cửa|nội thất|vinhomes|bảo trì|rent|electricity|water bill|electric bill`},
 phone:{re:/dien thoai|vien thong|mang di dong|\bdata\b/,up:'home',w:`nạp thẻ|nạp điện thoại|nạp tiền điện thoại|thẻ điện thoại|thẻ cào|card điện thoại|cước điện thoại|cước|cước trả sau|gói cước|gói data|data|3g|4g|5g|sim|mua sim|viettel|vinaphone|mobifone|vietnamobile|vnpt|fpt telecom|đăng ký mạng|đăng ký 4g|tiền điện thoại`},
 fun:{id:'c5',re:/giai tri|vui choi|entertain|choi/,w:`xem phim|phim|vé phim|vé xem phim|coi phim|rạp phim|cgv|lotte cinema|bhd|galaxy|galaxy cinema|beta cinema|cinestar|bắp nước|game|nạp game|chơi game|steam|liên quân|pubg|free fire|genshin|roblox|valorant|playstation|nintendo|netflix|spotify|youtube|youtube premium|disney|apple music|icloud|google one|app store|google play|chatgpt|canva|vieon|fpt play|k+|karaoke|hát karaoke|bar|pub|club|beer club|quẩy|concert|liveshow|ca nhạc|nhạc kịch|vé concert|sự kiện|bowling|bida|bi da|billiards|net|quán net|tiệm net|đá bóng|đá banh|sân bóng|tiền sân|cầu lông|sân cầu lông|pickleball|tennis|bơi|đi bơi|vé bơi|hồ bơi|trượt băng|leo núi|cắm trại|dã ngoại|đi chơi|đi chơi với bạn|đi chơi tết|công viên|công viên nước|đầm sen|suối tiên|vinwonders|sở thú|bảo tàng|triển lãm|escape room|board game|boardgame|cà phê mèo|truyện|truyện tranh|manga|figure|mô hình|lego|photobooth|chụp ảnh|chụp hình|vé số|xổ số|vietlott|cá độ|hẹn hò|date|đi date|workshop|vẽ tranh|làm gốm|movie|movies|cinema`},
 travel:{re:/du lich|travel|nghi duong/,up:'fun',w:`du lịch|đi du lịch|tour|tour du lịch|vé máy bay|máy bay|vietjet|vietnam airlines|bamboo airways|khách sạn|homestay|resort|villa|airbnb|agoda|booking|traveloka|klook|đặt phòng|thuê khách sạn|phòng khách sạn|hành lý|hộ chiếu|passport|visa|vé tham quan|tham quan|cáp treo|đi biển|đi đà lạt|đi vũng tàu|đi sapa|đi phú quốc|đi đà nẵng|đi nha trang`},
 health:{id:'c6',re:/suc khoe|y te|thuoc|health|benh/,w:`thuốc|mua thuốc|tiền thuốc|thuốc tây|thuốc bắc|thuốc cảm|thuốc ho|thuốc đau đầu|nhà thuốc|hiệu thuốc|tiệm thuốc|pharmacity|long châu|an khang|khám|khám bệnh|khám sức khoẻ|khám răng|khám mắt|bệnh viện|viện phí|phòng khám|bác sĩ|nha khoa|nha sĩ|răng|nhổ răng|trám răng|niềng răng|cạo vôi răng|tẩy trắng răng|xét nghiệm|siêu âm|chụp x quang|tiêm|tiêm phòng|chích ngừa|vắc xin|vaccine|vitamin|thực phẩm chức năng|khẩu trang|băng gạc|bông băng|nước muối|nhỏ mắt|cắt kính|kính cận|kính áp tròng|bảo hiểm y tế|bhyt|gym|tập gym|đi gym|phòng gym|thẻ gym|yoga|tập yoga|pilates|zumba|pt|huấn luyện viên|whey|protein|massage|mát xa|xông hơi|vật lý trị liệu|châm cứu|tâm lý|que thử|bao cao su|dầu gió|cao dán|urgo|nằm viện|cấp cứu|mổ|phẫu thuật|medicine|pharmacy|doctor|dentist`},
 study:{id:'c7',re:/hoc tap|giao duc|\bhoc\b|sach vo|education|study/,w:`học|đi học|học phí|tiền học|đóng học phí|đóng tiền học|học thêm|khoá học|lớp học|học tiếng anh|tiếng anh|tiếng nhật|tiếng hàn|tiếng trung|ielts|toeic|toefl|hsk|topik|thi ielts|lệ phí thi|phí thi|gia sư|sách|mua sách|sách vở|giáo trình|sách giáo khoa|vở|tập vở|bút|bút chì|bút bi|thước|tẩy|cặp sách|văn phòng phẩm|photo|photocopy|in|in ấn|in tài liệu|in bài|đóng quyển|tài liệu|fahasa|nhà sách|phương nam|tiki sách|udemy|coursera|elsa|duolingo|học lái xe|bằng lái|thi bằng lái|học online|thư viện|đồ án|luận văn|khoá luận|tiền trường|quỹ lớp|đồng phục|máy tính casio|học đàn|học vẽ|học bơi|trung tâm`},
 beauty:{re:/lam dep|beauty|\btoc\b|\bspa\b/,up:'other',w:`cắt tóc|hớt tóc|gội đầu|làm tóc|uốn tóc|nhuộm tóc|duỗi tóc|phục hồi tóc|salon|tiệm tóc|barber|cạo râu|làm móng|sơn móng|nail|làm nail|nối mi|uốn mi|làm mi|spa|đi spa|facial|chăm sóc da|nặn mụn|triệt lông|waxing|phun môi|phun xăm|xăm|xăm hình|makeup|trang điểm|làm đẹp`},
 gift:{re:/qua tang|hieu hi|\bqua\b|cuoi hoi|gift|le tet/,up:'other',w:`quà|mua quà|quà tặng|quà sinh nhật|tặng quà|tặng|biếu|sinh nhật|đi sinh nhật|cưới|đám cưới|đi đám cưới|ăn cưới|mừng cưới|đi cưới|tiền mừng|phong bì|đám ma|đám tang|phúng điếu|phúng viếng|đám giỗ|giỗ|thôi nôi|đầy tháng|tân gia|mừng thọ|thăm bệnh|quà tết|lì xì cho|lì xì cháu|lì xì con|lì xì em|mừng tuổi|từ thiện|quyên góp|ủng hộ|công đức|cúng dường|tiền công đức|đi chùa|cúng|đồ cúng|vàng mã|nhang|hoa cúng`},
 family:{re:/gia dinh|cha me|nguoi than|family/,up:'other',w:`cho mẹ|cho ba|cho bố|cho má|cho em|cho con|cho cháu|cho vợ|cho chồng|cho bà|cho ông|gửi mẹ|gửi ba|gửi bố|gửi về nhà|biếu mẹ|biếu ba|biếu bố|biếu ông bà|phụ ba mẹ|đưa mẹ|đưa vợ|gửi ba mẹ|gửi bố mẹ|tiền tiêu vặt`},
 baby:{re:/con cai|\bbe\b|em be|tre em|baby|kids/,up:'other',w:`tã|bỉm|sữa bột|sữa cho bé|đồ chơi|đồ em bé|đồ trẻ em|mua đồ cho bé|đồ cho con|nhà trẻ|mẫu giáo|mầm non|tiền học con|xe đẩy|nôi|bình sữa|ăn dặm`},
 pet:{re:/thu cung|cho meo|\bpet\b|\bmeo\b/,up:'other',w:`thú cưng|hạt cho mèo|hạt mèo|hạt cho chó|pate mèo|cát mèo|cát vệ sinh|thức ăn cho mèo|thức ăn cho chó|thú y|khám cho mèo|khám cho chó|tắm cho chó|tắm mèo|spa thú cưng|mèo|chó|chuồng`},
 money:{re:/tai chinh|\bphi\b|ngan hang|bao hiem|tra no|no vay|finance|dau tu/,up:'other',w:`phí ngân hàng|phí chuyển khoản|phí chuyển tiền|phí thường niên|phí duy trì|phí sms|phí rút tiền|phí|lãi vay|trả lãi|trả góp|trả nợ|trả nợ ngân hàng|trả thẻ tín dụng|thanh toán thẻ tín dụng|thẻ tín dụng|bảo hiểm|bảo hiểm nhân thọ|đóng bảo hiểm|bảo hiểm xã hội|thuế|đóng thuế|thuế thu nhập|đầu tư|chứng khoán|cổ phiếu|mua vàng|vàng|gửi tiết kiệm|crypto|usdt|phạt|tiền phạt|nộp phạt|mất tiền|đánh rơi|hụi|đóng hụi|họ|quỹ|đóng quỹ|quỹ công ty|góp quỹ|công chứng|làm giấy tờ|lệ phí|căn cước|xin visa`},
 other:{id:'c8',re:/khac|linh tinh|other|misc/,w:`linh tinh|khác|chi tiêu khác|lặt vặt|việc vặt|tiền lẻ|nhà vệ sinh|wc|boa|tip|bo|thuốc lá|vape|hột quẹt|bật lửa|bốc vác|gửi hàng|gửi đồ|chuyển phát|giao hàng|viettel post|ghtk|ghn|j&t`},
 /* ----- thu nhập ----- */
 salary:{id:'i0',inc:1,re:/luong|salary|cong viec/,w:`lương|tiền lương|nhận lương|lương tháng|lương tháng 13|lãnh lương|lĩnh lương|ứng lương|tạm ứng lương|lương làm thêm|lương part time|lương ot|tiền công|tiền công nhật|tiền dạy|tiền dạy thêm|dạy thêm|thù lao|nhuận bút|freelance|job|tiền job|chạy job|lương dạy|phụ cấp|trợ cấp|lương hưu|tăng ca|làm thêm|part time|salary|paycheck|wages`},
 bonus:{id:'i1',inc:1,re:/thuong|bonus/,w:`thưởng|tiền thưởng|thưởng tết|thưởng tháng|thưởng nóng|thưởng kpi|lì xì|được lì xì|nhận lì xì|tiền lì xì|trúng thưởng|trúng số|trúng vé số|học bổng|nhận thưởng|hoa hồng bán hàng|tiền hoa hồng|giải thưởng|bonus|refund|cashback`},
 otherinc:{id:'i2',inc:1,re:/thu khac|khac|thu nhap|other/,w:`thu nhập|thu tiền|thu nợ|thu hồi|bán|bán đồ|bán đồ cũ|bán hàng|bán xe|bán điện thoại|bán laptop|bán áo|bán sách|thanh lý|thanh lý đồ|pass lại|pass đồ|hoàn tiền|hoàn tiền shopee|được hoàn tiền|refund|cashback|hoàn cọc|trả lại cọc|nhận lại tiền|nhận tiền|nhận chuyển khoản|nhận|được cho|được tặng|được thưởng|mẹ cho|ba cho|bố cho|má cho|bà cho|ông cho|anh cho|chị cho|cô cho|chú cho|dì cho|bác cho|cậu cho|vợ đưa|chồng đưa|mẹ gửi|ba gửi|bố gửi|mẹ chuyển|ba chuyển|bố chuyển|mẹ ck|ba ck|bố ck|nhà gửi|tiền mẹ cho|tiền ba cho|tiền tiêu vặt mẹ cho|lãi|tiền lãi|lãi tiết kiệm|lãi ngân hàng|cổ tức|tiền lời|lời|cho thuê|tiền cho thuê nhà|tiền thuê nhà khách trả|khách trả|khách ck|khách chuyển|bồi thường|đền bù|hoàn thuế|nhặt được|lượm được|rút tiết kiệm|chốt lời|bán cổ phiếu|bán vàng|tiền ship khách trả|được trả nợ`}};
/* tên riêng: viết hoa đúng kiểu khi thêm dấu / chuẩn hoá ghi chú */
const BRANDS={'phuc long':'Phúc Long','highlands':'Highlands','katinat':'Katinat','starbucks':'Starbucks','cong caphe':'Cộng Cà Phê','cong ca phe':'Cộng Cà Phê','the coffee house':'The Coffee House','tch':'The Coffee House','grab':'Grab','grabbike':'GrabBike','grabcar':'GrabCar','grabfood':'GrabFood','shopeefood':'ShopeeFood','befood':'beFood','shopee':'Shopee','lazada':'Lazada','tiki':'Tiki','tiktok':'TikTok','tiktok shop':'TikTok Shop','temu':'Temu','momo':'MoMo','zalopay':'ZaloPay','zalo pay':'ZaloPay','vnpay':'VNPay','xanh sm':'Xanh SM','gojek':'Gojek','be':'Be','circle k':'Circle K','gs25':'GS25','ministop':'Ministop','winmart':'WinMart','bach hoa xanh':'Bách Hoá Xanh','bhx':'Bách Hoá Xanh','coopmart':'Co.opmart','co.op mart':'Co.opmart','big c':'Big C','aeon':'AEON','lotte':'Lotte','lotte mart':'Lotte Mart','lotte cinema':'Lotte Cinema','cgv':'CGV','bhd':'BHD','galaxy':'Galaxy','netflix':'Netflix','spotify':'Spotify','youtube':'YouTube','youtube premium':'YouTube Premium','apple':'Apple','icloud':'iCloud','google':'Google','google one':'Google One','chatgpt':'ChatGPT','claude':'Claude','canva':'Canva','steam':'Steam','roblox':'Roblox','pubg':'PUBG','evn':'EVN','fpt':'FPT','viettel':'Viettel','vinaphone':'VinaPhone','mobifone':'MobiFone','vnpt':'VNPT','pharmacity':'Pharmacity','long chau':'Long Châu','guardian':'Guardian','watsons':'Watsons','hasaki':'Hasaki','fahasa':'Fahasa','kfc':'KFC','lotteria':'Lotteria','jollibee':'Jollibee','mcdonalds':"McDonald's",'mcdonald':"McDonald's",'popeyes':'Popeyes','pizza hut':'Pizza Hut','gong cha':'Gong Cha','koi':'KOI','toco':'ToCo','tocotoco':'ToCoToCo','mixue':'Mixue','phe la':'Phê La','ding tea':'Ding Tea','maycha':'Maycha','trung nguyen':'Trung Nguyên','uniqlo':'Uniqlo','zara':'Zara','muji':'Muji','miniso':'Miniso','iphone':'iPhone','ipad':'iPad','airpods':'AirPods','macbook':'MacBook','samsung':'Samsung','laptop':'laptop','vinfast':'VinFast','mai linh':'Mai Linh','vinasun':'Vinasun','vetc':'VETC','epass':'ePass','vietjet':'Vietjet','vietnam airlines':'Vietnam Airlines','agoda':'Agoda','traveloka':'Traveloka','booking':'Booking','klook':'Klook','the gioi di dong':'Thế Giới Di Động','tgdd':'Thế Giới Di Động','dien may xanh':'Điện Máy Xanh','dmx':'Điện Máy Xanh','cellphones':'CellphoneS','coolmate':'Coolmate','decathlon':'Decathlon','ielts':'IELTS','toeic':'TOEIC','duolingo':'Duolingo','udemy':'Udemy','da lat':'Đà Lạt','da nang':'Đà Nẵng','nha trang':'Nha Trang','vung tau':'Vũng Tàu','phu quoc':'Phú Quốc','sai gon':'Sài Gòn','ha noi':'Hà Nội','hue':'Huế','sapa':'Sa Pa','can tho':'Cần Thơ','hoi an':'Hội An','vinhomes':'Vinhomes','bida':'bida','vib':'VIB','vcb':'VCB','mb':'MB','acb':'ACB','tpbank':'TPBank','bidv':'BIDV','tcb':'TCB'};
/* viết tắt hay gặp */
const ABBR={cf:'cà phê',cfe:'cà phê',cafe:'cafe',caphe:'cà phê',ts:'trà sữa',bm:'bánh mì',đt:'điện thoại',dt:'điện thoại',sn:'sinh nhật',ks:'khách sạn',qa:'quần áo',mp:'mỹ phẩm',tt:'thanh toán',ny:'người yêu',xm:'xe máy',nv:'nhân viên',cty:'công ty',vsinh:'vệ sinh',vs:'vệ sinh',ăn:'ăn',tnuoc:'tiền nước',tdien:'tiền điện',nc:'nước',hđ:'hoá đơn',hd:'hoá đơn',bhyt:'bảo hiểm y tế',ntn:'như thế nào',lx:'lì xì',cv:'công việc',gd:'gia đình',gđ:'gia đình',sthi:'siêu thị',st:'siêu thị',tr:'trà',hp:'học phí',sgk:'sách giáo khoa',vpp:'văn phòng phẩm',mbay:'máy bay',tphcm:'TP.HCM',hn:'Hà Nội',sg:'Sài Gòn',đc:'được',dc:'được',ko:'không',k:'không',vk:'vợ',ck:'chuyển khoản'};
/* người thân, bạn bè: để phân biệt “mẹ cho 500k” (thu) và “cho mẹ 500k” (chi) */
const PERSONS=new Set('mẹ|má|mẹ yêu|ba|bố|cha|tía|ông|bà|anh|chị|em|cô|chú|bác|dì|cậu|mợ|thím|dượng|vợ|chồng|con|cháu|bé|bạn|sếp|khách|nhà|người yêu|ông bà|ba mẹ|bố mẹ|cha mẹ|anh hai|chị hai|bà ngoại|ông ngoại|bà nội|ông nội|công ty|shop|nội|ngoại|đồng nghiệp|crush|ny'.split('|'));

/* ===== 09c-accent.js ===== */
/* ===== v6: Thêm dấu cho chữ gõ không dấu =====
   Mỗi chữ có vài cách bỏ dấu; chọn chuỗi hợp nhau nhất (Viterbi) theo: chữ nào hay gặp, cặp nào hay đi với nhau, từ vựng chi tiêu,
   và quan trọng nhất là những ghi chú có dấu chính cậu từng gõ. Chạy ngay trên máy, không gửi đi đâu. */
/* bỏ dấu nhưng giữ nguyên số ký tự (để biết đoạn nào trong câu gốc) */
const DEAC={};'aàáảãạăằắẳẵặâầấẩẫậ|eèéẻẽẹêềếểễệ|iìíỉĩị|oòóỏõọôồốổỗộơờớởỡợ|uùúủũụưừứửữự|yỳýỷỹỵ|dđ'.split('|').forEach(g=>{for(const c of g)DEAC[c]=g[0]});
const nfc=s=>String(s??'').normalize('NFC');
const deac=s=>{let r='';for(const c of nfc(s).toLowerCase())r+=DEAC[c]||c;return r};
const hasDia=s=>{for(const c of nfc(s).toLowerCase())if(DEAC[c]&&DEAC[c]!==c)return true;return false};
/* “hóa”/“hoá”, “khỏe”/“khoẻ” là một */
const VPL={'óa':'oá','òa':'oà','ỏa':'oả','õa':'oã','ọa':'oạ','óe':'oé','òe':'oè','ỏe':'oẻ','õe':'oẽ','ọe':'oẹ','úy':'uý','ùy':'uỳ','ủy':'uỷ','ũy':'uỹ','ụy':'uỵ'};
const vnorm=w=>{const t=w.slice(-2);return VPL[t]?w.slice(0,-2)+VPL[t]:w};
let VIM=null,viWait=null;
/* dữ liệu thêm dấu (~180 KB) nằm ở file riêng, chỉ tải lúc rảnh để app mở nhanh */
function loadVi(){if(window.SO_VI||GAS||viWait||location.protocol==='file:')return viWait||Promise.resolve();return viWait=new Promise(r=>{const s=document.createElement('script');s.src='vi.js?v='+APPV.v;s.onload=()=>{r();if(typeof qRefresh==='function')qRefresh()};s.onerror=()=>{viWait=null;r()};document.head.appendChild(s)})}
/* Dữ liệu có hơn 6.000 chữ: lúc mở chỉ tách từng dòng, chữ nào cần tới mới bóc ra, nên máy yếu cũng không bị khựng */
function viModel(){if(VIM)return VIM;const D=window.SO_VI;if(!D){loadVi();return null}
  const cut=t=>{const M=new Map();for(const e of t.split(' ')){const i=e.indexOf(':');M.set(e.slice(0,i),e.slice(i+1))}return M},re=/([^\d:\s]+)(\d)/g,pairs=v=>{const L=[];let m;re.lastIndex=0;while((m=re.exec(v)))L.push([m[1],+m[2]]);return L};
  const S0=cut(D.S),B0=cut(D.B),V=new Map(),X=new Set();for(const w of D.P.split(' '))S0.set(w,[[w,0]]);
  // từ vựng chi tiêu: cặp chữ đi với nhau và danh sách cụm
  for(const k in ROLES)for(const p of ROLES[k].w.split('|')){X.add(p);const w=p.split(' ');for(let i=1;i<w.length;i++){let s=V.get(w[i-1]);if(!s)V.set(w[i-1],s=new Set());s.add(w[i])}}
  const S1={has:k=>S0.has(k),get:k=>{let v=S0.get(k);if(typeof v==='string')S0.set(k,v=pairs(v).map(([w,q])=>[w,(q-9)*.6]));return v}};
  const B1={get:k=>{let v=B0.get(k);if(v instanceof Map)return v;const s=V.get(k);if(v===undefined&&!s)return;v=new Map(v?pairs(v):[]);if(s)for(const b of s)v.set(b,Math.max(5,v.get(b)||0));B0.set(k,v);return v}};
  return VIM={S:S1,B:B1,X}}
/* cặp chữ và cả câu có dấu trong sổ của chính người dùng */
const viMine=()=>memo('viMine',()=>{const B=new Map(),W=new Map(),P=new Map();
  for(const t of S.transactions){const n=nfc(t.note).toLowerCase().trim();if(!n||!hasDia(n))continue;const L=n.match(/[^\W\d_]+|[à-ỹđ]+/gu)?n.split(/[^\p{L}]+/u).filter(Boolean).map(vnorm):[];
    for(const w of L)W.set(w,(W.get(w)||0)+1);for(let i=1;i<L.length;i++){const k=L[i-1]+' '+L[i];B.set(k,(B.get(k)||0)+1)}
    const b=deac(n).replace(/\s+/g,' ');const o=P.get(b);if(!o||o[1]<=(t.createdAt||0))P.set(b,[nfc(t.note).trim(),t.createdAt||0])}
  return{B,W,P}});
/* tên người hay gặp: “nam trả nợ” → “Nam trả nợ”, “cho lan mượn” → “cho Lan mượn”, “anh tuan” → “anh Tuấn” */
const NAMES='nam|lan|hùng|hương|linh|trang|tuấn|dũng|hạnh|hiền|hoàng|huy|khánh|kiên|lâm|long|mai|my|ngọc|nhung|phong|phúc|phương|quang|quỳnh|tâm|thảo|thuý|tiến|trâm|trung|tú|tùng|việt|vinh|vy|yến|bình|chi|cường|đạt|đức|duy|giang|châu|hiếu|loan|nhi|như|oanh|tài|thành|thắng|thịnh|trí|trúc|uyên|khoa|khôi|minh|hà|hải|vân|sơn|quân|thu|hoa|an|bảo|đông|hằng|hoà|ngân|nga|thư|toàn|thọ|tín|kiệt|nghĩa|nhân|phát|quyên|thy|tiên|trân|triết|tuyết|vũ';
const NAMEU=new Map();for(const x of NAMES.split('|')){const b=deac(x);if(!NAMEU.has(b))NAMEU.set(b,x)}
const NAMESET=new Set(NAMES.split('|'));
/* tên dễ lẫn với chữ thường (hai, an, thu, hoa…) thì chỉ nhận khi viết hoa hoặc đứng đúng chỗ */
const NAMEVAGUE=/^(hai|an|my|thu|hoa|ha|van|thanh|tien|chi|bao|dong|tin|nhan|phat|toan|quan|son|tai|binh|hoang|huong|nhu|tu|vu|nga|hoa|thinh|long|mai)$/;
const COUNTN={ly:'ly',cai:'cái',to:'tô',hop:'hộp',goi:'gói',nguoi:'người',phan:'phần',suat:'suất',dia:'đĩa',tui:'túi',bich:'bịch',thung:'thùng',cuon:'cuốn',quyen:'quyển',doi:'đôi',bo:'bộ',ve:'vé',lan:'lần',thang:'tháng',ngay:'ngày',tuan:'tuần',gio:'giờ',lit:'lít',mon:'món',cay:'cây',qua:'quả',trai:'trái',coc:'cốc',tach:'tách',vien:'viên',vi:'vỉ',mieng:'miếng',xien:'xiên',chiec:'chiếc',bua:'bữa',chen:'chén',noi:'nồi',lang:'lạng',ky:'ký',ki:'kí',chuc:'chục',bong:'bông',dem:'đêm',phong:'phòng',tiet:'tiết',buoi:'buổi',con:'con'};
const AFTERN={muon:'mượn',tra:'trả',no:'nợ',gui:'gửi',chuyen:'chuyển',dua:'đưa',ung:'ứng',thieu:'thiếu',vay:'vay',cho:'cho',mua:'mua'};
const NVERB=/^(tra|muon|vay|chuyen|ck|gui|cho|dua|no|ung|thieu|bank|ban)$/,NTITLE=/^(anh|chi|em|co|chu|bac|ban|di|cau|thay|sep|be)$/;
/* Trả về {text, alts, changed}: text = bản có dấu tốt nhất, alts = các cách hiểu khác còn hợp lý */
function accentize(src,max=3){src=nfc(src).replace(/\s+/g,' ').trim();const out={text:src,alts:[],changed:false};if(!src)return out;
  const M=viModel();if(!M)return out;const me=viMine();
  // ô chữ và ký tự ngăn cách
  const T=[];let dg=false;src.replace(/(\d[^\s]*)|(\p{L}+)|([^\p{L}\d]+)/gu,(m,d,w,s)=>{T.push(w?{w,l:w.toLowerCase(),af:dg}:{s:d||s});if(d)dg=true;else if(w||s.trim())dg=false;return m});
  const W=T.filter(x=>x.w);if(!W.length)return out;
  // tên riêng: gom trước (tối đa 4 chữ liền nhau), giữ nguyên hoa/thường chuẩn
  const lows=W.map(x=>deac(x.l));for(let i=0;i<W.length;i++)for(let n=Math.min(4,W.length-i);n>=1;n--){if(W[i].br)break;const k=lows.slice(i,i+n).join(' '),b=BRANDS[k];
    if(!b||W.slice(i,i+n).some(x=>hasDia(x.l))&&!hasDia(b))continue;if(n===1&&k==='be'&&W.length>1&&i>0&&!/^(di|book|dat|xe|bang)$/.test(lows[i-1]))continue;if(k==='hue'&&i===0)continue;
    const bw=b.split(' ');for(let j=0;j<n;j++){W[i+j].br=bw.length===n?bw[j]:j===0?b:''}break}
  const plain=!hasDia(src),allUp=src===src.toUpperCase();
  const isName=i=>{const b=lows[i],x=W[i];if(x.br!==undefined||!NAMEU.has(b))return false;const cap=!allUp&&i>0&&x.w[0]!==x.l[0];if(cap)return true;if(hasDia(x.l)&&!NAMESET.has(vnorm(x.l)))return false;
    const nx=lows[i+1],pv=lows[i-1];if(!i)return W.length>1&&NVERB.test(nx)&&!NTITLE.test(b)&&!(nx==='cho'&&/^(an|thu)$/.test(b));
    if(NTITLE.test(b)&&b!=='chi'||NAMEVAGUE.test(b))return false;return/^(cho|muon|vay|no|dua|ung|doi|voi|cua)$/.test(pv)&&(nx===undefined||NVERB.test(nx)||/^(voi|va|tien|an|di)$/.test(nx))};
  const cand=W.map((x,i)=>{if(x.br!==undefined)return[[x.br,0,x.br.toLowerCase()]];
    if(isName(i)){const nm=hasDia(x.l)||!plain?x.l:NAMEU.get(lows[i]);x.nm=1;return[[capFirst(nm),0,nm]]}
    if(!hasDia(x.l)){if(x.af&&COUNTN[x.l])return[[COUNTN[x.l],0,COUNTN[x.l]]];if(i&&(W[i-1].nm||i>1&&NTITLE.test(lows[i-2])&&NAMEU.has(lows[i-1])&&!NTITLE.test(lows[i-1]))&&AFTERN[x.l])return[[AFTERN[x.l],0,AFTERN[x.l]]]}
    const low=x.l;if(hasDia(low))return[[x.w,0,vnorm(low)]];
    if(ABBR[low]&&!M.S.has(low))return[[ABBR[low],0,ABBR[low].split(' ').pop()]];
    const L=M.S.get(low);if(!L)return[[x.w,0,low]];
    // đang gõ có dấu mà để trơn một chữ vốn là chữ thật (“ăn hai bát phở”) thì là cố ý, giữ nguyên
    const own=plain?0:L.some(c=>c[0]===low&&c[1]>-2.6)?5:1;
    return L.map(([w,q])=>{const mine=me.W.get(w)||0;return[w,q+(w===low?own:0)+(mine?Math.min(2.2,.6+Math.log1p(mine)*.5):0),w]})});
  const link=(a,b)=>{let s=0;const m=M.B.get(a);if(m){const p=m.get(b);if(p)s=p*1.05}const u=me.B.get(a+' '+b);return u?Math.max(s,4.5)+Math.min(1.5,Math.log1p(u)*.5):s};
  const n=cand.length,F=[],G=[],bk=[];
  for(let i=0;i<n;i++){F.push([]);bk.push([]);cand[i].forEach((c,j)=>{let b=-1e9,at=0;if(!i)b=0;else{const lastW=x=>x[2].split(' ').pop();cand[i-1].forEach((p,k)=>{const v=F[i-1][k]+link(lastW(p),c[2].split(' ')[0]);if(v>b){b=v;at=k}})}F[i][j]=b+c[1];bk[i][j]=at})}
  for(let i=n-1;i>=0;i--){G[i]=cand[i].map((c,j)=>{if(i===n-1)return 0;let b=-1e9;cand[i+1].forEach((p,k)=>{const v=G[i+1][k]+p[1]+link(c[2].split(' ').pop(),p[2].split(' ')[0]);if(v>b)b=v});return b})}
  const build=pick=>{let k=0,r='';for(const x of T){if(x.s!==undefined){r+=x.s;continue}const i=k++,c=cand[i][pick[i]][0];if(x.br!==undefined||x.nm){r+=c;continue}if(i&&NTITLE.test(lows[i-1])&&!/^(em|be)$/.test(lows[i-1])&&NAMESET.has(vnorm(c.toLowerCase()))&&!(k<W.length&&/^(quan|hang|doi|bo)$/.test(lows[k]))){r+=capFirst(c);continue}r+=x.w[0]!==x.l[0]&&x.w!==x.l.toUpperCase()?c.charAt(0).toUpperCase()+c.slice(1):c}return r.replace(/\s+/g,' ').trim()};
  // đi qua ô i với cách bỏ dấu j, phần còn lại chọn tốt nhất
  const via=(i,j)=>{const p=[];p[i]=j;for(let k=i;k>0;k--)p[k-1]=bk[k][p[k]];for(let k=i;k<n-1;k++){let b=-1e9,at=0;cand[k+1].forEach((c,q)=>{const v=G[k+1][q]+c[1]+link(cand[k][p[k]][2].split(' ').pop(),c[2].split(' ')[0]);if(v>b){b=v;at=q}});p[k+1]=at}return p};
  let top=-1e9,bi=0;cand[n-1].forEach((c,j)=>{if(F[n-1][j]>top){top=F[n-1][j];bi=j}});
  let best=build(via(n-1,bi));const seen=new Set([best.toLowerCase()]),A=[];
  for(let i=0;i<n;i++)cand[i].forEach((c,j)=>{const v=F[i][j]+G[i][j];if(v<top-4.2)return;const t=build(via(i,j));if(!seen.has(t.toLowerCase())){seen.add(t.toLowerCase());A.push([v,t])}});
  // chấm lại các phương án: trọn vẹn là một cụm chi tiêu quen thuộc thì hơn hẳn một chuỗi chữ rời rạc
  const lex=t=>{const w=t.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean).map(vnorm);if(!w.length)return 0;let c=0;for(let i=0;i<w.length;){let k=Math.min(4,w.length-i);while(k>0&&!M.X.has(w.slice(i,i+k).join(' ')))k--;if(k){c+=k;i+=k}else i++}return c/w.length*3+(M.X.has(w.join(' '))?1.2:0)};
  {const all=[[top,best],...A].map(([v,t])=>[v+lex(t),t]).sort((a,b)=>b[0]-a[0]);best=all[0][1];top=all[0][0];A.length=0;A.push(...all.slice(1))}
  // câu này cậu từng gõ có dấu rồi: dùng đúng như cũ
  const mineP=me.P.get(deac(src).replace(/\s+/g,' '));let text=best;
  if(mineP&&!hasDia(src)){text=mineP[0];if(text.toLowerCase()!==best.toLowerCase())A.push([top,best])}
  A.sort((a,b)=>b[0]-a[0]);out.text=text;out.alts=A.filter(x=>x[0]>top-3.4).map(x=>x[1]).filter(t=>t.toLowerCase()!==text.toLowerCase()).slice(0,max-1);out.changed=text!==src;out.gap=A.length?top-A[0][0]:9;return out}
const capFirst=s=>s&&!/^[a-z][A-Z]/.test(s)?s.charAt(0).toUpperCase()+s.slice(1):s;   // giữ “iPhone”, “beFood”

/* ===== 09d-money.js ===== */
/* ===== v6: Hiểu tiền kiểu Việt Nam =====
   45k · 1tr2 · 1,5 triệu · 2 xị rưỡi (250k) · 3 củ 5 (3,5tr) · 1 củ 2 (1,2tr) · 2 tỏi (2 tỷ) · 5 lít (500k) · 50 cành (50k) · trăm rưỡi · hai trăm năm mươi nghìn
   Cộng/nhân nhanh: 30k+15k · 25k x3. Phân biệt “2 chai nước 20k”, “3 củ khoai”, “2 lít xăng” là số lượng, không phải tiền. */
/* đơn vị (không dấu) → [hệ số, các cách viết có dấu chấp nhận, độ chắc] */
const MUNIT={k:[1e3,'k',3],ka:[1e3,'ka',2.6],nghin:[1e3,'nghìn nghin nghỉn',3],thousand:[1e3,'thousand',3],million:[1e6,'million',3],ngan:[1e3,'ngàn ngan',2.9],ngin:[1e3,'ngìn ngin',2.9],canh:[1e3,'cành',2.4],
 xi:[1e5,'xị xi',2.8],lit:[1e5,'lít lit',1.6],lop:[1e5,'lốp',1.2],cu:[1e6,'củ cu',2.8],chai:[1e6,'chai',1.6],trieu:[1e6,'triệu trieu trịu chiệu',3],chieu:[1e6,'chiệu',2],tr:[1e6,'tr',3],m:[1e6,'m',2.6],t:[1e6,'t',2.4],
 toi:[1e9,'tỏi toi',2.6],ty:[1e9,'tỷ ty',3],ti:[1e9,'tỉ ti',2.6],dong:[1,'đồng dong',3],d:[1,'đ d',3],vnd:[1,'vnd vnđ',3]};
/* sau đơn vị lóng mà là các chữ này thì đó là số lượng (3 củ khoai, 2 chai bia, 2 lít xăng) */
const MQTY={cu:/^(toi|hanh|khoai|san|gung|ca|cai|sen|dau|su|nghe|rieng|den|tu|mai|lac|nang|mi|he|ngai|tam|sac|kieu|cam)$/,chai:/^(nuoc|bia|ruou|dau|sua|coca|pepsi|sting|tra|tuong|mam|xit|lavie|aqua|aquafina|cola|nhua|soju|vang|toner|serum|nhot|cocacola|7up|giam|mat|thuoc|vitamin|strongbow)$/,lit:/^(xang|dau|sua|nuoc|bia|ruou|mat|tra|nhot|son)$/,canh:/^(chua|rau|ca|bi|kho|bun|hoa|dao|mai|ga)$/,xi:/^(dau|muoi)$/,toi:/^(ot|den|kho|bam|co)$/,lop:/^(xe)$/};
/* số đi trước các chữ này là số lượng */
const MCOUNT=/^(ly|coc|cai|chiec|to|bat|phan|suat|nguoi|dua|lon|hop|goi|kg|kgs|ky|ki|g|gr|gram|lang|qua|trai|ve|doi|bo|lan|thang|tuan|gio|h|tieng|phut|p|mon|con|cay|cuon|quyen|hu|tui|bich|loc|thung|vien|vi|mieng|lat|que|xien|o|cm|mm|km|m2|met|ngay|dem|nam|buoi|tiet|phong|ban|ghe|nguoi|khach|nhom|size|gb|tb|ml|l|w|bong|canh|noi|dia|chen|chau|bua|chuyen|vong|sao|inch|ban|cap|set|combo|pack|slot|ngan|tang|trang|to|la|dot|ky)$/;
/* số đi sau các chữ này là tên/thứ tự, không phải tiền (tháng 12, iphone 15, size 40, quận 7) */
const MLABEL=/^(thang|lop|quan|q|tang|tap|dot|buoi|tuan|chuong|vol|size|iphone|ip|ipad|samsung|galaxy|note|redmi|xiaomi|oppo|pro|ps|hem|win|windows|omega|ky|season|unit)$/;
const NWORD={mot:[1,'một mốt mot'],hai:[2,'hai'],ba:[3,'ba'],bon:[4,'bốn bon'],tu:[4,'tư tu'],nam:[5,'năm nam'],lam:[5,'lăm lam'],nham:[5,'nhăm nham'],sau:[6,'sáu sau'],bay:[7,'bảy bẩy bay'],tam:[8,'tám tam'],chin:[9,'chín chin']};
const mtoks=s=>{const L=nfc(s).toLowerCase(),n=deac(L),T=[];const re=/\d+(?:[.,]\d+)*|[a-z]+|[^\sa-z\d]/g;let m;while((m=re.exec(n))){const p=T[T.length-1];T.push({x:m[0],a:L.slice(m.index,m.index+m[0].length),i:m.index,e:m.index+m[0].length,d:/^\d/.test(m[0]),g:!!p&&p.e===m.index})}return T};
/* “45.000”, “1.500.000”, “1,5”, “1.5” */
function mlit(x,unit){if(/^\d{1,3}([.,]\d{3}){2,}$/.test(x)||/^\d{1,3}\.\d{3}$/.test(x)||(!unit&&/^\d{1,3},\d{3}$/.test(x)))return Number(x.replace(/[.,]/g,''));
  if(/^\d{1,3}(\.\d{3})+,\d+$/.test(x))return parseFloat(x.replace(/\./g,'').replace(',','.'));if(/^\d{1,3}(,\d{3})+\.\d+$/.test(x))return parseFloat(x.replace(/,/g,''));return parseFloat(x.replace(',','.'))}
const okAcc=(t,list)=>(' '+list+' ').includes(' '+vnorm(t.a)+' ');
function munit(T,j){const t=T[j];if(!t||t.d)return null;let u=MUNIT[t.x],k=t.x;
  if(!u){const m=t.x.match(/^(k|tr|nghin|ngan|trieu|ty|cu)(d|vnd|dong)$/);if(m){u=MUNIT[m[1]];k=m[1];return{k,m:u[0],s:u[2],n:j+1}}return null}
  if(!okAcc(t,u[1]))return null;
  if((k==='m'||k==='t'||k==='ka')&&!t.g)return null;           // “2 m”, “3 t” có thể là mét, tuổi…
  let s=u[2];if((k==='cu'||k==='toi'||k==='ti'||k==='xi')&&!hasDia(t.a))s-=.4;
  return{k,m:u[0],s,n:j+1}}
/* số viết bằng chữ: hai mươi lăm, mười hai, ba chục */
function mword(T,j){const w=(q,only)=>{const t=T[q];if(!t||t.d)return null;const N=NWORD[t.x];return N&&okAcc(t,N[1])?N[0]:null},is=(q,x,l)=>T[q]&&T[q].x===x&&okAcc(T[q],l);
  const ten=q=>is(q,'muoi','mười mươi muoi')||is(q,'chuc','chục chuc');
  if(is(j,'muoi','mười muoi')){const d=w(j+1);return d&&d<10?{v:10+d,n:j+2}:{v:10,n:j+1}}
  const a=w(j);if(a==null)return null;if(ten(j+1)){const d=is(j+1,'muoi','mười mươi muoi')?w(j+2):null;return d?{v:a*10+d,n:j+3}:{v:a*10,n:j+2,ch:1}}
  /* v7: nói tắt không có “mươi”: hai lăm nghìn (25k), bốn mốt ngàn (41k), hai lăm triệu; riêng với nghìn/ngàn thì chữ số nào cũng được: ba sáu nghìn (36k) */
  if(a>1){const b=w(j+1),t=T[j+1];if(b){const tail=is(j+1,'lam','lăm lam')||is(j+1,'nham','nhăm nham')||is(j+1,'mot','mốt')||is(j+1,'tu','tư'),u=munit(T,j+2);
    if(u&&(u.m===1e3||tail&&u.m===1e6)||!u&&tail&&(t.a==='lăm'||t.a==='nhăm'))return{v:a*10+b,n:j+2,cut:1}}}
  return{v:a,n:j+1,one:1}}
/* một biểu thức tiền bắt đầu từ ô j */
const MAPPROX=/^(may|vai|hang|ca|ngan|nghin|tram|chuc)$/;
function mexpr(T,j,depth=0){const t=T[j];if(!t)return null;let v,n,word=false,lit='';const end=q=>!T[q]||!/^[a-z\d]/.test(T[q].x),isR=q=>T[q]&&T[q].x==='ruoi'&&okAcc(T[q],'rưỡi rưởi ruỡi ruoi');
  if(t.d){lit=t.x;n=j+1;const u=munit(T,n);v=mlit(t.x,!!u&&u.m>1)}
  else if(t.x==='nua'&&okAcc(t,'nửa nua')){const u=munit(T,j+1);if(!u||u.m<1e5)return null;return{v:u.m/2,j,n:u.n,s:u.s,u:u.k}}
  else if(depth&&t.x==='khong'&&T[j+1]&&T[j+1].x==='tram'){const b=mword(T,T[j+2]&&/^(le|linh)$/.test(T[j+2].x)?j+3:j+2),u=b&&munit(T,b.n);return u&&u.m===1e3?{v:b.v*1e3,j,n:u.n,s:3,u:u.k}:null}   // một triệu không trăm năm mươi nghìn
  else{const w=mword(T,j);
    if(w){v=w.v;n=w.n;word=true;const tr=T[n]&&T[n].x==='tram'&&okAcc(T[n],'trăm tram');if(!tr&&!munit(T,n)&&!w.ch){   // số đọc bằng chữ mà không có đơn vị: “cà phê hai mươi lăm”, “phở bốn lăm”
        const nx=T[n],pv=T[j-1];if(depth||v<10||nx&&!nx.d&&MCOUNT.test(nx.x)||pv&&!pv.d&&MLABEL.test(pv.x)||(v===10||w.cut)&&!end(n))return null;return{v:v*1e3,j,n,s:1.5,bare:1,raw:v}}if(w.ch&&!munit(T,n)&&!tr){return depth?null:{v:v*1e3,j,n,s:1.7,u:'chuc'}}}
    else{const u=munit(T,j),tr=t.x==='tram'&&okAcc(t,'trăm tram');                                   // “triệu rưỡi”, “trăm rưỡi”, “củ rưỡi”
      if(t.a==='chục'&&isR(j+1))return{v:15e3,j,n:j+2,s:2,u:'chuc'};if(tr&&isR(j+1))return{v:15e4,j,n:j+2,s:2.6,u:'tram'};if(tr&&munit(T,j+1)&&munit(T,j+1).m===1e3&&j===0)return{v:1e5,j,n:j+2,s:2.4,u:'tram'};
      if(u&&u.m>=1e3&&isR(j+1))return{v:u.m*1.5,j,n:j+2,s:2.6,u:u.k};
      const ap=T[j-1]&&(T[j-1].d||MAPPROX.test(T[j-1].x)),b=!ap&&!depth?mword(T,j+1):null;
      if(tr&&t.a==='trăm'&&b&&(b.one&&(end(b.n)||munit(T,b.n))||b.v>=10&&(munit(T,b.n)||b.ch&&end(b.n)))){const k=munit(T,b.n);return{v:(100+(b.one?b.v*10:b.v))*(k&&k.m>1?k.m:1e3),j,n:k?k.n:b.n,s:2.4,u:'tram'}}   // “trăm hai” = 120k
      if(u&&u.m===1e6&&/^(triệu|củ)$/.test(t.a)&&b&&b.one&&end(b.n))return{v:1e6+b.v*1e5,j,n:b.n,s:2.4,u:u.k};return null}}   // “triệu hai” = 1,2 triệu
  if(t.d&&T[n]&&T[n].x==='chuc'&&okAcc(T[n],'chục chuc')&&v<100){v*=10;n++;if(!munit(T,n))return depth?null:{v:v*1e3,j,n,s:1.7,u:'chuc'}}
  // hàng trăm: 2 trăm, hai trăm rưỡi, 2 trăm 5, hai trăm năm mươi (nghìn / triệu)
  if(T[n]&&T[n].x==='tram'&&okAcc(T[n],'trăm tram')&&v<10){v*=100;n++;
    if(isR(n)){v+=50;n++}else{let z=n;const le=T[z]&&/^(le|linh)$/.test(T[z].x);if(le)z++;const b=T[z]&&(T[z].d&&/^\d{1,2}$/.test(T[z].x)?{v:+T[z].x,n:z+1}:mword(T,z));
      if(b&&b.v<100&&!(T[b.n]&&!T[b.n].d&&MCOUNT.test(T[b.n].x)&&!munit(T,b.n))&&!(b.one&&T[b.n]&&!munit(T,b.n)&&/^[a-z]/.test(T[b.n].x))){v+=b.v<10&&!le?b.v*10:b.v;n=b.n}}
    const u=munit(T,n);if(u&&u.m>1){const r={v:v*u.m,j,n:u.n,s:3,u:u.k};if(isR(r.n)){r.v+=u.m/2;r.n++}return r}return{v:v*1e3,j,n:u?u.n:n,s:2.7,u:'tram'}}
  if(t.d&&isR(n)&&/^[1-9]00$/.test(lit))return{v:(v+50)*1e3,j,n:n+1,s:2.6,u:'tram'};   // “300 rưỡi”
  const u=munit(T,n);
  if(!u){if(word)return null;                                                                      // số trơn
    const nx=T[n],pv=T[j-1];let s=v>=1e4||/[.,]\d{3}/.test(lit)?2.5:v>=1000?2:1.5;
    if(nx&&nx.g&&!nx.d&&/^[a-z]/.test(nx.x)&&!MCOUNT.test(nx.x)&&!(nx.x==='x'&&T[n+1]&&T[n+1].d))return{bad:1,n:j+1};               // 7up, 3ce…
    if(nx&&nx.g&&nx.x==='%')return{bad:1,n:n+1};if(nx&&nx.x===':'&&nx.g&&T[n+1]&&T[n+1].d)return{bad:1,n:n+2};
    if(nx&&!nx.d&&MCOUNT.test(nx.x)&&!(nx.x==='to'&&nx.a==='to')&&s<2.5)s=.3;
    if(pv&&!pv.d&&(v<1000&&(MLABEL.test(pv.x)||pv.x==='lan'&&v<10&&okAcc(pv,'lần lan')||pv.g&&/^[a-z]$/.test(pv.x))||pv.x==='nam'&&v>1980&&v<2100))s=.25;if(/^0\d{8,}/.test(lit)||v>1e12)return{bad:1,n:j+1};
    if(s>1&&s<2)s+=j===T.length-1?.35:j===0?.15:0;
    return v>0?{v:v<1000?v*1e3:v,j,n,s,bare:1,raw:v}:null}
  if(u.m===1&&v<1000){if(u.k==='d'&&!T[n].g)return{v:v*1e3,j,n:n,s:1.5,bare:1,raw:v};return{v:v*1e3,j,n:u.n,s:2,u:u.k}}
  const nx=T[u.n];if(MQTY[u.k]&&nx&&MQTY[u.k].test(nx.x))return{bad:1,n:u.n};
  if(u.k==='canh'&&!hasDia(T[n].a))return{bad:1,n:u.n};
  let val=v*u.m,e=u.n,s=u.s;const weak=u.k==='chai'||u.k==='lit'||u.k==='lop';
  if(isR(e)){val+=u.m/2;e++;s=Math.max(s,2.7)}
  else if(u.m>1){const q=T[e];let z=e;if(q&&/^(le|linh|va)$/.test(q.x)&&T[e+1])z=e+1;const r=T[z];
    const nest=!weak&&r&&(r.d||NWORD[r.x]||r.x==='khong')?mexpr(T,z,depth+1):null;
    if(nest&&!nest.bare&&!nest.bad&&nest.v<u.m&&nest.u&&nest.u!=='d'&&u.m>=1e6){val+=nest.v;e=nest.n}
    else if(z===e&&r&&r.d&&/^\d{1,3}$/.test(r.x)&&!munit(T,e+1)&&(r.g||u.m>=1e5||u.k==='nghin'||u.k==='ngan')){const af=T[e+1];
      if(!(af&&((!af.d&&MCOUNT.test(af.x))||/^[\/:%-]$/.test(af.x)&&T[e+2]&&T[e+2].d))){val+=+r.x/Math.pow(10,r.x.length)*u.m;e++;s=Math.max(s,2.7)}}
    else if(z===e&&r&&r.d&&/^\d{4,6}$/.test(r.x)&&+r.x<u.m){val+=+r.x;e++}
    else if(z===e&&r&&!r.d&&u.m>=1e5){const w=mword(T,e);if(w&&w.one&&(e===T.length-1||!/^[a-z\d]/.test(T[w.n].x))){val+=w.v*u.m/10;e=w.n}}}
  if(T[e]&&(T[e].x==='d'||T[e].x==='vnd'||T[e].x==='dong'&&okAcc(T[e],'đồng dong')))e++;
  return{v:Math.round(val),j,n:e,s,u:u.k,weak}}
/* tìm mọi số tiền trong câu; trả về danh sách có vị trí, đã gộp phép cộng/nhân */
function moneyScan(str){const T=mtoks(str),R=[];for(let j=0;j<T.length;){const t=T[j];if(!t.d&&!/^[a-z]/.test(t.x)){j++;continue}
    if(t.d&&T[j+1]&&T[j+1].g&&T[j+1].x==='h'){j+=T[j+2]&&T[j+2].d&&T[j+2].g?3:2;continue}
    const r=mexpr(T,j);if(!r){j++;continue}if(!r.bad)R.push(r);j=Math.max(r.n,j+1)}
  // 3x15k · 15k x3 · 30k+15k
  const isX=t=>t&&(t.x==='x'||t.x==='*'||t.x==='×');
  for(let i=0;i<R.length;i++){const a=R[i],b=R[i+1],mid=b&&b.j===a.n+1?T[a.n]:null;if(!mid)continue;
    if(isX(mid)){const q=a.bare&&a.raw<100&&!b.bare?[b,a]:b.bare&&b.raw<100?[a,b]:null;if(q){R.splice(i,2,{v:Math.round(q[0].v*q[1].raw),j:a.j,n:b.n,s:Math.max(q[0].s,2.6),u:'x'});i--;continue}}
    if(mid.x==='+'){R.splice(i,2,{v:a.v+b.v,j:a.j,n:b.n,s:Math.max(a.s,b.s),u:'+',bare:a.bare&&b.bare});i--}}
  return R.map(r=>({v:r.v,s:r.s,u:r.u||'',bare:!!r.bare,raw:r.raw,weak:!!r.weak,i:T[r.j].i,e:T[r.n-1].e}))}
/* số tiền hợp lý nhất trong câu */
function moneyBest(str){const L=moneyScan(str);if(!L.length)return null;let b=L[0];for(const c of L)if(c.s>b.s+.001||(Math.abs(c.s-b.s)<.001&&c.bare&&b.bare&&c.v>b.v))b=c;return b.s<.5&&L.length===1&&b.s<.28?null:b}
/* ô nhập tiền trong form: cả ô phải là một số tiền. Số trơn giữ nguyên là đồng. Sai → NaN */
function moneyField(s){s=nfc(s).replace(/₫/g,' ').trim();if(!s)return 0;const T=mtoks(s);if(T.length===1&&T[0].d)return Math.round(mlit(T[0].x,false));
  const L=moneyScan(s);if(L.length===1&&L[0].i===T[0].i&&L[0].e===T[T.length-1].e)return L[0].bare&&L[0].raw!=null?Math.round(L[0].raw):L[0].v;return NaN}

/* ===== 09e-brain.js ===== */
/* ===== v6: Bộ não của ô nhập nhanh =====
   Câu gõ → tách ngày, ví, số tiền → thêm dấu cho phần còn lại → đoán thu/chi và danh mục từ 3 nguồn:
   (1) thói quen của chính cậu: cùng nội dung + số tiền gần nhau thì đi theo lần trước, (2) những lần cậu sửa lại, (3) từ vựng chung.
   Tất cả chạy trên máy. */

/* ---- câu có thể đang gõ dở: cắt từng phần nhưng giữ vị trí để biết còn lại gì làm ghi chú ---- */
function Cutter(str){const s=nfc(str).replace(/[\t\u00a0]/g,' '),n=deac(s),m=new Array(s.length).fill(0);
  return{s,n,m,low:s.toLowerCase(),cut(a,b,k=1){for(let i=a;i<b;i++)m[i]=k},get view(){let r='';for(let i=0;i<n.length;i++)r+=m[i]===2?'$':m[i]?' ':n[i];return r},rest(){let r='';for(let i=0;i<s.length;i++)r+=m[i]?' ':s[i];return r.replace(/\s+/g,' ').trim()}}}
const okYMD=(y,m,d)=>{const t=new Date(y,m-1,d);return t.getFullYear()===y&&t.getMonth()===m-1&&t.getDate()===d};
const dayOff=k=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-k);return ymd(d)};
const VNUM={mot:1,hai:2,ba:3,bon:4,tu:4,nam:5,sau:6,bay:7};
/* ---- ngày: hôm qua, tối qua, 3 hôm trước, thứ 6 tuần trước, 24/12, ngày 5, 5 tháng 12 ---- */
function takeDate(C){const v=C.view,acc=hasDia(C.s);let m;
  const near=(d,mo,y)=>{const now=new Date();let yy=y||now.getFullYear();if(yy<100)yy+=2000;if(!okYMD(yy,mo,d))return '';let k=`${yy}-${pad(mo)}-${pad(d)}`;if(!y&&k>dayOff(-7)&&okYMD(yy-1,mo,d))k=`${yy-1}-${pad(mo)}-${pad(d)}`;return k};
  const at=(re,g=2)=>{const x=re.exec(v);if(!x)return null;let a=x.index;for(let i=1;i<g;i++)a+=(x[i]||'').length;x.a=a;x.b=x.index+x[0].length;return x};
  if((m=at(/(^|[^\d.,\/-])((?:ngay\s*)?(\d{1,2})\s?[\/-]\s?(\d{1,2})(?:\s?[\/-]\s?(\d{4}|\d{2}))?)(?![\d.,]*\s*(?:k|tr|trieu|nghin|ngan|cu|xi|ty|d)(?![a-z]))(?![\d\/])/))){const d=near(+m[3],+m[4],m[5]?+m[5]:0);if(d){C.cut(m.a,m.b);return d}}
  if((m=at(/(^|[^a-z0-9])((?:ngay|mung|mong)\s+(\d{1,2})(?:\s*thang\s*(\d{1,2}))?(?:\s*(?:nam)?\s*(20\d\d))?)(?!\s*(?:k|tr|trieu|nghin|ngan|cu|xi)(?![a-z]))(?![a-z0-9])/))||(m=at(/(^|[^a-z0-9])((\d{1,2})\s+thang\s+(\d{1,2})(?:\s*(?:nam)?\s*(20\d\d))?)(?!\s*(?:k|tr|trieu|nghin|ngan|cu|xi)(?![a-z]))(?![a-z0-9])/))){
    const t=new Date();let d='';if(m[4])d=near(+m[3],+m[4],m[5]?+m[5]:0);else{let y=t.getFullYear(),mo=t.getMonth()+1;if(+m[3]>t.getDate()){mo--;if(!mo){mo=12;y--}}if(okYMD(y,mo,+m[3]))d=`${y}-${pad(mo)}-${pad(+m[3])}`}if(d){C.cut(m.a,m.b);return d}}
  if((m=at(/(^|[^a-z0-9])((\d{1,2}|mot|hai|ba|bon|nam|sau|bay)\s+(?:ngay|hom|bua)\s+truoc)(?![a-z])/))){C.cut(m.a,m.b);return dayOff(+m[3]||VNUM[m[3]]||1)}
  if((m=at(/(^|[^a-z0-9])((?:hom|bua)\s+kia)(?![a-z])/))){C.cut(m.a,m.b);return dayOff(2)}
  if((m=at(/(^|[^a-z0-9])(yesterday|today)(?![a-z])/))){C.cut(m.a,m.b);return dayOff(m[2]==='today'?0:1)}
  if((m=at(/(^|[^a-z0-9])((?:hom|bua|hqua)(?:\s+qua)?)(?![a-z])/))&&/qua/.test(m[2])){C.cut(m.a,m.b);return dayOff(1)}
  if((m=at(/(^|[^a-z0-9])((sang|trua|chieu|toi|dem|khuya)\s+(qua|nay))(?![a-z])/))&&/(qua|nay)$/.test(C.low.slice(m.a,m.b))){const an=/(^|[^a-z])(an|com|bua)\s*$/.test(v.slice(0,m.a));C.cut(an?m.b-3:m.a,m.b);return dayOff(m[4]==='qua'?1:0)}
  if((m=at(/(^|[^a-z0-9])((?:hom|bua)\s+nay)(?![a-z])/))){C.cut(m.a,m.b);return dayOff(0)}
  if((m=at(/(^|[^a-z0-9])((?:thu\s*([2-7])|thu\s+(hai|ba|tu|nam|sau|bay)|t([2-7])|(chu\s+nhat|cn))(?:\s+(tuan\s+(?:truoc|roi|nay)|vua\s+roi|roi|truoc))?)(?![a-z0-9])(?!\s*(?:k|tr|trieu|nghin|ngan|cu|xi|chai|ty)(?![a-z]))/))){
    const w=C.low.slice(m.a,m.b),wd=m[6]?0:(+m[3]||+m[5]||{hai:2,ba:3,tu:4,nam:5,sau:6,bay:7}[m[4]])-1,isThu=/^thu/.test(m[2]);
    if(!(isThu&&hasDia(w)&&!/^thứ/.test(w))&&!(isThu&&/^thu/.test(w)&&(acc||m[4]&&!m[7]&&!/^(hai|bay)$/.test(m[4])))){const now=new Date().getDay();let k=(now-wd+7)%7;if(/tuan\s+truoc|tuan\s+roi/.test(m[7]||'')){const back=(now+6)%7;k=back+7-((wd+6)%7)}else if(m[7]&&/^(roi|vua|truoc)/.test(m[7])&&!k)k=7;C.cut(m.a,m.b);return dayOff(k)}}
  if((m=at(/(^|[^a-z0-9])(tuan\s+(?:truoc|roi))(?![a-z])/))){C.cut(m.a,m.b);return dayOff(7)}
  if((m=at(/(^|[^a-z0-9])(dau\s+thang)(?![a-z]|\s+(?:truoc|sau))/))){C.cut(m.a,m.b);return today().slice(0,8)+'01'}
  return ''}
/* ---- ví: “phở 45k momo”, “… tiền mặt”, “… ck”, hoặc gõ tên ví ---- */
const PERSU=new Set([...PERSONS].map(deac));
const walBy=re=>{const w=wals().find(x=>re.test(deac(x.name)));return w?w.id:''};
function takeWallet(C){const v=C.view;const hit=(re,id)=>{if(!id)return '';const m=re.exec(v);if(!m)return '';const a=m.index+m[1].length,b=m.index+m[0].length,left=(v.slice(0,a)+v.slice(b)).replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();if(left.replace(/ /g,'').length<2)return '';if(PERSU.has(left)||NAMEU.has(left))return id;C.cut(a,b);return id};   // “mẹ ck 2tr”: giữ chữ ck để hiểu là mẹ chuyển
  for(const w of wals()){const n=deac(w.name).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();if(n.length<3||/^(tien mat|the ngan hang|vi dien tu)$/.test(n))continue;const r=hit(new RegExp('(^|[^a-z0-9])(?:(?:bang|qua|tu)\\s+)?(?:vi\\s+)?'+n.replace(/ /g,'\\s+')+'(?![a-z0-9])'),w.id);if(r)return r}
  const bank=()=>walBy(/ngan hang|bank|\bthe\b|\batm\b|tai khoan|\btk\b/),ew=re=>walBy(re)||walBy(/dien tu|e-?wallet/);
  return hit(/(^|[^a-z0-9])(?:(?:bang|tra)\s+)?(?:tien\s+mat|tm|cash)(?![a-z0-9])/,walBy(/tien mat|cash/))||hit(/(^|[^a-z0-9])(?:(?:bang|qua|quet)\s+)?(?:the\s+tin\s+dung|credit)(?![a-z0-9])/,walBy(/tin dung|credit/))
    ||hit(/(^|[^a-z0-9])(?:(?:bang|qua|tra|vi)\s+)?momo(?![a-z0-9])/,ew(/momo/))||hit(/(^|[^a-z0-9])(?:(?:bang|qua|tra|vi)\s+)?(?:zalo\s?pay)(?![a-z0-9])/,ew(/zalo/))||hit(/(^|[^a-z0-9])(?:(?:bang|qua|tra|vi)\s+)?(?:shopee\s?pay|spay|vnpay|vi\s+dien\s+tu)(?![a-z0-9])/,ew(/shopee|vnpay/))
    ||hit(/([^a-z0-9])(?:ck|chuyen\s+khoan|banking|(?:quet|ca|bang|qua)\s+the|(?:quet\s+)?qr)\s*$/,bank())||hit(/([^a-z0-9])(?:ck|chuyen\s+khoan|banking|(?:quet|ca|bang|qua)\s+the|(?:quet\s+)?qr)(?=[\s$]*$)/,bank())}

/* ---- từ vựng: nhóm nghĩa → danh mục đang có của người dùng ---- */
let LEXM=null;
function lexMap(){if(LEXM)return LEXM;const A=new Map(),U=new Map();for(const r in ROLES)for(const p of ROLES[r].w.split('|')){const a=p.split(' ').map(vnorm).join(' '),u=deac(a);A.set(a,(A.get(a)||[]).concat(r));if(u!==a)U.set(u,(U.get(u)||[]).concat(r))}return LEXM={A,U}}
const GENERIC=new Map(Object.entries({'mua':.35,'mua đồ':.6,'order':.35,'ship':.4,'đặt hàng':.4,'đơn hàng':.6,'nước':.7,'học':.9,'in':.5,'phí':.5,'họ':.2,'quỹ':.7,'me':.3,'thơm':.3,'nhãn':.4,'vải':.4,'dâu':.6,'lòng':.4,'hoa':.7,'đường':.5,'cá':.8,'bò':.8,'tặng':.8,'học bơi':.8,'sale':.3,'bar':.7,'net':.7,'job':.8,'nhận':.8,'bán':.8,'khác':.4,'tip':.6,'bo':.4,'mổ':.5,'vẽ tranh':.8,'trọ':.9,'mạng':.8,'điện':.8,'cước':.8,'chó':.6,'mèo':.7,'giỗ':.8,'cưới':.9,'quà':.9,'thợ':.7,'rau':.9,'canh':.6,'hấp':.4,'luộc':.4,'xào':.4,'màn hình':.8,'đèn':.7,'thảm':.7,'gương':.7,'kệ':.6,'kính':.7,'loa':.7,'phấn':.6,'cho con':.4,'cho mẹ':.4,'cho ba':.4,'cho bố':.4,'cho má':.4,'cho bé':.35,'cho em':.4,'cho vợ':.4,'cho chồng':.4,'cho cháu':.4,'cho ông':.4,'cho bà':.4}));
const vwords=s=>nfc(s).toLowerCase().split(/[^\p{L}\d.&+']+/u).filter(Boolean).map(vnorm);
/* điểm từng nhóm nghĩa trong câu; cụm càng dài càng chắc */
function roleHits(w,acc=true){const L=lexMap(),H={};const add=(r,s)=>{H[r]=(H[r]||0)+s};
  for(let i=0;i<w.length;){let k=Math.min(4,w.length-i),f=null;for(;k>0;k--){const p=w.slice(i,i+k).join(' ');f=L.A.get(p);if(f){const g=GENERIC.get(p),s=(g||1)*[0,1,1.75,2.4,3][k]*(1-Math.min(.3,i*.05));f.forEach(r=>add(r,s));break}const plain=!w.slice(i,i+k).some(hasDia);if(plain&&!acc&&(f=L.U.get(p))){f.forEach(r=>add(r,[0,.6,1.3,2,2.6][k]));break}}
    i+=k||1}return H}
/* danh mục của người dùng ứng với một nhóm nghĩa (người dùng có thể đã đổi tên, thêm, xoá danh mục) */
function roleCat(r){return memo('rc'+r,()=>{const R=ROLES[r],type=R.inc?'income':'expense',L=cats(type);if(!L.length)return '';
  const own=R.id&&L.find(c=>c.id===R.id);if(own&&R.re.test(deac(own.name)))return own.id;
  const by=L.filter(c=>R.re.test(deac(c.name)));if(by.length)return(by.find(c=>!/^(c|i)\d$/.test(c.id))||by[0]).id;
  if(own&&!Object.values(ROLES).some(x=>x!==R&&!x.inc===!R.inc&&x.re.test(deac(own.name))))return own.id;
  if(R.up)return roleCat(R.up);const o=L.find(c=>/khac|other/.test(deac(c.name)));return o?o.id:''})}
/* tên danh mục người dùng tự đặt cũng là từ khoá */
const nameCats=()=>memo('ncat',()=>cats().map(c=>({id:c.id,type:c.type,k:deac(c.name).split(/[^a-z0-9]+/).filter(x=>x.length>1&&!/^(khac|thu|chi|va|cac|do)$/.test(x)),full:deac(c.name).split('/').map(x=>x.trim()).filter(x=>x.length>2)})));

/* ---- dấu hiệu thu / chi trong câu (đã có dấu) ---- */
const PP='(?:ông bà|ba mẹ|bố mẹ|cha mẹ|bà ngoại|ông ngoại|bà nội|ông nội|người yêu|bạn trai|bạn gái|công ty|đồng nghiệp|mẹ|má|ba|bố|cha|tía|ông|bà|anh|chị|em|cô|chú|bác|dì|cậu|mợ|thím|dượng|vợ|chồng|con|cháu|bạn|sếp|khách|nhà|shop|crush|nội|ngoại)';
const RX=(()=>{const X=`(?:${PP}(?: (?!cho|gửi|chuyển|trả|đưa|ck|mượn|vay|nợ|mua|ăn|uống|đi|làm|bán|nhận|đóng|nạp|sửa|khám|học)[\\p{L}]+)?|${NAMES})`,W=(p,f='u')=>new RegExp(p,f);return{
  give:W(`^ (?:tiền |được )?${X} (?:cho|chuyển khoản|chuyển|ck|bank|bắn|đưa|thưởng|lì xì|mừng(?= (?:cưới|đám|sinh nhật|tuổi|tân gia|đầy tháng|thôi nôi|tốt nghiệp))|bù|gửi|trả lại|trả nợ|trả|hoàn)(?= )(?! (?:xe|đồ|hàng|quà) )`),giveTo:W(`^ (?:tiền )?${X} (?:cho|gửi|chuyển|đưa) (?:${PP}) `),payEnd:W(` ${X} (?:trả|ck|chuyển|gửi|cho) $`),
  toP:W(` (?:cho|biếu|tặng|gửi|đưa|mừng|chuyển cho|ck cho|bank cho|gửi cho|đưa cho|chuyển tiền cho|gửi tiền cho|gửi về cho|gửi tiền về|gửi về) (?:tiền )?(?:${PP}|${NAMES}) `),send:/ (?:chuyển|ck|gửi|bank|chuyển khoản) (?:tiền |khoản )?(?:cho|về|mẹ|ba|bố|má|nhà) /,
  firstExp:/^ (?:mua|trả|đóng|nạp|ăn|uống|đổ|thuê|sửa|đặt|order|ship|cho|tặng|biếu|mừng|cúng|nộp|góp|rửa|thay|cắt|khám|xem|chơi|nhậu|mất|phạt|cọc|bị|gửi xe|giữ xe|đi|chi|tiền điện|tiền nước|tiền nhà|tiền trọ|tiền phòng|tiền học|tiền ăn|tiền xăng|tiền mạng|tip|boa|bao|khao|mời|đãi|quyên góp|ủng hộ|bơm|vá|in|photo|học|tập|giặt|dọn|làm tóc|làm móng|làm nail) /}})();
function typeCue(w){const s=' '+w.join(' ')+' ',T=(re,v,k)=>{if(re.test(s))R[k]+=v},R={i:0,e:.6};
  if(RX.giveTo.test(s)&&!/ (?:cho|gửi|chuyển|đưa) (?:con|em|mình|tớ|tôi|tui|cháu) /.test(s))R.e+=1.2;else if(RX.give.test(s))R.i+=3;else if(RX.payEnd.test(s)&&!/^ (?:mua|trả|cho) /.test(s))R.i+=2;
  if(/ lương /.test(s)){if(/ (?:trả|phát|chi|đóng|gửi) lương | lương (?:cho|nhân viên|giúp việc|thợ|osin|bảo vệ|tạp vụ) /.test(s)&&!/công ty trả|sếp trả/.test(s))R.e+=3.4;else R.i+=3}
  if(/ thưởng /.test(s)){if(/ thưởng (?:cho|em|con|cháu|nhân viên|bé|nóng cho) /.test(s)&&!/^ (?:sếp|công ty|mẹ|ba|bố) /.test(s))R.e+=2.6;else R.i+=2.6}
  if(/ bán /.test(s)&&!/ (?:quán|chỗ|tiệm|người|mua) bán /.test(s))R.i+=/^ (?:tiền )?bán | (?:đã|mới|vừa) bán /.test(s)?3.2:2.2;
  if(/ nhận /.test(s))R[/ nhận (?:hàng|phòng|xe|đồ|đơn) /.test(s)?'e':'i']+=2.4;
  T(/ được (?:cho|tặng|hoàn|trả|thưởng|lì xì|chuyển|mẹ|ba|bố|sếp|bù|đền|chia|tiền) /,3,'i');
  if(/ hoàn (?:tiền|cọc|lại|thuế|trả) | refund | cashback | trả lại cọc | đền bù | bồi thường /.test(s))R[/ hoàn (?:tiền|lại|trả|cọc) (?:cho |lại )?(?:khách|bạn|anh|chị|em) | đền (?:bù )?cho /.test(s)?'e':'i']+=3.4;
  T(/ (?:salary|paycheck|wages|bonus) /,3,'i');
  T(/^ thu (?:tiền|nợ|lãi|hồi|của|từ|khách|trọ) | thu nhập /,3,'i');if(/^ thu $/.test(s))R.i+=3;
  if(/ (?:lãi|cổ tức|tiền lời|chốt lời|lời) /.test(s))R[/ (?:trả|đóng|vay) (?:tiền )?lãi | lãi vay | tiền lãi vay /.test(s)?'e':'i']+=2.6;
  if(/ lì xì | mừng tuổi /.test(s)){if(/ (?:được|nhận|tiền) lì xì /.test(s))R.i+=3;else if(RX.give.test(s));else if(new RegExp(` (?:lì xì|mừng tuổi) (?:cho|tết|mấy|các|${PP}|${NAMES}|bé|nhân viên) `,'u').test(s))R.e+=2.6;else R.i+=1.3}
  T(/ trúng (?:số|thưởng|vé|lô|độ|giải|xổ) | thắng (?:độ|bài|kèo) /,3,'i');T(/ (?:phụ cấp|trợ cấp|học bổng|thù lao|nhuận bút|tăng ca|lương hưu) /,3,'i');T(/ hoa hồng (?:bán|tháng|môi giới|đại lý) | tiền hoa hồng /,2.6,'i');
  T(/ thanh lý | pass (?:lại|đồ|áo|vé|phòng) /,2.4,'i');T(/ cho thuê /,3.4,'i');T(/ chạy (?:grab|be|xe|ship|gojek|xanh|app|bàn) /,2.6,'i');if(/ (?:làm thêm|dạy thêm|dạy kèm|tiền dạy|tiền công|freelance|tiền job|part time) /.test(s))R[/ (?:trả|đưa) | công thợ /.test(s)?'e':'i']+=2.4;T(/ rút tiết kiệm | nhặt được | lượm được /,2.4,'i');
  if(RX.firstExp.test(s))R.e+=2;if(RX.toP.test(s)&&!RX.give.test(s))R.e+=2.4;if(RX.send.test(s)&&!RX.give.test(s))R.e+=2.4;T(/ (?:mua|trả|đóng|nạp|thuê|sửa) /,.8,'e');T(/ (?:thua|mất|đánh rơi|bị móc|bị phạt|nộp phạt|đóng phạt) /,1.6,'e');T(/ (?:tiền|đi) ăn /,.6,'e');
  return R}

/* ---- thói quen: sổ cũ + những lần sửa lại ---- */
const KSTOP=new Set('thang ngay tuan ky lan hom nay cua va voi o tai di'.split(' '));
const noteKey=s=>{const L=deac(s).replace(/[^a-z\s]/g,' ').split(/\s+/).filter(Boolean),K=L.filter(x=>!KSTOP.has(x));return(K.length?K:L).join(' ')};
const LRN0=()=>({fix:[],as:{}});
let LRN=Object.assign(LRN0(),LS.get('ct_learn',{}));
const histIndex=()=>memo('hist',()=>{const M=new Map(),df=new Map();const add=(k,e)=>{if(!k)return;let L=M.get(k);if(!L){M.set(k,L=[]);for(const t of new Set(k.split(' ')))df.set(t,(df.get(t)||0)+1)}L.push(e)};
  for(const t of S.transactions)if(t.note)add(noteKey(t.note),{a:t.amount,t:t.type,c:t.categoryId,w:t.walletId,d:t.date,at:t.createdAt||0,n:t.note,x:1});
  for(const f of LRN.fix)add(f.k,{a:f.a,t:f.t,c:f.c,w:f.w,d:f.d,at:f.at||0,n:'',x:2.5});
  const inv=new Map();for(const k of M.keys()){for(const t of new Set(k.split(' '))){let L=inv.get(t);if(!L)inv.set(t,L=[]);L.push(k)}}return{M,df,inv,N:M.size}});
const ageDays=d=>Math.max(0,(Date.now()-new Date(d+'T12:00:00').getTime())/864e5);
function habits(key,amount){const H={n:0,exact:0,t:{income:0,expense:0},c:{income:{},expense:{}},w:{},last:null,hits:[]};if(!key)return H;const I=histIndex(),idf=t=>Math.log(1+I.N/(I.df.get(t)||.5)),q=key.split(' '),qs=q.reduce((s,t)=>s+idf(t),0);
  const seen=new Map();if(I.M.has(key))seen.set(key,1);for(const t of new Set(q))for(const k of I.inv.get(t)||[]){if(seen.has(k))continue;const K=k.split(' '),ks=K.reduce((s,x)=>s+idf(x),0),inter=q.reduce((s,x)=>s+(K.includes(x)?idf(x):0),0),s=inter/Math.max(qs,ks);seen.set(k,s>=.5?s*.82:0)}
  let ca={income:0,expense:0};
  for(const[k,s]of seen){if(!s)continue;const L=I.M.get(k).slice(-60);for(const e of L){const rec=Math.max(.3,Math.pow(.5,ageDays(e.d)/150))*e.x,am=amount>0&&e.a>0?Math.exp(-Math.pow(Math.log(amount/e.a),2)/.245):.45,w=s*s*rec;H.n+=s*s;if(s===1)H.exact++;
      H.t[e.t]+=w*am;ca[e.t]+=w;const c=H.c[e.t];c[e.c]=(c[e.c]||0)+w*(am+.35);if(s===1)H.w[e.w]=(H.w[e.w]||0)+w*(am+.35);if(!H.last||e.at>H.last.at||s>H.last.s)if(e.n)H.last={...e,s};if(e.n)H.hits.push({...e,s,sc:w*(am+.2)})}}
  const tot=ca.income+ca.expense;if(tot)for(const t in ca)H.t[t]+=.4*ca[t]/tot*(H.n/(H.n+2));return H}
/* Đoán loại + danh mục cho một ghi chú. note: chữ đã có dấu (nếu đoán được) */
function brain(note,amount,sign){const w=vwords(note),acc=w.some(hasDia),key=noteKey(note),h=habits(key,amount),cue=typeCue(w),R=roleHits(w,acc);
  let ex=0,inn=0;for(const r in R)ROLES[r].inc?inn+=R[r]:ex+=R[r];
  const E=cue.e+Math.min(1.8,ex*.7),I=cue.i+(cue.i?Math.min(1,inn*.3):Math.min(1.4,inn*.6)),strong=Math.max(cue.i,cue.e)>=2.5;
  const lam=(strong?1.1:.62)/(1+(strong?.3:.5)*h.n),li=I/(I+E||1),sc={income:h.t.income+lam*li,expense:h.t.expense+lam*(1-li)};
  const type=sign||(sc.income>sc.expense?'income':'expense'),tot=sc.income+sc.expense,conf=sign?1:Math.abs(sc.income-sc.expense)/(tot||1);
  const catsOf=ty=>{const P={},hc=h.c[ty];let mx=0;for(const r in R)if(!!ROLES[r].inc===(ty==='income')){const id=roleCat(r);if(!id)continue;P[id]=(P[id]||0)+R[r];mx=Math.max(mx,P[id])}
    const dn=deac(note);for(const c of nameCats())if(c.type===ty&&(c.full.some(f=>(' '+dn+' ').includes(' '+f+' '))))P[c.id]=(P[c.id]||0)+2.2,mx=Math.max(mx,P[c.id]);
    const mu=1/(1+.55*h.n),out={};for(const id in P)out[id]=mu*Math.min(1,P[id]/Math.max(mx,1))*Math.min(1,.45+mx*.35);for(const id in hc)if(S.categories.some(c=>c.id===id&&c.type===ty))out[id]=(out[id]||0)+hc[id];
    return Object.entries(out).sort((a,b)=>b[1]-a[1])};
  const rank=catsOf(type),other=conf<.35?catsOf(type==='income'?'expense':'income').slice(0,1):[];
  let categoryId=rank[0]?rank[0][0]:'',sure=rank[0]?rank[0][1]>.3:false;
  if(!categoryId){const L=cats(type),o=L.find(c=>/khac|other/.test(deac(c.name)))||L[L.length-1];categoryId=o?o.id:''}
  let walletId='';const ws=Object.entries(h.w).filter(([id])=>S.wallets.some(x=>x.id===id)).sort((a,b)=>b[1]-a[1]);if(ws.length&&h.exact>=2){const s=ws.reduce((a,x)=>a+x[1],0);if(ws[0][1]/s>.66)walletId=ws[0][0]}
  return{type,categoryId,sure,conf,walletId,rank:rank.slice(0,4).map(x=>x[0]),otherCat:other[0]?other[0][0]:'',h,learned:h.exact>0&&h.t[type]>lam*(type==='income'?li:1-li)}}

/* món thường tính bằng triệu */
const BIGN=/ (?:lương|thưởng tết|thưởng cuối năm|thưởng quý|tiền nhà|tiền trọ|tiền phòng|thuê nhà|thuê phòng|thuê trọ|học phí|laptop|macbook|iphone|ipad|máy tính|tủ lạnh|máy giặt|máy lạnh|điều hoà|tivi|xe máy|mua xe|bán xe|ô tô|mua nhà|bán nhà|mua đất|bán đất|vàng|tour|du lịch|đặt cọc|tiền cọc|sofa|nội thất|xây nhà|sửa nhà|viện phí|niềng răng|cưới hỏi|tiệc cưới) /;
/* ---- đọc một khoản ---- */
function parseOne(str,ctx={}){const C=Cutter(str);let sign='';const sg=C.view.match(/^\s*([+-])\s*(?=[\d a-z])/);if(sg&&!/^\s*-\s*[a-z]/.test(C.view)){sign=sg[1]==='+'?'income':'expense';C.cut(0,sg[0].length)}
  else{const s2=C.view.match(/(^|\s)([+-])\s?(?=\d[\d.,]*\s*(?:k|tr|trieu|nghin|ngan|cu|ty|xi)?\s*$)/);if(s2&&s2.index>0){sign=s2[2]==='+'?'income':'expense';C.cut(s2.index,s2.index+s2[0].length)}}
  const date=takeDate(C),walletId=takeWallet(C),L=moneyScan(C.view.replace(/\$/g,' ')===C.n?C.s:[...C.s].map((c,i)=>C.m[i]?' ':c).join(''));
  let best=null;for(const c of L)if(!best||c.s>best.s+.001||(Math.abs(c.s-best.s)<.001&&c.bare&&best.bare&&c.v>best.v))best=c;if(best&&best.s<.28)best=null;
  const alt=[];if(best){C.cut(best.i,best.e,2);
  }
  // bỏ các chữ nối quanh số tiền: “hết 15k”, “giá 200k”, “= 45k”
  const trim=re=>{let m;const v=C.view;if((m=re.exec(v))&&m[0].trim())C.cut(m.index,m.index+m[0].length-(m[2]?m[2].length:0))};
  {const v=C.view,m=/(^|\s)(het|mat|gia|ton|tong|tong cong|tong het|voi gia|khoang|tam|chung|la|=|:|-|–|,)\s*\$/.exec(v);if(m){const a=m.index+m[1].length,b=a+m[2].length,w=C.low.slice(a,b);if(/^(hết|mất|giá|tốn|tổng|tổng cộng|tổng hết|với giá|khoảng|tầm|chừng|là|het|khoang|tong cong|voi gia|=|:|-|–|,)$/.test(w))C.cut(a,b)}}trim(/\$\s*(?:nhe|nha|thoi|a|ne|luon|do|roi|vnd)\s*$/);trim(/^\s*(?:moi|vua moi|vua|da|chi|ghi)\s(?=\s*(?:mua|an|uong|tra|dong|nap|do|di|cho|ban|nhan)\s)/);
  let raw=C.rest().replace(/^[\s,;:.\-–=+]+|[\s,;:.\-–=+]+$/g,'').trim();
  const as=LRN.as[noteKey(raw)];let ac=raw?accentize(raw):{text:'',alts:[],changed:false},note=ac.text;if(as&&as!==raw){ac={text:as,alts:[ac.text,...ac.alts].filter(x=>x!==as),changed:true,mine:true};note=as}
  // số trơn: “bánh mì 15” là 15 nghìn, “lương 12”, “tiền nhà 3.5” là triệu; nội dung quen thì theo cỡ tiền các lần trước
  if(best&&best.bare&&best.raw!=null&&best.raw<1e5){const r=best.raw,h0=habits(noteKey(note),0).hits.filter(x=>x.s===1).map(x=>x.a).sort((a,c)=>a-c),md=h0[h0.length>>1],C2=r<1000?[r*1e3,r*1e6]:[r,r*1e3],big=BIGN.test(' '+note.toLowerCase()+' ');
    let v=best.v;if(md)v=C2.slice().sort((a,c)=>Math.abs(Math.log(a/md))-Math.abs(Math.log(c/md)))[0];else if(big&&r<100)v=r*1e6;
    if(md||big||r>=1000)C2.forEach(x=>{if(x!==v&&(!md||Math.abs(Math.log(x/md))<3.5||big))alt.push(x)});best={...best,v:Math.round(v)}}
  const b=brain(note,best?best.v:0,sign);
  return{amount:best?best.v:0,bare:!!(best&&best.bare),alt,type:b.type,date:date||ctx.date||today(),hasDate:!!date,note:capFirst(note),raw:capFirst(raw),alts:ac.alts.map(capFirst),accented:ac.changed&&capFirst(note)!==capFirst(raw),mine:!!ac.mine,categoryId:b.categoryId,sure:b.sure,conf:b.conf,rank:b.rank,otherCat:b.otherCat,walletId:walletId||b.walletId||'',hasWal:!!walletId,learned:b.learned,hist:b.h,debt:debtHint(note,str)}}
/* “Nam mượn 200k”, “cho Lan vay 1tr”, “mượn mẹ 500k” → gợi ý ghi vào sổ nợ */
function debtHint(note){const s=' '+nfc(note).trim()+' ',l=s.toLowerCase();if(!/ (?:mượn|vay|nợ|ứng) /.test(l)||/ (?:trả|đòi|thu|hết) (?:hết )?nợ | trả góp | lãi vay | ngân hàng /.test(l))return null;
  const nm=re=>{const m=l.match(re);if(!m)return '';const i=l.indexOf(m[1],m.index);return capFirst(s.slice(i,i+m[1].length).trim())},P=`((?:${PP} )?[\\p{L}]+)`;
  let p=nm(new RegExp(`^ (?:cho|ứng cho|đưa) ${P} (?:mượn|vay|nợ|ứng) `,'u'));if(p)return{dir:'in',person:p};p=nm(new RegExp(`^ (?:cho mượn|cho vay|ứng cho) ${P} `,'u'));if(p)return{dir:'in',person:p};
  p=nm(new RegExp(`^ (?:mượn|vay|nợ)(?: tiền)?(?: của)? ${P} `,'u'));if(p)return{dir:'out',person:p};p=nm(new RegExp(`^ ${P} (?:mượn|vay|nợ|ứng) `,'u'));if(p&&!/^(tôi|tớ|mình|tui|em|đi|tiền|cho)$/i.test(p))return{dir:'in',person:p};return null}
/* ---- nhiều khoản trong một câu: “bánh mì 15, cà phê 25k” ---- */
function splitParts(str){const s=nfc(str),n=deac(s),cut=[];const re=/\n|;|,(?=\s*[^\d\s])|,\s+(?=\d)|\s\+\s(?=\s*[a-z])|\s(?:va|roi|voi)\s/g;let m;while((m=re.exec(n)))cut.push([m.index,m.index+m[0].length]);if(!cut.length)return[s];
  let P=[],p=0;for(const[a,b]of cut){P.push([p,a]);p=b}P.push([p,s.length]);P=P.filter(([a,b])=>s.slice(a,b).trim());
  const has=([a,b])=>{const x=moneyBest(s.slice(a,b));return !!x&&x.s>=1.2&&/[a-z]{2}/.test(deac(s.slice(a,b)).replace(/\d+\s*(k|tr|nghin|ngan|trieu)\b/g,''))};
  const out=[];let i=0;while(i<P.length){let j=i;while(j<P.length&&!has([P[i][0],P[j][1]]))j++;if(j>=P.length){if(out.length)out[out.length-1][1]=P[P.length-1][1];else out.push([P[i][0],P[P.length-1][1]]);break}out.push([P[i][0],P[j][1]]);i=j+1}
  return out.map(([a,b])=>s.slice(a,b).trim())}
/* không có dấu phẩy: “bánh mì 15 cà phê 25” → tách nếu mỗi đoạn đều là món quen */
function splitLoose(str){const s=nfc(str),L=moneyScan(s).filter(x=>x.s>=1.4&&!x.weak);if(L.length<2||L.length>8)return null;const P=[];let p=0;for(const r of L){const t=s.slice(p,r.i),w=vwords(accentize(t.replace(/[^\p{L}\s]/gu,' ').trim()).text);if(!w.length||/^\s*(?:ship|giảm|còn|thối|trả lại|x|cộng|trừ|tip|phí)(?:\s|$)/i.test(t))return null;const H=roleHits(w);if(!Object.keys(H).length||w.length>6)return null;P.push(s.slice(p,r.e).trim());p=r.e}
  return deac(s.slice(p)).replace(/[^a-z]/g,'').length>12?null:P.map((x,i)=>i===P.length-1?(x+' '+s.slice(p)).trim():x)}
function parseAll(str){let P=splitParts(str);P=P.length===1?splitLoose(str)||P:P.flatMap(x=>splitLoose(x)||[x]).slice(0,12)   // v7: nói (hoặc gõ) thêm khoản sau dấu phẩy thì từng đoạn vẫn được tách tiếp

  if(P.length===1)return[parseOne(P[0])];const R=P.map(x=>parseOne(x)),d=R.find(r=>r.hasDate),w=R.find(r=>r.hasWal);
  R.forEach(r=>{if(d&&!r.hasDate)r.date=d.date;if(w&&!r.hasWal)r.walletId=w.walletId});return R}
/* giữ tên cũ cho các chỗ khác đang dùng */
const parseQuick=str=>parseOne(str);
function guessCat(text,type){const a=accentize(String(text||'')).text||text,b=brain(a,0,type==='income'?'income':'expense');return b.sure?b.categoryId:''}

/* ---- học: gọi khi người dùng bấm Lưu ---- */
function learnFrom(guess,row){if(!guess)return;const k=noteKey(row.note),ch=guess.type!==row.type||guess.categoryId!==row.categoryId;
  if(k&&ch){LRN.fix=LRN.fix.filter(f=>!(f.k===k&&Math.abs(Math.log(f.a/row.amount))<.2)).slice(-299);LRN.fix.push({k,a:row.amount,t:row.type,c:row.categoryId,w:row.walletId,d:row.date,at:Date.now()})}
  // chữ gõ tắt người dùng đổi thành ghi chú khác (“cf” → “Cà phê Highlands”)
  const rk=noteKey(guess.raw||'');if(rk&&row.note&&deac(row.note)!==deac(guess.raw)&&rk.length<=18&&row.note!==guess.note){LRN.as[rk]=row.note;const ks=Object.keys(LRN.as);if(ks.length>200)delete LRN.as[ks[0]]}
  else if(rk&&LRN.as[rk]&&row.note!==LRN.as[rk])delete LRN.as[rk];
  LS.set('ct_learn',LRN);DV++}
/* gợi ý từ sổ khi mới gõ vài chữ: ghi chú hay dùng + số tiền quen */
function suggestFrom(text,max=4){const q=deac(text).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();const G=memo('sugg',()=>{const M=new Map();for(const t of S.transactions){if(!t.note||t.recurringId)continue;const k=deac(t.note).trim(),g=M.get(k)||{k,note:t.note,n:0,at:0,L:[]};g.n++;g.L.push(t);if((t.createdAt||0)>=g.at){g.at=t.createdAt||0;g.note=t.note}M.set(k,g)}
    return[...M.values()].map(g=>{const L=g.L.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)),cnt={};L.slice(0,12).forEach((t,i)=>cnt[t.amount]=(cnt[t.amount]||0)+1-i*.05);const amt=+Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];const t=L.find(x=>x.amount===amt)||L[0];return{k:g.k,note:g.note,n:g.n,amount:amt,type:t.type,categoryId:t.categoryId,walletId:t.walletId,d:L[0].date}})});
  const hr=g=>g.n*Math.pow(.5,ageDays(g.d)/45);return G.map(g=>{let s=0;if(!q)s=hr(g);else if(g.k.startsWith(q))s=3+hr(g);else if((' '+g.k).includes(' '+q))s=1.5+hr(g)*.7;return[s,g]}).filter(x=>x[0]>.2).sort((a,b)=>b[0]-a[0]).slice(0,max).map(x=>x[1])}

/* ===== 10-mascot-season.js ===== */
/* ---------- linh vật ---------- */
function bunnySVG(md,ss){md=md||'normal';const sad=md==='sad';
  const ink='#3a3f6b',eye=md==='happy'?`<path d="M38 64q6-7 12 0M70 64q6-7 12 0" stroke="${ink}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
    :`<circle cx="44" cy="64" r="4.6" fill="${ink}"/><circle cx="76" cy="64" r="4.6" fill="${ink}"/><circle cx="45.6" cy="62.4" r="1.6" fill="#fff"/><circle cx="77.6" cy="62.4" r="1.6" fill="#fff"/>`;
  const brow=md==='worried'||sad?`<path d="M37 55l10 3M83 55l-10 3" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`:'';
  const mouth={happy:'M53 75q7 8 14 0',normal:'M54 75q3 3.5 6 0q3 3.5 6 0',worried:'M53 79q3.5-3 7 0q3.5 3 7 0',sad:'M53 80q7-6 14 0'}[md];
  const tear=sad?'<path d="M40 70q-3 6 0 8q3-2 0-8z" fill="#8fc4ff"/><path d="M80 70q-3 6 0 8q3-2 0-8z" fill="#8fc4ff"/>':'';
  const sweat=md==='worried'?'<path d="M92 44q-5 8 0 11q5-3 0-11z" fill="#9fd0ff"/>':'';
  const lr=sad?-38:-14,rr=sad?38:14,ey=sad?8:0;
  const ear=(x,r)=>`<g transform="translate(${x} ${34+ey}) rotate(${r})"><ellipse rx="11.5" ry="27" fill="#fff" stroke="#e1e6ff" stroke-width="2"/><ellipse rx="5.5" ry="18" fill="#ffc9da"/></g>`;
  let acc='';
  if(ss==='noel')acc='<path d="M30 46q8-30 40-30q14 0 22 14l-14 4q-10-10-22-6z" fill="#ff6b8a"/><path d="M26 46q34-14 64 0" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="94" cy="28" r="7" fill="#fff"/>';
  else if(ss==='tet')acc='<g transform="translate(34 40)">'+[0,72,144,216,288].map(a=>`<ellipse rx="5" ry="7.5" transform="rotate(${a}) translate(0 -7)" fill="#ffd24a"/>`).join('')+'<circle r="3.6" fill="#ff8a3d"/></g>';
  else if(ss==='trungthu')acc='<path d="M104 70v10" stroke="#c78a3a" stroke-width="2"/><rect x="96" y="80" width="16" height="20" rx="8" fill="#ff9a6b"/><rect x="99" y="78" width="10" height="4" rx="2" fill="#ffcf6b"/><rect x="99" y="98" width="10" height="4" rx="2" fill="#ffcf6b"/><path d="M104 84v12" stroke="#ffd59e" stroke-width="2"/>';
  const fl5=(x,y,k,c,m)=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,72,144,216,288].map(a=>`<ellipse rx="5" ry="7.5" transform="rotate(${a}) translate(0 -6.5)" fill="${c}"/>`).join('')}<circle r="3.2" fill="${m}"/></g>`;
  if(ss==='valentine')acc='<path transform="translate(102 90) scale(1.25)" d="M0 7C-9 1 -8 -7 -2.6 -7C-1 -7 0 -6 0 -4.5C0 -6 1 -7 2.6 -7C8 -7 9 1 0 7Z" fill="#ff5d8f"/>';
  else if(ss==='phunu')acc=fl5(34,40,.85,'#ff6f91','#ffd24a');
  else if(ss==='xuan')acc=fl5(34,40,.75,'#ffc1d6','#ff7aa2')+fl5(26,50,.5,'#ffd6e4','#ff7aa2');
  else if(ss==='he')acc='<rect x="33" y="57" width="21" height="13" rx="6" fill="#2b2f57"/><rect x="66" y="57" width="21" height="13" rx="6" fill="#2b2f57"/><path d="M54 62h12" stroke="#2b2f57" stroke-width="2.6"/><path d="M37 60l6 0" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>';
  else if(ss==='thu')acc='<g transform="translate(60 34) rotate(-20) scale(1.3)"><path d="M0 -10L2.2 -5.2L6.5 -7.2L5.4 -2.2L9.6 -1.2L5.6 2L6.6 6.2L1.4 4.4L0 9L-1.4 4.4L-6.6 6.2L-5.6 2L-9.6 -1.2L-5.4 -2.2L-6.5 -7.2L-2.2 -5.2Z" fill="#ff8a3d"/></g>';
  else if(ss==='halloween')acc='<path d="M36 44L62 4L82 44Z" fill="#5b3f8c"/><ellipse cx="60" cy="44" rx="32" ry="6" fill="#4a3375"/><rect x="47" y="35" width="26" height="5" fill="#ffb347"/>';
  else if(ss==='dong')acc='<path d="M34 86Q60 98 86 86L86 94Q60 106 34 94Z" fill="#ff8fb6"/><rect x="70" y="92" width="9" height="17" rx="3" fill="#ff8fb6"/><path d="M72 108h5" stroke="#fff" stroke-width="2"/>';
  const wo=typeof wearOf==='function'?wearOf():null;let back='';if(wo&&wo[0]!=='bow'){acc=wo[4].front;back=wo[4].back||''}
  const bow=(wo?wo[4].head:(ss==='noel'||ss==='halloween'))?'':'<g transform="translate(84 42)"><path d="M0 0l-11-7v14zM0 0l11-7v14z" fill="#b5cdff"/><circle r="4" fill="#8fb0ff"/></g>';
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="112" rx="30" ry="5" fill="rgba(120,110,200,.18)"/>${back}${ear(44,lr)}${ear(76,rr)}
  <ellipse cx="60" cy="98" rx="28" ry="17" fill="#fff" stroke="#e1e6ff" stroke-width="2"/><ellipse cx="60" cy="68" rx="38" ry="31" fill="#fff" stroke="#e1e6ff" stroke-width="2"/>
  <ellipse cx="34" cy="75" rx="7.5" ry="4.6" fill="#ffc4d6"/><ellipse cx="86" cy="75" rx="7.5" ry="4.6" fill="#ffc4d6"/>${brow}${eye}${tear}${sweat}
  <path d="${mouth}" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${bow}${acc}</svg>`}
let lastMood='',bubT;
function updateBunny(){const b=$('#bunny');if(!b||!cfg)return;b.style.display=layOpt('bunny')?'':'none';const md=mood(),ss=season(),key=md+ss+(typeof WEAR!=='undefined'?WEAR:'');placeBunny();if(key!==lastMood){b.innerHTML=bunnySVG(md,ss);lastMood=key}}
function sayBubble(t){const e=$('#bubble');if(!e)return;e.textContent=t;e.classList.add('show');clearTimeout(bubT);bubT=setTimeout(()=>e.classList.remove('show'),4200)}
function greetOnce(){if(!layOpt('greet')||!layOpt('bunny'))return;const k='ct_greet_'+today();if(LS.get(k,0))return;LS.set(k,1);const a=MOODTXT[mood()];setTimeout(()=>sayBubble(a[Math.floor(Math.random()*a.length)]),900)}

/* ---------- theme mùa ---------- */
const TET={2026:'2026-02-17',2027:'2027-02-06',2028:'2028-01-26',2029:'2029-02-13',2030:'2030-02-03',2031:'2031-01-23'},TT={2026:'2026-09-25',2027:'2027-09-15',2028:'2028-10-03',2029:'2029-09-22',2030:'2030-09-12',2031:'2031-10-01'};
let themePref=LS.get('ct_theme','auto');
function autoSeason(all){const t=today(),y=+t.slice(0,4),md=t.slice(5),off=(a,k)=>{const d=new Date(a+'T00:00:00');d.setDate(d.getDate()+k);return ymd(d)};
  for(const yy of[y,y+1]){const a=TET[yy];if(a&&t>=off(a,-12)&&t<=off(a,8))return 'tet'}
  const b=TT[y];if(b&&t>=off(b,-10)&&t<=off(b,2))return 'trungthu';
  if(md>='02-10'&&md<='02-15')return 'valentine';
  if(md>='10-25'||md<='11-01'){if(md>='10-25'&&md<='10-31'||md==='11-01')return 'halloween'}
  if(md>='03-06'&&md<='03-09'||md>='10-18'&&md<='10-21')return 'phunu';
  if(md>='12-01'&&md<='12-26')return 'noel';
  if(!all)return '';
  if(md>='02-16'&&md<='04-30')return 'xuan';if(md>='05-01'&&md<='08-31')return 'he';if(md>='09-01'&&md<='11-30')return 'thu';return 'dong'}
const season=()=>themePref==='auto'?autoSeason(false):themePref==='all'?autoSeason(true):themePref==='off'||!(themePref in SEASONS)?'':themePref;
const SEASONS={'':['🌸','Mặc định','Vườn nhà Bông'],tet:['🧧','Tết','Đình làng, mai vàng đào hồng, tối có pháo hoa'],valentine:['💌','Valentine','Cây trái tim, kem dâu chảy trên khung'],phunu:['💐','Ngày Phụ nữ','Cổng hoa hồng, vườn tulip (8/3 · 20/10)'],
  xuan:['🌸','Mùa xuân','Anh đào, cầu gỗ, thả diều, cỏ hoa trên khung'],he:['🏖️','Mùa hè','Biển xanh, dừa, ô che nắng, sóng vỗ trên khung'],trungthu:['🏮','Trung thu','Trăng tròn, đèn ông sao, bánh trung thu'],thu:['🍁','Mùa thu','Rừng lá đỏ, nhà gỗ bên hồ, lá phủ khung'],
  halloween:['🎃','Halloween','Lâu đài, bí ngô, slime chảy trên khung'],noel:['🎄','Giáng sinh','Làng tuyết, nhà gỗ sáng đèn, tuyết phủ khung'],dong:['❄️','Mùa đông','Hồ băng, chim cánh cụt, tối có cực quang']};
function applySeason(){const s=season();document.documentElement.dataset.season=s;const d=$('#decor'),f=$('#decor2');if(!d||d.dataset.s===s)return;d.dataset.s=s;d.innerHTML=decor(s)+seasonProps(s);if(f&&!s)f.innerHTML='';lastMood=''}
function themeSheet(){openSheet({title:'Giao diện theo mùa',html:()=>{const o=(k,ic,t,sub)=>`<button class="opt ${themePref===k?'on':''}" data-act="theme" data-k="${k}"><i>${ic}</i><span>${t}<small>${sub}</small></span></button>`;
  return `<p class="note">Mỗi mùa có một cảnh riêng ở thẻ tổng chi, tự đổi theo ngày, chiều, tối.</p>`+o('auto','✨','Tự động: chỉ dịp lễ','Tết, Valentine, 8/3, Trung thu, 20/10, Halloween, Giáng sinh')+o('all','🗓️','Tự động: dịp lễ + bốn mùa','Ngoài dịp lễ thì theo xuân, hạ, thu, đông')+
    Object.keys(SEASONS).filter(k=>k).map(k=>o(k,SEASONS[k][0],SEASONS[k][1],SEASONS[k][2])).join('')+o('off','🌸','Luôn mặc định','Vườn nhà Bông, khung để trơn')}})}

/* ===== 11-receipt-debt-bill.js ===== */
/* ---------- ảnh hoá đơn ---------- */
const rcache={};
function shrink(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const k=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);res(c.toDataURL('image/jpeg',.72))};img.onerror=()=>rej(new Error('Không đọc được ảnh'));img.src=URL.createObjectURL(file)})}
function rcHtml(){if(F.uploading)return '<div class="rc"><span class="note">⏳ Đang tải ảnh lên Google Drive…</span></div>';
  if(F.receipt)return `<div class="rc">${rcache[F.receipt]?`<img src="${rcache[F.receipt]}" alt="Hoá đơn" data-act="rcView" data-id="${esc(F.receipt)}">`:''}<button data-act="rcView" data-id="${esc(F.receipt)}">${ico('🧾')}Xem hoá đơn</button><button data-act="rcRemove">Gỡ ảnh</button></div>`;
  return '<div class="rc"><button data-act="rcPick">'+ico('📷')+'Đính kèm ảnh hoá đơn</button></div>'}
const rcRender=()=>{const b=$('#rcBox');if(b)b.innerHTML=rcHtml()};
async function pickReceipt(file){
  if(!file)return;if(cfg.mode!=='sheet')return toast(cfg.mode==='google'?'Lưu ảnh hoá đơn cần kết nối nâng cao qua Apps Script':'Cần kết nối Google Sheets để lưu ảnh vào Drive');
  F.uploading=true;rcRender();
  try{const url=await shrink(file),r=await api({action:'upload',name:'hoadon-'+today()+'-'+uid()+'.jpg',mime:'image/jpeg',data:url.split(',')[1]});
    if(!r.ok)throw new Error(r.error);F.receipt=r.id;rcache[r.id]=url;toast('Đã lưu ảnh vào Drive 🧾')}
  catch(e){toast('Tải ảnh thất bại: '+(e.message||e))}
  F.uploading=false;rcRender()}
async function viewReceipt(id){
  openSheet({title:'Ảnh hoá đơn',html:()=>rcache[id]?`<img class="rcv" src="${rcache[id]}" alt="Hoá đơn">`:'<p class="note" style="text-align:center">⏳ Đang tải ảnh…</p>'});
  if(!rcache[id]){try{const r=await api({action:'receipt',id});if(!r.ok)throw new Error(r.error);rcache[id]='data:'+r.mime+';base64,'+r.data;refreshSheet();rcRender()}catch(e){$('#sheetBody').innerHTML='<p class="note" style="text-align:center">Không tải được ảnh: '+esc(e.message||e)+'</p>'}}}

/* ---------- sổ nợ ---------- */
const KIND={vay:['Cho vay','Đi vay'],muon:['Cho mượn','Mượn'],ung:['Ứng trước cho','Được ứng trước']};
const kindLabel=d=>KIND[d.kind]?KIND[d.kind][d.dir==='in'?0:1]:'Khoản nợ';
const paidOf=d=>S.pays.reduce((s,p)=>p.debtId===d.id?s+p.amount:s,0);
const remainOf=d=>Math.max(0,d.amount+(Number(d.interest)||0)-paidOf(d));
const daysTo=s=>s?Math.round((new Date(s+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5):null;
function dueChip(d){if(d.closed||!d.due)return '';const n=daysTo(d.due),cl=n<0?'over':n<=3?'soon':'';
  return `<span class="due ${cl}">${TL(n<0?`Quá hạn ${-n} ngày`:n===0?'Hạn hôm nay':n===1?'Hạn ngày mai':'Hạn '+d.due.slice(8,10)+'/'+d.due.slice(5,7))}</span>`}
function vDebt(){return muCardHtml()+`<div class="seg four">${[['debt','Sổ nợ'],['split','Chia bill'],['goal','Hũ'],['ch','Thử thách']].map(([k,t])=>`<button class="${ui.dtab===k?'on':''}" data-act="dtab" data-t="${k}">${t}</button>`).join('')}</div>`+(ui.dtab==='split'?vSplit():ui.dtab==='goal'?vGoals():ui.dtab==='ch'?vChallenges():vDebts())}
function vDebts(){
  const open=S.debts.filter(d=>!d.closed),sum=dir=>open.filter(d=>d.dir===dir).reduce((s,d)=>s+remainOf(d),0);
  const list=S.debts.filter(d=>ui.dfilter==='done'?d.closed:!d.closed).sort((a,b)=>(a.due||'9999')<(b.due||'9999')?-1:(a.due||'9999')>(b.due||'9999')?1:(b.createdAt||0)-(a.createdAt||0));
  return `<div class="dsum"><div class="ds in"><span>Người ta nợ cậu</span><b class="num">${fmt(sum('in'))}</b></div><div class="ds out"><span>Cậu đang nợ</span><b class="num">${fmt(sum('out'))}</b></div></div>
  <div class="seg">${[['open','Đang mở'],['done','Đã xong']].map(([k,t])=>`<button class="${(ui.dfilter||'open')===k?'on':''}" data-act="dfilter" data-t="${k}">${t}</button>`).join('')}</div>
  <div class="list">${list.length?list.map(debtRow).join(''):empty(ui.dfilter==='done'?'Chưa có khoản nào trả xong.':'Không có khoản nợ nào. Nhẹ cả người 🎈')}</div>
  <button class="btn" data-act="debtEdit">+ Thêm khoản nợ</button>`}
function debtRow(d){const r=remainOf(d);return `<button class="drow" data-act="debtView" data-id="${esc(d.id)}">${avatar(d.person)}<div class="tm"><b>${esc(d.person)}</b><span>${TL(kindLabel(d))}${interestOf(d)?' · '+TL('lãi')+' '+rateText(d.amount,interestOf(d)).split(' · ')[0]:''}${d.note?' · '+esc(d.note):''}</span>${dueChip(d)}</div>
  <div class="r"><b class="amt num ${d.dir==='in'?'inc':'exp'}">${fmt(d.closed?d.amount+interestOf(d):r)}</b>${d.closed?'<small>✓ Đã xong</small>':r<d.amount+interestOf(d)?`<small class="num">còn lại / ${fmtS(d.amount+interestOf(d))}</small>`:''}</div></button>`}
function debtView(id){openSheet({title:'Chi tiết khoản nợ',html:()=>{const d=S.debts.find(x=>x.id===id);if(!d)return empty('Khoản này đã bị xoá.');
  const p=paidOf(d),r=remainOf(d),ps=S.pays.filter(x=>x.debtId===id).sort((a,b)=>a.date<b.date?1:-1);
  return `<div class="dhead">${avatar(d.person,64)}<h3>${esc(d.person)}</h3><p>${d.dir==='in'?'đang nợ cậu':'cậu đang nợ'} · ${kindLabel(d)}</p><div class="amtd num ${d.dir==='in'?'i':'e'}">${fmt(d.closed?0:r)}</div>${dueChip(d)}</div>
  ${interestOf(d)?`<div class="kpis" style="margin:8px 0"><div class="kpi"><span>Tiền gốc</span><b class="num">${fmtS(d.amount)}</b></div><div class="kpi"><span>Tiền lãi</span><b class="num">${fmtS(interestOf(d))}</b><small>${rateText(d.amount,interestOf(d),d.date,d.due)}</small></div></div>`:''}
  ${bar('Đã trả',p,d.amount+interestOf(d))}
  <p class="note">Ngày ${fmtD(d.date)}${d.due?' · Hạn '+fmtD(d.due):''}${d.walletId?' · Ví '+esc(wal(d.walletId).name):''}${d.note?'<br>📝 '+esc(d.note):''}</p>
  <div class="ct" style="margin-top:14px">Lịch sử trả</div>${ps.length?ps.map(x=>`<div class="prow"><span>${fmtD(x.date)}${x.note?' · '+esc(x.note):''}</span><b class="num">${fmt(x.amount)}</b><button class="ib" data-act="payDel" data-id="${esc(x.id)}" aria-label="Xoá lần trả">✕</button></div>`).join(''):'<p class="note">Chưa có lần trả nào.</p>'}
  ${d.closed?'':d.dir==='in'?`<div class="two"><button class="btn" data-act="qrDebt" data-id="${esc(id)}">${QRI}QR nhận tiền</button><button class="btn ghost" data-act="payAdd" data-id="${esc(id)}">+ Ghi lần trả</button></div>`:`<button class="btn" data-act="payAdd" data-id="${esc(id)}">+ Ghi lần trả</button>`}
  <div class="two"><button class="btn ghost" data-act="debtEdit" data-id="${esc(id)}">Sửa</button><button class="btn ghost" data-act="debtToggle" data-id="${esc(id)}">${d.closed?'Mở lại':'Đánh dấu xong'}</button></div>
  <button class="btn red" data-act="debtDel" data-id="${esc(id)}">Xoá khoản nợ</button>`}})}
function debtEdit(d,pre){const x=d?{...d}:{id:null,person:'',dir:'in',kind:'vay',amount:0,date:today(),due:'',walletId:'',note:'',closed:false,...(pre||{})};
  openSheet({title:d?'Sửa khoản nợ':'Khoản nợ mới',x,html:()=>`<div class="seg ty"><button class="i ${x.dir==='in'?'on':''}" data-act="deDir" data-t="in">Người ta nợ tớ</button><button class="e ${x.dir==='out'?'on':''}" data-act="deDir" data-t="out">Tớ nợ người ta</button></div>
  <label class="f">Loại</label><div class="chips">${Object.keys(KIND).map(k=>`<button class="${x.kind===k?'on':''}" data-act="deKind" data-k="${k}">${KIND[k][x.dir==='in'?0:1]}</button>`).join('')}</div>
  <label class="f">Tên người</label><input class="inp" id="deP" list="ppl" value="${esc(x.person)}" placeholder="VD: Nam" maxlength="40"><datalist id="ppl">${people().map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
  <label class="f">Số tiền gốc</label><input class="inp num" id="deA" inputmode="decimal" value="${x.amount?Math.round(x.amount).toLocaleString('vi-VN'):''}" placeholder="VD: 200k">
  <label class="f">Tiền lãi (tuỳ chọn)</label><input class="inp num" id="deI" data-pct="1" inputmode="decimal" value="${x.interest?Math.round(x.interest).toLocaleString('vi-VN'):''}" placeholder="VD: 50k hoặc 5%"><p class="irate" id="deRate"></p>
  <div class="two"><div><label class="f">Ngày</label><input class="inp" type="date" id="deD" value="${x.date}"></div><div><label class="f">Hạn trả</label><input class="inp" type="date" id="deU" value="${x.due||''}"></div></div>
  <label class="f">Tính vào số dư ví</label><select class="inp" id="deW"><option value="">Không tính vào ví</option>${wals().map(w=>`<option value="${esc(w.id)}" ${x.walletId===w.id?'selected':''}>${esc(w.emoji+' '+w.name)}</option>`).join('')}</select>
  <label class="f">Ghi chú</label><input class="inp" id="deN" value="${esc(x.note)}" maxlength="80" placeholder="VD: mượn đóng học phí">
  <p class="note">Khoản nợ không tính vào thống kê chi tiêu. Chọn ví nếu muốn số dư ví thay đổi theo.</p>
  <button class="btn" data-act="deSave">Lưu</button>`,
  bind:()=>{const up=()=>{const a=parseMoney($('#deA').value)||0,i=parseInterest($('#deI').value,a),r=rateText(a,i,$('#deD').value,$('#deU').value);$('#deRate').textContent=isNaN(i)?'Tiền lãi chưa đúng':i>0?`Lãi ${fmt(i)} = ${r}${$('#deU').value?'':' (đặt hạn trả để tính %/năm)'} · tổng phải trả ${fmt(a+i)}`:''};['#deA','#deI'].forEach(q=>$(q).addEventListener('input',up));['#deD','#deU'].forEach(q=>$(q).addEventListener('change',up));up()},
  sync:()=>{x.person=$('#deP').value.trim();x.amount=parseMoney($('#deA').value);x.interest=parseInterest($('#deI').value,x.amount);x.date=$('#deD').value||today();x.due=$('#deU').value;x.walletId=$('#deW').value;x.note=$('#deN').value.trim()}})}
function payAdd(id){const d=S.debts.find(x=>x.id===id);if(!d)return;
  openSheet({title:d.dir==='in'?d.person+' trả cậu':'Cậu trả '+d.person,html:()=>`<label class="f">Số tiền</label><input class="inp num" id="paA" inputmode="decimal" value="${Math.round(remainOf(d)).toLocaleString('vi-VN')}">
  <label class="f">Ngày</label><input class="inp" type="date" id="paD" value="${today()}"><label class="f">Ghi chú</label><input class="inp" id="paN" maxlength="60" placeholder="VD: chuyển khoản">
  <p class="note">Còn lại: <b class="num">${fmt(remainOf(d))}</b></p><button class="btn" data-act="paSave" data-id="${esc(id)}">Lưu lần trả</button>`})}
function addPay(d,amount,date,note){put('pays',{id:uid(),debtId:d.id,amount,date:date||today(),note:note||'',createdAt:Date.now()});
  if(remainOf(d)<=0&&!d.closed){put('debts',{...d,closed:true});return true}return false}

/* ---------- chia bill ---------- */
function payersOf(b){if(b.payers&&typeof b.payers==='object'&&Object.keys(b.payers).length)return b.payers;const p=String(b.payer||'Tôi');if(p.trim().startsWith('{')){try{const o=JSON.parse(p),r={};for(const k in o)if(Number(o[k])>0)r[k]=Number(o[k]);if(Object.keys(r).length)return r}catch(e){}}return{[p]:Number(b.total)||0}}
function mainPayer(P){return Object.entries(P||{}).sort((a,b)=>b[1]-a[1]).map(x=>x[0])[0]||''}
function payerText(b){const P=payersOf(b),ks=Object.keys(P),nm=n=>n===ME?'Cậu':n;return ks.length>1?ks.map(n=>nm(n)+' '+fmtS(P[n])).join(' + ')+' đã trả':nm(ks[0])+' đã trả'}
function billOwes(b){const P=payersOf(b),sh=b.shares||{},cr=[],db=[];new Set([...Object.keys(P),...Object.keys(sh)]).forEach(n=>{const v=Math.round((P[n]||0)-(sh[n]||0));if(v>0)cr.push([n,v]);else if(v<0)db.push([n,-v])});
  const out=[];let i=0;for(const[d,amt]of db){let need=amt;while(need>0&&i<cr.length){const t=Math.min(need,cr[i][1]);out.push({from:d,to:cr[i][0],amount:t,paid:isPaid(b,d,cr[i][0])});need-=t;cr[i][1]-=t;if(cr[i][1]<=0)i++}}return out}
/* v3.4: “đã trả” lưu theo từng cặp người nợ → người nhận (“Nam→Linh”). Mục cũ chỉ có tên vẫn hiểu là người đó đã trả hết. */
const PAIRK=(f,t)=>f+'→'+t,isPaid=(b,f,t)=>{const p=b.paid||[];return p.includes(PAIRK(f,t))||p.includes(f)};
function meBal(gid){const m={};S.bills.filter(b=>!gid||b.groupId===gid).forEach(b=>billOwes(b).forEach(o=>{if(o.paid)return;if(o.to===ME)m[o.from]=(m[o.from]||0)+o.amount;else if(o.from===ME)m[o.to]=(m[o.to]||0)-o.amount}));return m}
function vSplit(){const all=meBal(),inn=Object.values(all).filter(v=>v>0).reduce((s,v)=>s+v,0),out=-Object.values(all).filter(v=>v<0).reduce((s,v)=>s+v,0);
  const G=S.groups.slice().sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  return `<div class="dsum"><div class="ds in"><span>Bạn bè nợ cậu</span><b class="num">${fmt(inn)}</b></div><div class="ds out"><span>Cậu nợ bạn bè</span><b class="num">${fmt(out)}</b></div></div>
  ${G.length?G.map(g=>{const m=meBal(g.id),v=Object.values(m).reduce((s,x)=>s+x,0),n=S.bills.filter(b=>b.groupId===g.id&&!isStl(b)).length;
    return `<button class="gcard" data-act="groupView" data-id="${esc(g.id)}"><span class="ge">${esc(g.emoji||'🍕')}</span><div class="tm"><b>${esc(g.name)}</b><span>${TL(`${n} hoá đơn · ${g.members.length} người`)}</span>
    <small style="color:${v>0?'var(--ok)':v<0?'var(--pinkInk)':'var(--mute)'}">${TL(v>0?'Được trả lại '+fmt(v):v<0?'Cậu cần trả '+fmt(-v):'Đã sòng phẳng ✓')}</small></div><div class="avs">${g.members.slice(0,4).map(x=>avatar(x,30)).join('')}</div></button>`}).join('')
  :`<div class="list">${empty('Chưa có nhóm nào. Tạo nhóm để chia tiền đi ăn, đi chơi.')}</div>`}
  <button class="btn" data-act="groupEdit">+ Tạo nhóm</button>`}
function groupView(id){openSheet({title:'Nhóm',html:()=>{const g=S.groups.find(x=>x.id===id);if(!g)return empty('Nhóm đã bị xoá.');
  const bills=S.bills.filter(b=>b.groupId===id).sort((a,b)=>a.date<b.date?1:-1),m=meBal(id);
  const pair={};bills.forEach(b=>billOwes(b).forEach(o=>{if(o.paid||o.from===ME||o.to===ME)return;const k=o.from+'→'+o.to,r=o.to+'→'+o.from;if(pair[r]){const v=Math.min(pair[r],o.amount);pair[r]-=v;if(!pair[r])delete pair[r];if(o.amount>v)pair[k]=(pair[k]||0)+o.amount-v}else pair[k]=(pair[k]||0)+o.amount}));   // hai chiều thì trừ qua lại
  return `<div class="dhead"><div style="font-size:44px">${esc(g.emoji||'🍕')}</div><h3>${esc(g.name)}</h3><div class="avs" style="justify-content:center;margin-top:6px">${g.members.map(x=>avatar(x,34)).join('')}</div></div>
  <div class="ct">Công nợ với cậu</div>${Object.keys(m).filter(k=>m[k]).length?Object.entries(m).filter(([,v])=>v).map(([n,v])=>`<div class="settle">${avatar(n,30)}<span>${v>0?`<b>${esc(n)}</b> nợ cậu`:`Cậu nợ <b>${esc(n)}</b>`}</span><b class="num ${v>0?'amt inc':'amt exp'}">${fmt(Math.abs(v))}</b>${v>0?`<button class="qrb" data-act="qrOwe" data-n="${esc(n)}" data-v="${v}" data-m="${esc(g.name)}" aria-label="QR nhận tiền từ ${esc(n)}">${QRI}</button>`:''}<button data-act="settle" data-g="${esc(id)}" data-n="${esc(n)}">Xong ✓</button></div>`).join(''):'<p class="note">Sòng phẳng hết rồi 🎉</p>'}
  ${Object.keys(pair).length?'<div class="ct" style="margin-top:12px">Giữa các bạn khác</div>'+Object.entries(pair).map(([k,v])=>`<div class="settle"><span>${esc(k.replace('→',' → '))}</span><b class="num">${fmt(v)}</b></div>`).join(''):''}
  <button class="btn" data-act="billEdit" data-g="${esc(id)}">+ Thêm hoá đơn</button>
  <div class="ct" style="margin-top:16px">Hoá đơn</div>${bills.length?bills.map(billRow).join(''):'<p class="note">Chưa có hoá đơn.</p>'}
  <div class="two"><button class="btn ghost" data-act="groupEdit" data-id="${esc(id)}">Sửa nhóm</button><button class="btn ghost" style="color:#e2456f" data-act="groupDel" data-id="${esc(id)}">Xoá nhóm</button></div>`}})}
function groupEdit(g,pre){const x=g?{...g,members:[...g.members]}:{id:null,name:'',emoji:'🍕',members:[ME],...(pre||{})};
  openSheet({title:g?'Sửa nhóm':'Nhóm mới',x,html:()=>`<div class="two"><div><label class="f">Biểu tượng</label><input class="inp" id="geE" value="${esc(x.emoji)}" maxlength="4" style="font-size:22px;text-align:center"></div><div><label class="f">Tên nhóm</label><input class="inp" id="geN" value="${esc(x.name)}" maxlength="40" placeholder="VD: Hội Đà Lạt"></div></div>
  <label class="f">Thành viên</label><div class="mem">${x.members.map((n,i)=>`<span>${esc(n===ME?'Tôi (cậu)':n)}${n===ME?'':`<button data-act="geRm" data-i="${i}" aria-label="Bỏ">✕</button>`}</span>`).join('')}</div>
  <div class="chatbar"><input class="inp" id="geM" list="ppl2" placeholder="Thêm tên bạn…" maxlength="30"><datalist id="ppl2">${people().map(n=>`<option value="${esc(n)}">`).join('')}</datalist><button class="send" data-act="geAdd" aria-label="Thêm">＋</button></div>
  <button class="btn" data-act="geSave">Lưu nhóm</button>`,
  sync:()=>{x.name=$('#geN').value.trim();x.emoji=$('#geE').value.trim()||'🍕'},
  bind:()=>{$('#geM').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();A.geAdd()}}}})}
function billEdit(gid,b,pre){const g=S.groups.find(x=>x.id===gid);if(!g)return;
  const x=b?{...b,shares:{...b.shares},payers:{...payersOf(b)},pmode:Object.keys(payersOf(b)).length>1?'many':'one',paid:[...(b.paid||[])],mode:'custom',parts:Object.keys(b.shares),mine:!!b.txId,catId:(S.transactions.find(t=>t.id===b.txId)||{}).categoryId||guessCat(b.title)||'c0'}
    :{id:null,groupId:gid,title:'',total:0,date:today(),payer:ME,payers:{},pmode:'one',shares:{},paid:[],mode:'equal',parts:[...g.members],mine:true,catId:'c0',...(pre||{})};
  openSheet({title:b?'Sửa hoá đơn':'Hoá đơn mới · '+g.name,x,html:()=>`<label class="f">Tên hoá đơn</label><input class="inp" id="beT" value="${esc(x.title)}" maxlength="60" placeholder="VD: Lẩu Thái tối thứ 7">
  <div class="two"><div><label class="f">Tổng tiền</label><input class="inp num" id="beA" inputmode="decimal" value="${x.total?Math.round(x.total).toLocaleString('vi-VN'):''}" placeholder="VD: 1,2tr"></div><div><label class="f">Ngày</label><input class="inp" type="date" id="beD" value="${x.date}"></div></div>
  <label class="f">Ai trả tiền?</label><div class="seg">${[['one','Một người trả'],['many','Nhiều người trả']].map(([k,t])=>`<button class="${x.pmode===k?'on':''}" data-act="bePM" data-t="${k}">${t}</button>`).join('')}</div>
  ${x.pmode==='one'?`<select class="inp" id="beP">${g.members.map(n=>`<option value="${esc(n)}" ${x.payer===n?'selected':''}>${esc(n===ME?'Tôi (cậu)':n)}</option>`).join('')}</select>`
   :g.members.map(n=>`<div class="pyr">${avatar(n,30)}<div class="tm"><b>${esc(n===ME?TL('Tôi (cậu)'):n)}</b></div><input class="inp num" data-py="${esc(n)}" inputmode="text" value="${x.payers[n]?Math.round(x.payers[n]).toLocaleString('vi-VN'):''}" placeholder="0 · 50%"></div>`).join('')+'<p class="note" id="bePSum"></p>'}
  <label class="f">Cách chia</label><div class="seg">${[['equal','Chia đều'],['custom','Theo từng người']].map(([k,t])=>`<button class="${x.mode===k?'on':''}" data-act="beMode" data-t="${k}">${t}</button>`).join('')}</div>
  ${x.mode==='equal'?`<div class="chips" style="flex-wrap:wrap">${g.members.map(n=>`<button class="${x.parts.includes(n)?'on':''}" data-act="bePart" data-n="${esc(n)}">${x.parts.includes(n)?'✓ ':''}${esc(n===ME?'Tôi':n)}</button>`).join('')}</div><p class="note" id="beEq"></p>`
    :g.members.map(n=>`<div class="shr">${avatar(n,30)}<div class="tm"><b>${esc(n===ME?TL('Tôi (cậu)'):n)}</b></div><input class="inp num" data-sh="${esc(n)}" inputmode="decimal" value="${x.shares[n]?Math.round(x.shares[n]).toLocaleString('vi-VN'):''}" placeholder="0"></div>`).join('')+'<p class="note" id="beSum"></p>'}
  <div class="tog">Ghi phần của tớ vào chi tiêu<button class="${x.mine?'on':''}" data-act="beMine" aria-label="Bật/tắt"></button></div>
  ${x.mine?`<select class="inp" id="beC">${cats('expense').map(c=>`<option value="${esc(c.id)}" ${x.catId===c.id?'selected':''}>${esc(catEmo(c)+' '+c.name)}</option>`).join('')}</select>`:''}
  <button class="btn" data-act="beSave">Lưu hoá đơn</button>`,
  sync:()=>{x.title=$('#beT').value.trim();x.total=parseMoney($('#beA').value);x.date=$('#beD').value||today();
    if(x.pmode==='one'){if($('#beP'))x.payer=$('#beP').value;x.payers={[x.payer]:x.total}}else{const P={};$$('[data-py]').forEach(i=>{const v=pyVal(i.value,x.total);if(v>0)P[i.dataset.py]=v});x.payers=P;x.payer=mainPayer(P)||x.payer}if($('#beC'))x.catId=$('#beC').value;
    if(x.mode==='custom')$$('[data-sh]').forEach(i=>{const v=parseMoney(i.value);x.shares[i.dataset.sh]=isNaN(v)?0:v})},
  bind:()=>{const upd=()=>{const t=parseMoney($('#beA').value)||0;if(x.mode==='equal'){const e=$('#beEq');if(e)e.innerHTML=x.parts.length?`Mỗi người <b class="num">${fmt(Math.round(t/x.parts.length))}</b>`:'Chọn người tham gia'}
    else{const s=$$('[data-sh]').reduce((a,i)=>a+(parseMoney(i.value)||0),0),e=$('#beSum');if(e)e.innerHTML=`Đã chia <b class="num">${fmt(s)}</b> / ${fmt(t)}${s!==t&&t?` · <span style="color:var(--pinkInk)">${s<t?'thiếu':'dư'} ${fmt(Math.abs(t-s))}</span>`:''}`}};
    const upP=()=>{const e=$('#bePSum');if(!e)return;const t=parseMoney($('#beA').value)||0,s=$$('[data-py]').reduce((a,i)=>a+(pyVal(i.value,t)||0),0);e.innerHTML=`Đã trả <b class="num">${fmt(s)}</b> / ${fmt(t)}${s!==t&&t?` · <span style="color:var(--pinkInk)">${s<t?'thiếu':'dư'} ${fmt(Math.abs(t-s))}</span>`:' ✓'} <br><small>Gõ số tiền hoặc phần trăm, ví dụ 50%</small>`};
    $$('#beA,[data-sh]').forEach(i=>i.oninput=()=>{upd();upP()});$$('[data-py]').forEach(i=>i.oninput=upP);upd();upP()}})}
function pyVal(v,total){v=String(v||'').trim();if(!v)return 0;if(/%$/.test(v)){const p=parseFloat(v.replace(',','.'));return isNaN(p)?0:Math.round(total*p/100)}const n=parseMoney(v);return isNaN(n)?0:n}
function equalShares(total,parts,payer){const n=parts.length,base=Math.floor(total/n/1000)*1000,sh={};parts.forEach(p=>sh[p]=base);let rest=total-base*n;const who=parts.includes(payer)?payer:parts[0];sh[who]+=rest;return sh}
function saveBill(x){
  const id=x.id||uid(),txId=x.mine&&x.shares[ME]>0?(x.txId||'bill_'+id):'';
  if(x.txId&&!txId)drop('transactions',x.txId);
  if(txId){const old=S.transactions.find(t=>t.id===txId);put('transactions',{id:txId,date:x.date,type:'expense',amount:x.shares[ME],categoryId:x.catId||guessCat(x.title)||'c0',walletId:old?old.walletId:(wals()[0]||{}).id||'',note:x.title+' (chia bill)',recurringId:'',receipt:old?old.receipt||'':'',createdAt:old?old.createdAt:Date.now()})}
  const paid=(x.paid||[]).filter(n=>x.shares[String(n).split('→')[0]]>0);
  const P={};for(const[n,v]of Object.entries(x.payers&&Object.keys(x.payers).length?x.payers:{[x.payer]:x.total}))if(v>0)P[n]=Math.round(v);const pk=Object.keys(P);
  put('bills',{id,groupId:x.groupId,title:x.title,date:x.date,total:x.total,payer:pk.length>1?JSON.stringify(P):(pk[0]||x.payer),payers:P,shares:x.shares,paid,txId,createdAt:x.createdAt||Date.now()});return id}
function billView(id){openSheet({title:'Hoá đơn',html:()=>{const b=S.bills.find(x=>x.id===id);if(!b)return empty('Hoá đơn đã bị xoá.');
  return `<div class="dhead"><div style="font-size:40px">🧾</div><h3>${esc(b.title)}</h3><p>${fmtD(b.date)} · ${esc(TL(payerText(b)))}</p><div class="amtd num">${fmt(b.total)}</div></div>
  ${Object.entries(b.shares).filter(([,a])=>a>0).map(([n,a])=>`<div class="shr">${avatar(n,32)}<div class="tm"><b>${esc(n===ME?TL('Tôi (cậu)'):n)}</b><span class="num">${TL(`Phần ${fmt(a)}`)}${payersOf(b)[n]?' · '+TL(`đã trả ${fmt(payersOf(b)[n])}`):''}</span>${(()=>{const os=billOwes(b).filter(o=>o.from===n);return os.length?`<span class="owe">→ ${os.map(o=>`${TL('trả')} ${esc(o.to===ME?TL('cậu'):o.to)} ${fmt(o.amount)}`).join(', ')}</span>`:''})()}</div>${!billOwes(b).some(o=>o.from===n)?`<span class="pill">${payersOf(b)[n]?'Người trả':'Xong'}</span>`:`<span class="paids">${(()=>{const os=billOwes(b).filter(o=>o.from===n),many=os.length>1;return os.map(o=>`<button class="paid ${o.paid?'on':''}" data-act="bPaid" data-id="${esc(id)}" data-f="${esc(o.from)}" data-t="${esc(o.to)}">${o.paid?'✓ Đã trả':'Chưa trả'}${many?' '+esc(o.to===ME?'cậu':o.to):''}</button>${o.to===ME&&!o.paid?`<button class="qrb" data-act="qrOwe" data-n="${esc(o.from)}" data-v="${o.amount}" data-m="${esc(b.title)}" aria-label="QR nhận tiền từ ${esc(o.from)}">${QRI}QR</button>`:''}`).join('')})()}</span>`}</div>`).join('')}
  ${b.txId?'<p class="note">Phần của cậu đã được ghi vào chi tiêu.</p>':''}
  <div class="two"><button class="btn ghost" data-act="billEdit" data-g="${esc(b.groupId)}" data-id="${esc(id)}">Sửa</button><button class="btn ghost" style="color:#e2456f" data-act="billDel" data-id="${esc(id)}">Xoá</button></div>`}})}

/* ===== 12-bong-chat.js ===== */
/* ---------- trợ lý Bông ---------- */
let chat=LS.get('ct_chat',[]),aiBusy=false;
const saveChat=()=>{chat=chat.slice(-40);LS.set('ct_chat',chat)};
const SUG=['Tháng này tớ tiêu gì nhiều nhất?','Trưa nay ăn phở 50k','Nam mượn tớ 200k, hẹn thứ 6 trả','Ai đang nợ tớ?','Bỏ 100k vào hũ','Cuối tháng tớ có vượt ngân sách không?','Gợi ý tớ cách tiết kiệm'];
const md2html=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function actInfo(a){
  if(a.kind==='add_tx'){const c=matchCat(a.category,a.type);return[catEmo(c),a.note||c.name,`${a.type==='income'?'+':'−'}${fmt(a.amount)} · ${c.name} · ${matchWal(a.wallet).name||''} · ${dShort(a.date||today())}`]}
  if(a.kind==='add_debt'){const k=KIND[a.debtKind]?a.debtKind:'vay';return['📒',(a.dir==='out'?'Tớ nợ ':'')+(a.person||'?')+(a.dir==='out'?'':' nợ tớ'),`${KIND[k][a.dir==='out'?1:0]} · ${fmt(a.amount)}${a.interest>0?' + lãi '+fmtS(a.interest):''}${a.due?' · hạn '+dShort(a.due):''}${a.note?' · '+a.note:''}`]}
  if(a.kind==='add_saving'){const g=matchGoal(a.goal);return[g?g.emoji:'🫙',(a.amount<0?'Rút ':'Bỏ ')+fmt(Math.abs(a.amount||0)),g?(a.amount<0?'từ hũ ':'vào hũ ')+g.name:'Chưa có hũ tên “'+(a.goal||'')+'”']}
  if(a.kind==='add_payment')return['💸',`${a.person||'?'} trả ${fmt(a.amount)}`,'Ghi vào lịch sử trả nợ'];
  if(a.kind==='add_bill'){const mem=a.members&&a.members.length?a.members:[ME];return['🍕',a.title||'Hoá đơn',`${fmt(a.amount)} · ${a.group||'Nhóm mới'} · ${mem.length} người · ${a.payer===ME||!a.payer?'cậu trả':a.payer+' trả'}`]}
  return['📝','Thao tác','']}
function msgHtml(m,i){
  if(m.role==='me')return `<div class="msg me"><div class="bub">${esc(m.text)}</div></div>`;
  const acts=(m.actions||[]).map((a,j)=>{const[ic,t,sub]=actInfo(a);return `<div class="acard"><div class="ah"><i>${esc(ic)}</i><div><b>${esc(t)}</b><small>${esc(sub)}</small></div></div>
    ${a.st==='ok'?'<div class="adone">✓ Đã lưu</div>':a.st==='no'?'<div class="adone no">Đã bỏ qua</div>':`<div class="abtn"><button class="ok" data-act="actOk" data-m="${i}" data-a="${j}">Lưu</button>${a.kind==='add_tx'||a.kind==='add_debt'?`<button data-act="actEdit" data-m="${i}" data-a="${j}">Sửa</button>`:''}<button data-act="actNo" data-m="${i}" data-a="${j}">Bỏ</button></div>`}</div>`}).join('');
  return `<div class="msg bot"><span class="bav">${bunnySVG('happy',season())}</span><div class="bub">${md2html(m.text)}${acts}</div></div>`}
function chatHtml(){const hi={role:'bot',text:'Chào cậu 💗 Em là Bông nè!\nCậu cứ nhắn kiểu "trà sữa 45k", "Nam mượn tớ 200k" hay "chia bill lẩu 600k cho 3 người" là em soạn sẵn cho cậu bấm Lưu. Hỏi em chuyện chi tiêu cũng được luôn nha 🐰'};
  return [hi,...chat].map((m,i)=>i===0?msgHtml(m,-1):msgHtml(m,i-1)).join('')+(aiBusy?`<div class="msg bot"><span class="bav">${bunnySVG('normal',season())}</span><div class="bub typing"><span></span><span></span><span></span></div></div>`:'')}
function drawChat(){const l=$('#chatList');if(!l)return;l.innerHTML=chatHtml();const b=$('#sheetBody');requestAnimationFrame(()=>b.scrollTop=b.scrollHeight)}
function chatSheet(){$('#bubble').classList.remove('show');openSheet({title:'Bông 🐰 trợ lý của cậu',html:()=>`<div class="bhead">${bunnySVG(mood(),season())}<div><b>${esc(MOODTXT[mood()][0])}</b><span>${cfg.mode==='sheet'?'Dùng Gemini AI · em chỉ soạn, cậu bấm Lưu mới ghi':'Chế độ đơn giản (chưa nối AI)'}</span></div></div>
  <div class="chat" id="chatList">${chatHtml()}</div><div class="sug" id="sugRow" ${chat.length&&!pbSugOn?'hidden':''}>${SUG.map(s=>`<button data-act="chatSug">${esc(s)}</button>`).join('')}</div>
  <div class="stick">${pbHtml()}</div>`,
  bind:()=>{pbBind();const b=$('#sheetBody');requestAnimationFrame(()=>b.scrollTop=b.scrollHeight)}})}
function aiContext(){const m=ymOf(today()),list=txIn(m),{i,e}=sums(list),bc={};list.filter(t=>t.type==='expense').forEach(t=>{const n=cat(t.categoryId).name;bc[n]=(bc[n]||0)+t.amount});
  const f=forecast();
  return{ngonNgu:lang==='en'?'en':'vi',tenNguoiDung:PROF.name||'',homNay:today()+' ('+WDL[new Date().getDay()]+')',thang:m,thuNhap:i,chiTieu:e,conDu:i-e,chiTheoDanhMuc:Object.entries(bc).sort((a,b)=>b[1]-a[1]).map(([n,v])=>({danhMuc:n,tien:v})),
    duBaoCuoiThang:f.proj,chiTrungBinhNgay:Math.round(f.rate),
    baThangTruoc:[1,2,3].map(k=>{const mm=addMonth(m,-k);return{thang:mm,chi:spent(mm),thu:sums(txIn(mm)).i}}),
    nganSach:S.budgets.filter(b=>b.amount>0).map(b=>({danhMuc:b.categoryId?cat(b.categoryId).name:'TỔNG THÁNG',hanMuc:b.amount,daChi:spent(m,b.categoryId)})),
    danhMucChi:cats('expense').map(c=>c.name),danhMucThu:cats('income').map(c=>c.name),vi:wals().map(w=>({ten:w.name,soDu:balance(w)})),
    giaoDichGanDay:S.transactions.slice().sort(byTime).slice(0,40).map(t=>({ngay:t.date,loai:t.type==='income'?'thu':'chi',tien:t.amount,danhMuc:cat(t.categoryId).name,ghiChu:t.note})),
    khoanNoDangMo:S.debts.filter(d=>!d.closed).map(d=>({nguoi:d.person,huong:d.dir==='in'?'người đó nợ cậu':'cậu nợ người đó',loai:kindLabel(d),goc:d.amount,lai:interestOf(d),conLai:remainOf(d),han:d.due||''})),
    nhom:S.groups.map(g=>({ten:g.name,thanhVien:g.members,congNoVoiCau:meBal(g.id)})),
    batThuong:soiFind().map(f=>f.t),chuoiNgayVaoApp:streakInfo().cur,thuThach:S.challenges.map(c=>({ten:c.title,trangThai:chInfo(c).st})),
    huTietKiem:S.goals.map(g=>{const f=goalInfo(g);return{ten:g.name,mucTieu:g.target,daDeDanh:f.sv,han:g.deadline||'',moiNgayCan:f.perDay!=null?Math.round(f.perDay):null}}),
    khoanDinhKy:S.recurring.filter(r=>r.active).map(r=>({ten:r.name,tien:r.amount,ngay:r.day}))}}
/* v6: Bông tự trả lời các câu hỏi về sổ ngay trên máy (khi không có mạng hoặc chưa nối AI): khoảng thời gian + danh mục hoặc từ khoá */
const ASKQ=/bao nhieu|may (?:khoan|lan|tien)|nhieu nhat|tong (?:cong|chi|thu)|thong ke|liet ke|nhung gi|cai gi|tieu gi|chi gi|mua gi|an gi/;
function askRange(t){const td=today(),m=ymOf(td),y=+td.slice(0,4),mon=addDays(td,-((new Date(td+'T00:00:00').getDay()+6)%7));let x;const M=(k,l)=>[k+'-01',k+'-'+pad(dim(k)),l];
  if(/hom qua/.test(t))return[dayOff(1),dayOff(1),'Hôm qua'];if(/hom kia/.test(t))return[dayOff(2),dayOff(2),'Hôm kia'];if(/hom nay|bua nay|ngay nay/.test(t))return[td,td,'Hôm nay'];
  if(/tuan (?:truoc|roi|vua)/.test(t))return[addDays(mon,-7),addDays(mon,-1),'Tuần trước'];if(/tuan/.test(t))return[mon,addDays(mon,6),'Tuần này'];
  if(/thang (?:truoc|roi|vua)/.test(t))return M(addMonth(m,-1),'Tháng trước');if((x=/thang (\d{1,2})(?:\s*(?:\/|nam)\s*(20\d\d))?/.exec(t))&&+x[1]>=1&&+x[1]<=12){let yy=x[2]?+x[2]:y;if(!x[2]&&+x[1]>+m.slice(5))yy--;return M(yy+'-'+pad(+x[1]),'Tháng '+ +x[1]+(yy!==y?'/'+yy:''))}
  if(/nam (?:ngoai|truoc)/.test(t))return[y-1+'-01-01',y-1+'-12-31','Năm ngoái'];if(/nam nay|ca nam/.test(t))return[y+'-01-01',y+'-12-31','Năm nay'];return M(m,'Tháng này')}
function localAsk(text){const t=deac(text);if(!ASKQ.test(t))return null;const[A,B,lab]=askRange(t),inc=/thu nhap|kiem duoc|thu ve|nhan duoc|thu bao nhieu|luong/.test(t),tp=inc?'income':'expense',vb=inc?'thu':'chi';
  // phần còn lại của câu: tên danh mục hoặc từ khoá
  const rest=t.replace(/hom (?:qua|kia|nay)|(?:tuan|thang|nam) (?:truoc|roi|vua roi|vua|nay|ngoai|\d{1,2}(?:\s*(?:\/|nam)\s*20\d\d)?)|bao nhieu|nhieu nhat|tong cong|thong ke|liet ke|nhung gi|cai gi|[?!.,]/g,' ').replace(/(^|\s)(?:to|minh|toi|em|cau|bong|da|co|la|cho|vao|ve|het|tieu|chi|thu|nhap|kiem|duoc|mua|tien|khoan|may|lan|tong|gi|nao|the|vay|nhe|nha|di|trong|ca|cua)(?=\s|$)/g,' ').replace(/\s+/g,' ').trim();
  let L=S.transactions.filter(x=>x.type===tp&&x.date>=A&&x.date<=B),name='';if(rest){const c=cats(tp).find(c=>{const n=deac(c.name).split(/[\/,]/).map(z=>z.trim());return n.some(z=>z&&(rest===z||rest.includes(z)))});if(c){L=L.filter(x=>x.categoryId===c.id);name=c.name}else{const K=L.filter(x=>deac(x.note).includes(rest));if(K.length){L=K;name='“'+accentize(rest).text+'”'}else{const g=brain(accentize(rest).text,0,tp);if(g.sure){L=L.filter(x=>x.categoryId===g.categoryId);name=cat(g.categoryId).name}else return{reply:`${lab} em không thấy khoản ${vb} nào khớp “${rest}”.`}}}}
  if(!L.length)return{reply:`${lab} cậu chưa ${vb} khoản nào${name?' cho '+name:''} 🎈`};
  const sum=L.reduce((s,x)=>s+x.amount,0),big=L.slice().sort((a,b)=>b.amount-a.amount),bc={};L.forEach(x=>bc[x.categoryId]=(bc[x.categoryId]||0)+x.amount);const top=Object.entries(bc).sort((a,b)=>b[1]-a[1]).slice(0,3);
  let r=`${lab} cậu ${vb} **${fmt(sum)}**${name?' cho '+name:''}, ${L.length} khoản.`;if(!name&&top.length>1)r+='\n'+top.map(([k,v])=>`• ${cat(k).name}: ${fmtS(v)}`).join('\n');
  r+=`\nLớn nhất: ${big.slice(0,3).map(x=>`${x.note||cat(x.categoryId).name} ${fmtS(x.amount)} (${dmy(x.date)})`).join(', ')}.`;return{reply:r}}
function localBrain(text){const low=text.toLowerCase(),ask1=localAsk(text);if(ask1)return ask1;const P=parseAll(text),q=P[0]||parseQuick(text);
  if(P.length>1&&P.every(x=>x.amount>0))return{reply:`Em tách thành ${P.length} khoản, cậu bấm Lưu từng khoản nha 🐰`,actions:P.map(x=>({kind:'add_tx',type:x.type,amount:x.amount,category:cat(x.categoryId).name,date:x.date,note:x.note}))};
  if(/hũ|tiết kiệm|để dành/.test(low)&&q.amount&&S.goals.length){const g=S.goals.find(g=>low.includes(g.name.toLowerCase().split(' ')[0]))||S.goals[0];return{reply:'Em soạn sẵn rồi, cậu bấm Lưu để bỏ vào hũ nha 🫙',actions:[{kind:'add_saving',goal:g.name,amount:/rút/.test(low)?-q.amount:q.amount}]}}
  if(q.debt&&q.amount)return{reply:'Em soạn khoản nợ rồi nè, cậu kiểm tra rồi bấm Lưu nha 📒',actions:[{kind:'add_debt',person:q.debt.person,dir:q.debt.dir,debtKind:/mượn/i.test(q.note)?'muon':/ứng/i.test(q.note)?'ung':'vay',amount:q.amount,note:''}]};
  if(/nợ|mượn|vay/.test(low)&&q.amount){const nm=([...text.matchAll(/([A-ZĐ][\p{L}]+)/gu)].map(x=>x[1]).find(w=>!/^(Tớ|Tôi|Mình|Em|Anh|Chị|Cậu|Bạn|Hôm|Nay|Mai|Hôm qua|Cho|Trả|Vay|Mượn|Nợ)$/.test(w))||'Bạn');return{reply:'Em soạn khoản nợ rồi nè, cậu kiểm tra rồi bấm Lưu nha 📒',actions:[{kind:'add_debt',person:nm,dir:/tớ nợ|mình nợ|tôi nợ|tớ mượn|tớ vay/.test(low)?'out':'in',debtKind:/mượn/.test(low)?'muon':/ứng/.test(low)?'ung':'vay',amount:q.amount,note:''}]}}
  if(q.amount)return{reply:'Em soạn sẵn rồi nè, cậu bấm Lưu nha 🐰',actions:[{kind:'add_tx',type:q.type,amount:q.amount,category:cat(q.categoryId).name,date:q.date,note:q.note}]};
  if(/nợ/.test(low)){const o=S.debts.filter(d=>!d.closed&&d.dir==='in');return{reply:o.length?'Đang nợ cậu nè:\n'+o.map(d=>`• ${d.person}: ${fmt(remainOf(d))}`).join('\n'):'Hiện chưa ai nợ cậu hết 🎈'}}
  const m=ymOf(today()),bc={};txIn(m).filter(t=>t.type==='expense').forEach(t=>{const n=cat(t.categoryId).name;bc[n]=(bc[n]||0)+t.amount});const top=Object.entries(bc).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return{reply:(top.length?`Tháng này cậu chi nhiều nhất cho **${top[0][0]}** (${fmt(top[0][1])})${top[1]?`, sau đó là ${top[1][0]} (${fmtS(top[1][1])})`:''}. Dự báo cuối tháng khoảng ${fmtS(forecast().proj)} nha.`:'Tháng này chưa có khoản chi nào nè.')+'\n\n(Em đang ở chế độ đơn giản. Khi app có trạm Bông, em sẽ hiểu cậu hơn nha 💗)'}}
async function sendChat(text){text=String(text||'').trim();if(!text||aiBusy)return;
  chat.push({role:'me',text});aiBusy=true;saveChat();drawChat();const my=++chatTok;pbGen(true);const sr=$('#sugRow');if(sr&&!pbSugOn)sr.hidden=true;
  let res;
  try{const msgs=chat.slice(-12).map(m=>({role:m.role,text:m.text}));
    if(cfg.mode==='sheet'){let r=await api({action:'ai',model:pbModel,messages:msgs,context:aiContext()});if(!r.ok&&r.error==='nokey'&&cfgBongUrl())r=await bongChat(msgs,aiContext(),pbModel);if(!r.ok)throw new Error(r.error);res=r}
    else if(cfgBongUrl()){res=await bongChat(msgs,aiContext(),pbModel)}else{await new Promise(r=>setTimeout(r,500));res=localBrain(text)}}
  catch(e){const msg=String(e.message||e);res={reply:msg==='nokey'?'Em chưa có khoá Gemini nên chưa trả lời thông minh được 🥺 Cậu dán khoá vào dòng GEMINI_API_KEY trong Code.gs rồi triển khai lại nha. Trong lúc chờ, em vẫn ghi giúp được nè:\n\n'+localBrain(text).reply:msg==='offline'?'(Đang mất mạng nên em trả lời theo sổ trên máy)\n\n'+localBrain(text).reply:'Em chưa trả lời được 🥺\n'+errText(msg),actions:msg==='nokey'||msg==='offline'?localBrain(text).actions:[]}}
  if(my!==chatTok)return;aiBusy=false;pbGen(false);snd('bongReply');chat.push({role:'bot',text:String(res.reply||'…'),actions:(res.actions||[]).filter(a=>a&&a.kind).map(a=>({...a,st:''}))});saveChat();drawChat()}
function runAction(a){
  if(a.kind==='add_tx'){if(!(a.amount>0))throw new Error('Thiếu số tiền');const type=a.type==='income'?'income':'expense',c=matchCat(a.category,type);
    const row={id:uid(),date:/^\d{4}-\d{2}-\d{2}$/.test(a.date||'')?a.date:today(),type,amount:Math.round(a.amount),categoryId:c.id,walletId:matchWal(a.wallet).id,note:String(a.note||'').slice(0,80),recurringId:'',receipt:'',createdAt:Date.now()};
    put('transactions',row);if(type==='expense')setTimeout(()=>checkBudget(row),1500);return 'Đã ghi '+(type==='income'?'+':'−')+fmt(row.amount)}
  if(a.kind==='add_debt'){if(!(a.amount>0)||!a.person)throw new Error('Thiếu tên hoặc số tiền');
    put('debts',{id:uid(),person:String(a.person).trim(),dir:a.dir==='out'?'out':'in',kind:KIND[a.debtKind]?a.debtKind:'vay',amount:Math.round(a.amount),interest:Math.round(a.interest||0),date:today(),due:/^\d{4}-\d{2}-\d{2}$/.test(a.due||'')?a.due:'',walletId:'',note:String(a.note||''),closed:false,createdAt:Date.now()});return 'Đã ghi vào sổ nợ 📒'}
  if(a.kind==='add_payment'){const n=String(a.person||'').toLowerCase().trim(),d=S.debts.filter(x=>!x.closed&&x.person.toLowerCase().includes(n)).sort((x,y)=>(x.createdAt||0)-(y.createdAt||0))[0];
    if(!d)throw new Error('Không tìm thấy khoản nợ đang mở của '+a.person);return addPay(d,Math.round(a.amount)||remainOf(d),today(),'')?'Đã trả hết 🎉':'Đã ghi lần trả'}
  if(a.kind==='add_bill'){if(!(a.amount>0))throw new Error('Thiếu tổng tiền');let mem=[...new Set((a.members||[]).map(s=>String(s).trim()).filter(Boolean).map(s=>/^(tôi|tớ|mình|em|cậu)$/i.test(s)?ME:s))];if(!mem.includes(ME))mem.unshift(ME);
    let g=S.groups.find(x=>a.group&&x.name.toLowerCase()===String(a.group).toLowerCase());
    if(!g){g={id:uid(),name:a.group||('Nhóm '+mem.filter(n=>n!==ME).join(', ')).slice(0,40),emoji:'🍕',members:mem,createdAt:Date.now()};put('groups',g)}
    else{const add=mem.filter(n=>!g.members.includes(n));if(add.length){g={...g,members:[...g.members,...add]};put('groups',g)}}
    const payer=!a.payer||/^(tôi|tớ|mình|em|cậu)$/i.test(a.payer)?ME:a.payer;let shares={};
    if(a.shares&&a.shares.length){a.shares.forEach(s=>{const n=/^(tôi|tớ|mình|em|cậu)$/i.test(s.name)?ME:s.name;shares[n]=Math.round(s.amount)||0})}else shares=equalShares(Math.round(a.amount),mem,payer);
    saveBill({id:null,groupId:g.id,title:a.title||'Hoá đơn',total:Math.round(a.amount),date:today(),payer,shares,paid:[],mine:true,catId:guessCat(a.title)||'c0'});return 'Đã thêm hoá đơn vào nhóm '+g.name}
  if(a.kind==='add_saving'){const g=matchGoal(a.goal);if(!g)throw new Error('Không tìm thấy hũ "'+(a.goal||'')+'". Tạo hũ trong Tiện ích trước');if(!a.amount)throw new Error('Thiếu số tiền');
    if(a.amount<0&&-a.amount>savedOf(g))throw new Error('Trong hũ chỉ còn '+fmt(savedOf(g)));addSave(g,a.amount,a.note||'','');return (a.amount<0?'Đã rút ':'Đã bỏ ')+fmtS(Math.abs(a.amount))+(a.amount<0?' từ hũ ':' vào hũ ')+g.name}
  throw new Error('Không hiểu thao tác')}
function matchGoal(n){n=String(n||'').toLowerCase().trim();const G=S.goals;return G.find(g=>g.name.toLowerCase()===n)||G.find(g=>n&&(g.name.toLowerCase().includes(n)||n.includes(g.name.toLowerCase())))||(G.length===1?G[0]:null)}

/* ===== 13-layout-goals.js ===== */
/* ---------- tuỳ chỉnh giao diện ---------- */
const LAYDEF={home:[['alerts','⚠️','Cảnh báo (vượt ngân sách, hạn nợ)'],['hero','💳','Thẻ tổng chi tháng'],['trip','🧳','Chuyến đi sắp tới hoặc đang đi'],['forecast','🔮','Dự báo cuối tháng'],['budget','🎯','Ngân sách'],['streak','🔥','Chuỗi ngày ghi chép'],['goals','🫙','Hũ tiết kiệm'],['wallets','👛','Ví của tui'],['recent','🕒','Giao dịch gần đây']],
  stats:[['wrap','🎁','Nút xem Wrapped tháng'],['bar','📊','Biểu đồ ngày / tuần / tháng'],['donut','🍩','Biểu đồ theo danh mục'],['cmp','⚖️','So với tháng trước'],['hours','⏰','Giờ hay tiêu tiền'],['worth','💎','Tổng tài sản'],['cal','📅','Lịch chi tiêu'],['kpi','📌','Chỉ số tháng']]};
let LAYC=LS.get('ct_layout',{});
function lay(tab,all){const def=LAYDEF[tab].map(x=>x[0]),c=LAYC[tab]||{},ord=(c.order||[]).filter(k=>def.includes(k));def.forEach((k,i)=>{if(!ord.includes(k)){const pv=def.slice(0,i).reverse().find(p=>ord.includes(p));ord.splice(pv?ord.indexOf(pv)+1:0,0,k)}});return all?ord:ord.filter(k=>!(c.hide||[]).includes(k))}
const layOpt=(k,d=true)=>LAYC[k]===undefined?d:LAYC[k];
function saveLay(){LS.set('ct_layout',LAYC);const b=$('#bunny');if(b)b.style.display=layOpt('bunny')?'':'none';render()}
let layTab='home';
function layoutSheet(){openSheet({title:'Tuỳ chỉnh giao diện',html:()=>{const ord=lay(layTab,true),hide=(LAYC[layTab]||{}).hide||[],info=k=>LAYDEF[layTab].find(x=>x[0]===k);
  return `<div class="seg">${[['home','Trang chủ'],['stats','Thống kê']].map(([k,t])=>`<button class="${layTab===k?'on':''}" data-act="layTab" data-t="${k}">${t}</button>`).join('')}</div>
  <p class="note">Bấm ↑ ↓ để đổi thứ tự, gạt công tắc để ẩn/hiện.</p>
  <div class="lay">${ord.map((k,i)=>{const[,ic,t]=info(k),on=!hide.includes(k);return `<div class="lrow ${on?'':'off'}"><i>${ic}</i><span>${t}</span>
    <button class="ib" data-act="layMv" data-k="${k}" data-d="-1" ${i?'':'disabled'} aria-label="Lên">↑</button><button class="ib" data-act="layMv" data-k="${k}" data-d="1" ${i<ord.length-1?'':'disabled'} aria-label="Xuống">↓</button>
    <div class="tog"><button class="${on?'on':''}" data-act="layHide" data-k="${k}" aria-label="Ẩn/hiện"></button></div></div>`}).join('')}</div>
  <div class="ct" style="margin-top:16px">Linh vật Bông</div>
  <div class="tog">Hiện Bông ở góc màn hình<button class="${layOpt('bunny')?'on':''}" data-act="layOpt" data-k="bunny"></button></div>
  <div class="tog">Bông chào mỗi ngày<button class="${layOpt('greet')?'on':''}" data-act="layOpt" data-k="greet"></button></div>
  <p class="note">Ẩn Bông thì vẫn chat được trong Cài đặt → Trò chuyện với Bông.</p>
  <button class="btn ghost" data-act="layReset">Khôi phục mặc định</button>`}})}

/* ---------- quy đổi ---------- */
const UNITDEF=[{e:'🍜',n:'tô phở',p:45000},{e:'🧋',n:'ly trà sữa',p:40000},{e:'⏰',n:'giờ làm thêm',p:25000}];
let UNITS=LS.get('ct_units',null)||UNITDEF;
const nfmt=x=>x>=100?Math.round(x).toLocaleString('vi-VN'):String(+x.toFixed(x<10?1:0)).replace('.',',');
function conv(a,max=2){a=+a||0;if(a<=0||!UNITS.length)return '';return '≈ '+UNITS.filter(u=>u.p>0).slice(0,max).map(u=>`${nfmt(a/u.p)} ${u.n} ${u.e}`).join(' · ')}
function unitsSheet(){const L=UNITS.map(u=>({...u}));openSheet({title:'Đơn vị quy đổi',L,html:()=>`<p class="note">Mỗi khoản tiền sẽ được quy ra mấy món này. Sửa giá cho đúng với cậu (ví dụ lương làm thêm 1 giờ).</p>
  ${L.map((u,i)=>`<div class="urow"><input class="inp" data-ue="${i}" value="${esc(u.e)}" maxlength="4" style="width:58px;text-align:center;font-size:20px"><input class="inp" data-un="${i}" value="${esc(u.n)}" maxlength="24" placeholder="tên"><input class="inp num" data-up="${i}" inputmode="decimal" value="${u.p?Math.round(u.p).toLocaleString('vi-VN'):''}" placeholder="giá" style="width:110px"><button class="ib" data-act="unDel" data-i="${i}" aria-label="Xoá">✕</button></div>`).join('')}
  <button class="btn ghost" data-act="unAdd">+ Thêm đơn vị</button><button class="btn" data-act="unSave">Lưu</button><button class="btn red" data-act="unReset" style="color:var(--blueInk)">Dùng mặc định</button>`,
  sync:()=>{L.forEach((u,i)=>{u.e=$(`[data-ue="${i}"]`).value.trim()||'💰';u.n=$(`[data-un="${i}"]`).value.trim();u.p=parseMoney($(`[data-up="${i}"]`).value)||0})}})}

/* ---------- hũ tiết kiệm ---------- */
const JARC=[['#ff8fb6','#ffc9db'],['#7fa4ff','#c9d9ff'],['#5fcf9f','#c3f0dc'],['#a88bff','#ddd2ff'],['#ffb84d','#ffe0a8']];
const savedOf=g=>S.saves.reduce((s,x)=>x.goalId===g.id?s+x.amount:s,0);
function goalInfo(g){const sv=savedOf(g),pct=g.target?Math.max(0,Math.min(1,sv/g.target)):0,left=g.deadline?daysTo(g.deadline):null,need=Math.max(0,g.target-sv);
  return{sv,pct,need,left,done:sv>=g.target&&g.target>0,perDay:left!=null&&left>0?need/left:null}}
let jarN=0;
function jarSVG(g,size=90){const{pct}=goalInfo(g),c=JARC[(+g.color||0)%JARC.length],id='jc'+(++jarN),top=28,h=84,y=top+h*(1-pct);
  return `<svg viewBox="0 0 100 120" width="${size}" height="${size*1.2}" aria-hidden="true"><defs><clipPath id="${id}"><rect x="14" y="${top}" width="72" height="${h}" rx="20"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}" stop-opacity=".7"/><stop offset="1" stop-color="${c[0]}"/></linearGradient></defs>
  <ellipse cx="50" cy="116" rx="34" ry="3.5" fill="rgba(120,110,200,.18)"/>
  <rect x="14" y="${top}" width="72" height="${h}" rx="20" fill="rgba(255,255,255,.6)" stroke="${c[0]}" stroke-opacity=".45" stroke-width="2"/>
  <g clip-path="url(#${id})">${pct>0?`<g class="wave" style="transform-origin:0 0"><path d="M-100 ${y} q12.5 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V130 H-100z" fill="url(#${id}g)"/><path d="M-100 ${y} q12.5 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/></g>`:''}
    ${pct>0?`<circle cx="32" cy="${Math.min(104,y+18)}" r="2.2" fill="#fff" opacity=".7"/><circle cx="62" cy="${Math.min(106,y+30)}" r="1.6" fill="#fff" opacity=".6"/>`:''}</g>
  <path d="M24 38 q-3 26 0 52" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75" fill="none"/>
  <rect x="22" y="14" width="56" height="16" rx="6" fill="${c[0]}"/><rect x="22" y="14" width="56" height="5" rx="2.5" fill="#fff" opacity=".35"/>
  <text x="50" y="${top+h/2+9}" text-anchor="middle" font-size="26">${esc(g.emoji||'🫙')}</text></svg>`}
function goalsCard(){const G=S.goals.slice().sort((a,b)=>((b.pinned?1:0)-(a.pinned?1:0))||(goalInfo(a).done-goalInfo(b).done)||((a.deadline||'9')<(b.deadline||'9')?-1:1));
  return `<div class="card"><div class="ct"><span>${ico('🫙')}Hũ tiết kiệm</span> <a href="#" data-act="goalTab">Xem tất cả</a></div>
  ${G.length?`<div class="jars">${G.slice(0,6).map(g=>{const f=goalInfo(g);return `<button class="jar" data-act="goalView" data-id="${esc(g.id)}">${jarSVG(g,74)}<b>${g.pinned?'💗 ':''}${esc(g.name)}</b><span class="num">${Math.round(f.pct*100)}%${f.done?' 🎉':f.perDay!=null?' · '+fmtS(f.perDay)+'/ngày':''}</span></button>`}).join('')}</div>`
  :`<p class="note" style="margin:0">Đặt mục tiêu như "Đà Lạt tháng 3 · 5tr", em tính giúp mỗi ngày cần để dành bao nhiêu.</p><button class="btn ghost" data-act="goalEdit">+ Tạo hũ đầu tiên</button>`}</div>`}
function vGoals(){const G=S.goals,tot=G.reduce((s,g)=>s+savedOf(g),0),tar=G.reduce((s,g)=>s+g.target,0);
  const open=G.filter(g=>!goalInfo(g).done),done=G.filter(g=>goalInfo(g).done);
  const card=g=>{const f=goalInfo(g);return `<button class="gjar" data-act="goalView" data-id="${esc(g.id)}">${jarSVG(g,96)}<b>${esc(g.name)}</b><span class="num">${fmtS(f.sv)} / ${fmtS(g.target)}</span>
    <small>${f.done?'🎉 Đầy hũ rồi!':f.left==null?'Không đặt hạn':f.left<0?'Quá hạn '+(-f.left)+' ngày':f.left===0?'Hôm nay là hạn':`Còn ${f.left} ngày · ${fmtS(f.perDay)}/ngày`}</small></button>`};
  return `<div class="dsum"><div class="ds in"><span>Đã để dành</span><b class="num">${fmt(tot)}</b></div><div class="ds out" style="background:linear-gradient(135deg,#e6dcff,#dae8ff);color:#3a3080"><span>Tổng mục tiêu</span><b class="num">${fmt(tar)}</b></div></div>
  ${open.length?`<div class="gjars">${open.map(card).join('')}</div>`:`<div class="list">${empty(G.length?'Hũ nào cũng đã đủ tiền.':'Chưa có hũ nào. Tạo hũ đầu tiên để bắt đầu để dành.')}</div>`}
  <button class="btn" data-act="goalEdit">+ Tạo hũ mới</button>
  ${done.length?`<div class="ct" style="margin-top:18px">Đã hoàn thành</div><div class="gjars">${done.map(card).join('')}</div>`:''}`}
function goalView(id){openSheet({title:'Hũ tiết kiệm',html:()=>{const g=S.goals.find(x=>x.id===id);if(!g)return empty('Hũ đã bị xoá.');const f=goalInfo(g),hist=S.saves.filter(x=>x.goalId===id).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.createdAt||0)-(a.createdAt||0));
  return `<div class="dhead"><div class="bigjar">${jarSVG(g,130)}</div><h3>${esc(g.name)}</h3><div class="amtd num" style="color:${JARC[(+g.color||0)%5][0]}">${fmt(f.sv)}</div><p>trên mục tiêu <b class="num">${fmt(g.target)}</b> · ${Math.round(f.pct*100)}%</p></div>
  ${f.done?`<div class="banner" style="background:#d9f5e7;color:#1f5a40;justify-content:center">🎉 Hũ đã đủ tiền</div>`:`<div class="kpis" style="margin:10px 0">
    <div class="kpi"><span>Còn thiếu</span><b class="num">${fmtS(f.need)}</b></div>
    <div class="kpi"><span>${f.left==null?'Hạn':'Còn lại'}</span><b>${f.left==null?'Chưa đặt':f.left<0?'Quá hạn':f.left+' ngày'}</b>${g.deadline?`<small>${fmtD(g.deadline)}</small>`:''}</div>
    ${f.perDay!=null?`<div class="kpi"><span>Mỗi ngày cần</span><b class="num">${fmtS(f.perDay)}</b></div><div class="kpi"><span>Mỗi tuần cần</span><b class="num">${fmtS(f.perDay*7)}</b><small class="num">≈ ${fmtS(f.perDay*30)}/tháng</small></div>`:''}</div>
    <div class="chips qadd">${[20000,50000,100000,200000].map(v=>`<button data-act="saveQuick" data-id="${esc(id)}" data-v="${v}">+${fmtS(v)}</button>`).join('')}<button data-act="saveAdd" data-id="${esc(id)}">Số khác…</button></div>`}
  <div class="ct" style="margin-top:14px">Lịch sử</div>${hist.length?hist.map(x=>`<div class="prow"><span>${fmtD(x.date)}${x.note?' · '+esc(x.note):''}</span><b class="num ${x.amount<0?'amt exp':'amt inc'}">${x.amount<0?'−':'+'}${fmt(Math.abs(x.amount))}</b><button class="ib" data-act="saveDel" data-id="${esc(x.id)}" aria-label="Xoá">✕</button></div>`).join(''):'<p class="note">Chưa bỏ đồng nào vào hũ.</p>'}
  <div class="two"><button class="btn ghost" data-act="saveAdd" data-id="${esc(id)}" data-w="1">Rút ra</button><button class="btn ghost" data-act="goalEdit" data-id="${esc(id)}">Sửa hũ</button></div>
  <button class="btn red" data-act="goalDel" data-id="${esc(id)}">Xoá hũ</button>`}})}
function goalEdit(g){const x=g?{...g}:{id:null,name:'',emoji:'🌸',target:0,deadline:'',color:S.goals.length%JARC.length,pinned:false};
  openSheet({title:g?'Sửa hũ':'Hũ tiết kiệm mới',x,html:()=>`${u41Card(x)}
  <div class="two"><div><label class="f">Biểu tượng</label><input class="inp" id="goE" value="${esc(x.emoji)}" maxlength="4" style="font-size:22px;text-align:center"></div><div><label class="f">Tên mục tiêu</label><input class="inp" id="goN" value="${esc(x.name)}" maxlength="40" placeholder="VD: Đà Lạt tháng 3"></div></div>
  <div class="two"><div><label class="f">Số tiền mục tiêu</label><input class="inp num" id="goT" inputmode="decimal" value="${x.target?Math.round(x.target).toLocaleString('vi-VN'):''}" placeholder="VD: 5tr"></div><div><label class="f">Hạn (tuỳ chọn)</label><input class="inp" type="date" id="goD" value="${x.deadline||''}"></div></div>
  <div style="display:flex;justify-content:center;margin-top:14px"><button type="button" class="u41-add" data-act="goSave"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>Lưu hũ</span><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Đã lưu</span></button></div>`,
  bind:u41Bind,sync:()=>{x.emoji=$('#goE').value.trim()||'🫙';x.name=$('#goN').value.trim();x.target=parseMoney($('#goT').value);x.deadline=$('#goD').value}})}
/* v3.4: bỏ tiền vào hũ mặc định trừ từ ví dùng lần trước (hoặc ví đầu tiên) để tổng tài sản không tăng ảo */
const saveWal=()=>{const id=LS.get('ct_savewal',null);if(id==='')return '';const w=wals();return (w.find(x=>x.id===id)||w[0]||{id:''}).id};
function saveAddSheet(id,withdraw){const g=S.goals.find(x=>x.id===id);if(!g)return;
  openSheet({title:(withdraw?'Rút từ hũ ':'Bỏ vào hũ ')+g.name,html:()=>`<label class="f">Số tiền</label><input class="inp num" id="svA" inputmode="decimal" placeholder="VD: 100k">
  <label class="f">Ghi chú</label><input class="inp" id="svN" maxlength="60" placeholder="${withdraw?'VD: rút mua vé':'VD: tiết kiệm tuần này'}">
  <label class="f">${withdraw?'Trả lại vào ví':'Lấy từ ví'}</label><select class="inp" id="svW"><option value="">Không tính vào ví (tiền ngoài)</option>${wals().map(w=>`<option value="${esc(w.id)}"${w.id===saveWal()?' selected':''}>${esc(w.emoji+' '+w.name)}</option>`).join('')}</select>
  <button class="btn" data-act="svSave" data-id="${esc(id)}" data-w="${withdraw?1:''}">${withdraw?'Rút ra':'Bỏ vào hũ'}</button>`})}
function addSave(g,amount,note,walletId){const before=goalInfo(g).done;put('saves',{id:uid(),goalId:g.id,amount:Math.round(amount),date:today(),note:note||'',walletId:walletId||'',createdAt:Date.now()});
  if(!before&&goalInfo(g).done){setTimeout(()=>{confetti();toast('🎉 Hũ "'+g.name+'" đã đủ tiền')},350);return true}return false}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('div');c.className='confetti';const R=(a,b)=>a+Math.random()*(b-a),col=['#ff8fb6','#7fa4ff','#ffd24a','#6fd3a8','#b99bff'];
  c.innerHTML=Array.from({length:60},()=>`<i style="left:${R(0,100)}%;background:${col[Math.floor(R(0,5))]};width:${R(6,10)}px;height:${R(8,14)}px;animation-duration:${R(1.8,3.2)}s;animation-delay:${R(0,.4)}s;--dx:${R(-80,80)}px;--rot:${R(200,720)}deg"></i>`).join('');document.body.appendChild(c);setTimeout(()=>c.remove(),3800)}

/* ===== 14-wrapped.js ===== */
/* ---------- Wrapped ---------- */
const VERB={c0:['ăn','bữa'],c1:['uống','ly'],c2:['đi','chuyến'],c3:['mua','món'],c5:['chơi','lần']};
const PERSONA={c0:['Thánh ăn uống','🍜'],c1:['Tín đồ trà sữa','🧋'],c2:['Phượt thủ đường phố','🛵'],c3:['Chiến thần săn sale','🛍️'],c4:['Người gánh hoá đơn','🏠'],c5:['Dân chơi hệ giải trí','🎮'],c6:['Người thương bản thân','💊'],c7:['Mọt sách chăm chỉ','📚']};
function wrapData(m){const ex=txIn(m).filter(t=>t.type==='expense');if(!ex.length)return null;
  const total=ex.reduce((s,t)=>s+t.amount,0),prev=spent(addMonth(m,-1)),bc={};ex.forEach(t=>bc[t.categoryId]=(bc[t.categoryId]||0)+t.amount);
  const cats_=Object.entries(bc).sort((a,b)=>b[1]-a[1]),notes={};ex.forEach(t=>{const k=(t.note||'').trim().toLowerCase();if(k&&!t.recurringId){(notes[k]=notes[k]||{n:0,s:0,c:t.categoryId,label:t.note.trim()}).n++;notes[k].s+=t.amount}});
  const fav=Object.values(notes).sort((a,b)=>b.n-a.n)[0];
  const wd=[0,0,0,0,0,0,0],wc=[0,0,0,0,0,0,0];ex.forEach(t=>wd[new Date(t.date+'T00:00:00').getDay()]+=t.amount);
  const last=m===ymOf(today())?new Date().getDate():dim(m),daily={};ex.forEach(t=>daily[t.date]=(daily[t.date]||0)+t.amount);
  for(let d=1;d<=last;d++)wc[new Date(m+'-'+pad(d)+'T00:00:00').getDay()]++;
  const wavg=wd.map((v,i)=>wc[i]?v/wc[i]:0),maxWd=wavg.indexOf(Math.max(...wavg));
  let zero=0;for(let d=1;d<=last;d++)if(!daily[m+'-'+pad(d)])zero++;
  const topDay=Object.entries(daily).sort((a,b)=>b[1]-a[1])[0],big=ex.slice().sort((a,b)=>b.amount-a.amount)[0],tb=budget('');
  const per=tb&&total<=tb*.85?['Bậc thầy tiết kiệm','💗']:PERSONA[cats_[0][0]]||['Người chi tiêu bí ẩn','✨'];
  const top3=ex.slice().sort((a,b)=>b.amount-a.amount).slice(0,3),logged=new Set(txIn(m).map(t=>t.date)).size;
  return{m,total,count:ex.length,prev,cats:cats_,fav:fav&&fav.n>=3?fav:null,wavg,maxWd,zero,last,topDay,big,tb,per,inc:sums(txIn(m)).i,daily,top3,logged,avg:total/last}}
const WPAL=[['#2a2468','#6a45d1','#ffd36e'],['#ff6f9f','#ffad63','#fff3b0'],['#14214f','#3b5fd8','#9fe7ff'],['#0f4a46','#2fb38a','#d7ffb0'],['#4b1e5c','#c0479b','#ffc2e0'],['#1f1747','#ff7a59','#ffe08a'],['#103d63','#4aa3df','#c9f0ff'],['#3a1f63','#7b5cff','#ff9fd0'],['#2b2a6b','#ff7aa8','#ffe08a']];
function wDeco(k){const p=WPAL[k%WPAL.length],R=(a,b)=>a+Math.random()*(b-a),sh=['<circle cx="50" cy="50" r="46"/>','<circle cx="50" cy="50" r="40" fill="none" stroke-width="9"/>','<path d="M50 4l12 34 34 12-34 12-12 34-12-34L4 50l34-12z"/>','<rect x="14" y="14" width="72" height="72" rx="22"/>','<path d="M8 60c14-30 28 30 42 0s28 30 42 0" fill="none" stroke-width="9" stroke-linecap="round"/>','<path d="M50 88S10 62 10 36a20 20 0 0 1 40-6 20 20 0 0 1 40 6c0 26-40 52-40 52z"/>'];
  return `<div class="wdeco" aria-hidden="true">${Array.from({length:9},(_,i)=>{const c=i%3===0?p[2]:i%3===1?'#ffffff':p[1],z=R(26,120),sv=sh[Math.floor(R(0,sh.length))];return `<svg viewBox="0 0 100 100" style="left:${R(-8,92)}%;top:${R(-6,94)}%;width:${z}px;height:${z}px;fill:${c};stroke:${c};opacity:${R(.12,.35).toFixed(2)};animation-duration:${R(7,14).toFixed(1)}s;animation-delay:-${R(0,6).toFixed(1)}s;--r:${R(-40,40).toFixed(0)}deg">${sv}</svg>`}).join('')}${Array.from({length:7},()=>`<i class="wsp" style="left:${R(4,96)}%;top:${R(4,96)}%;animation-delay:-${R(0,3).toFixed(1)}s"></i>`).join('')}</div>`}
const wNum=(v,f='fmt')=>`<b class="wcount num" data-v="${Math.round(v)}" data-f="${f}">0</b>`;
function wrapSlides(d){const mon='tháng '+Number(d.m.slice(5)),Mon='Tháng '+Number(d.m.slice(5)),c1=cat(d.cats[0][0]),pct=Math.round(d.cats[0][1]/d.total*100),ch=d.prev?Math.round((d.total-d.prev)/d.prev*100):null,nm=esc(PROF.name&&PROF.name!=='Cậu'?PROF.name:'cậu');
  const S_=[],add=(h,o={})=>S_.push({k:S_.length,h,...o});
  add(`<p class="wk">Sổ chi tiêu · Wrapped</p><div class="wbig hop">${bunnySVG('happy',season())}</div><h2 class="wtitle">${Mon}<br>của ${nm}</h2><p>Cùng xem lại tháng vừa rồi.</p>`,{hint:1});
  add(`<p class="wk">Tổng chi ${mon}</p><div class="wnum">${wNum(d.total)}</div><div class="wchips"><span>${d.count} khoản chi</span><span>~${fmtS(d.avg)}/ngày</span>${ch!=null?`<span class="${ch>0?'up':'down'}">${ch>0?'▲':'▼'} ${Math.abs(ch)}% so với tháng trước</span>`:''}</div>${UNITS.length?`<p class="wsub">${conv(d.total,1)}</p>`:''}`);
  const tot=d.cats.reduce((a,c)=>a+c[1],0),RR=70,C=2*Math.PI*RR;let off=0;
  const ring=d.cats.slice(0,6).map(([id,v],i)=>{const L=v/tot*C,g=d.cats.length>1?2:0,el=`<circle cx="90" cy="90" r="${RR}" fill="none" stroke="${esc(cat(id).color)}" stroke-width="24" stroke-dasharray="${Math.max(0,L-g)} ${C}" stroke-dashoffset="${-off}" style="--len:${Math.max(0,L-g)};animation-delay:${.25+i*.18}s" transform="rotate(-90 90 90)"/>`;off+=L;return el}).join('');
  add(`<p class="wk">Tiền đi đâu nhiều nhất</p><div class="wring"><svg viewBox="0 0 180 180">${ring}</svg><div class="wrc">${catIco(c1)}<b>${pct}%</b></div></div><h2>${esc(c1.name)}</h2>
    <div class="wbars">${d.cats.slice(0,4).map(([id,v],i)=>`<div style="animation-delay:${.6+i*.12}s"><span>${catIco(cat(id),1)}${esc(cat(id).name)}</span><i><em style="width:${Math.max(5,v/d.cats[0][1]*100)}%;background:${esc(cat(id).color)};animation-delay:${.7+i*.12}s"></em></i><small>${fmtS(v)}</small></div>`).join('')}</div>`);
  if(d.fav){const v=VERB[d.fav.c]||['chi cho','lần'];add(`<p class="wk">Món quen nhất</p><div class="wemo hop">${catIco(cat(d.fav.c))}</div><h2>${esc(d.fav.label)}</h2><div class="wnum sm">${wNum(d.fav.n,'n')} <small>${v[1]}</small></div><p>tổng cộng <b class="num">${fmt(d.fav.s)}</b></p>`)}
  const mx=Math.max(...d.wavg,1),order=[1,2,3,4,5,6,0];
  add(`<p class="wk">Nhịp tiêu trong tuần</p><h2>${WDL[d.maxWd]} là ngày tốn nhất</h2><p>trung bình <b class="num">${fmt(d.wavg[d.maxWd])}</b> mỗi ${WDL[d.maxWd].toLowerCase()}</p>
    <div class="wweek">${order.map((i,k)=>`<div><i style="height:${Math.max(4,d.wavg[i]/mx*100)}%;animation-delay:${.3+k*.08}s" class="${i===d.maxWd?'on':''}"></i><span>${WD[i]}</span></div>`).join('')}</div>`);
  if(d.top3.length>=2){const t3=d.top3,ord=[1,0,2].filter(i=>t3[i]),hh=[70,100,50];
    add(`<p class="wk">Ba khoản lớn nhất</p><div class="wpod">${ord.map((i,k)=>{const t=t3[i];return `<div class="p${i+1}" style="animation-delay:${.3+k*.2}s"><div class="pic">${catIco(cat(t.categoryId))}</div><b>${esc((t.note||cat(t.categoryId).name).slice(0,22))}</b><small class="num">${fmtS(t.amount)}</small><i style="height:${hh[i]}px">${i+1}</i></div>`}).join('')}</div><p class="wsub">${dlabel(t3[0].date)}</p>`)}
  const first=(new Date(d.m+'-01T00:00:00').getDay()+6)%7,days=dim(d.m),dmx=Math.max(...Object.values(d.daily),1);
  add(`<p class="wk">Ngày không tiêu đồng nào</p><div class="wnum">${wNum(d.zero,'n')} <small>ngày</small></div>
    <div class="wcal">${'<i class="e"></i>'.repeat(first)}${Array.from({length:days},(_,k)=>{const ds=d.m+'-'+pad(k+1),v=d.daily[ds]||0,fut=k+1>d.last;return `<i class="${fut?'f':v?'s':'z'}" style="${v?`--a:${(.35+.65*v/dmx).toFixed(2)};`:''}animation-delay:${(.2+k*.025).toFixed(2)}s">${k+1}</i>`}).join('')}</div>
    <p>${d.zero>=5?'Giữ được kỷ luật tốt đấy.':d.zero?'Tháng sau thử thêm vài ngày nghỉ tiêu.':'Ngày nào cũng có khoản chi.'}</p>${d.tb?`<p class="wsub">${d.total<=d.tb?`Còn dư ${fmtS(d.tb-d.total)} so với ngân sách`:`Vượt ngân sách ${fmtS(d.total-d.tb)}`}</p>`:''}`);
  if(d.inc>0){const rate=Math.round((d.inc-d.total)/d.inc*100),C2=2*Math.PI*60,L2=Math.max(0,Math.min(1,(d.inc-d.total)/d.inc))*C2;
    add(`<p class="wk">Thu và chi</p><div class="wring sm"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="60" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="18"/><circle cx="90" cy="90" r="60" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-dasharray="${L2} ${C2}" style="--len:${L2};animation-delay:.3s" transform="rotate(-90 90 90)"/></svg><div class="wrc"><b>${rate}%</b><small>để dành</small></div></div>
      <div class="wio"><div><small>Thu</small><b class="num">${fmtS(d.inc)}</b></div><div><small>Chi</small><b class="num">${fmtS(d.total)}</b></div><div><small>${rate>=0?'Dư':'Hụt'}</small><b class="num">${fmtS(Math.abs(d.inc-d.total))}</b></div></div>
      <p>${rate>=20?'Để dành được hơn 1/5 thu nhập.':rate>=0?'Vẫn còn dư, tháng sau cố thêm chút.':'Chi nhiều hơn thu, xem lại vài khoản lớn nhé.'}</p>`)}
  add(`<p class="wk">Danh hiệu ${mon}</p><div class="wbadge"><div class="wemo">${d.per[1]}</div><h2>${d.per[0]}</h2><div class="wsum"><span>${fmtS(d.total)} đã chi</span><span>${d.count} khoản</span><span>${d.zero} ngày nghỉ tiêu</span><span>${d.logged} ngày có ghi</span></div><div class="wbig sm">${bunnySVG(d.tb&&d.total>d.tb?'worried':'happy',season())}</div></div>
    <div class="wbtn"><button data-act="wrapShare">📸 Lưu ảnh</button><button data-act="wrapGo" data-i="0">Xem lại</button></div>`,{last:true});
  return S_}
let WR=null;
const WDUR=6500;
function openWrap(m){const d=wrapData(m);if(!d)return toast('Tháng này chưa có khoản chi nào để tổng kết');if(m===addMonth(ymOf(today()),-1))LS.set('ct_wrapseen',m);
  WR={d,slides:wrapSlides(d),i:0,t:0,left:WDUR,at:0};let o=$('#wrap');if(!o){o=document.createElement('div');o.id='wrap';document.body.appendChild(o);
    o.addEventListener('pointerdown',()=>{if(!WR||WR.slides[WR.i].last)return;clearTimeout(WR.t);WR.left-=Date.now()-WR.at;o.classList.add('paused')});
    const go=()=>{if(!WR||!o.classList.contains('paused'))return;o.classList.remove('paused');WR.at=Date.now();WR.t=setTimeout(()=>{WR.i++;drawWrap()},Math.max(300,WR.left))};
    o.addEventListener('pointerup',go);o.addEventListener('pointercancel',go)}
  o.className='on';drawWrap()}
function wCount(root){const els=root.querySelectorAll('.wcount');if(RM()){els.forEach(e=>e.textContent=e.dataset.f==='n'?e.dataset.v:fmt(+e.dataset.v));return}
  els.forEach(e=>{const v=+e.dataset.v,t0=performance.now(),dur=1300,f=e.dataset.f;const step=t=>{const p=Math.min(1,(t-t0)/dur),q=1-Math.pow(1-p,3),x=Math.round(v*q);e.textContent=f==='n'?x:fmt(x);if(p<1&&document.body.contains(e))requestAnimationFrame(step)};requestAnimationFrame(step)})}
function drawWrap(){const o=$('#wrap');if(!o||!WR)return;WR.i=Math.max(0,Math.min(WR.slides.length-1,WR.i));const s=WR.slides[WR.i],p=WPAL[s.k%WPAL.length];clearTimeout(WR.t);
  o.classList.remove('paused');o.style.background=`radial-gradient(120% 80% at 80% 0%,${p[1]} 0%,transparent 60%),radial-gradient(90% 70% at 0% 100%,${p[1]}aa 0%,transparent 55%),${p[0]}`;o.style.setProperty('--wa',p[2]);
  o.innerHTML=`${wDeco(s.k)}<div class="wprog">${WR.slides.map((_,i)=>`<i class="${i<WR.i?'done':i===WR.i?'cur':''}"><b style="animation-duration:${WDUR}ms"></b></i>`).join('')}</div>
  <button class="wclose" data-act="wrapClose" aria-label="Đóng">✕</button>${s.last?'':'<div class="wtap l" data-act="wrapGo" data-d="-1"></div><div class="wtap r" data-act="wrapGo" data-d="1"></div>'}
  <div class="wslide">${s.h}</div>${s.hint?'<p class="whint">Chạm để xem tiếp · giữ để dừng</p>':''}`;
  wCount(o);if(s.last&&!RM())confetti();
  WR.left=WDUR;WR.at=Date.now();if(!s.last)WR.t=setTimeout(()=>{WR.i++;drawWrap()},WDUR)}
async function wrapImage(){const d=WR.d,W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  try{await document.fonts.ready}catch(e){}
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#a9c3ff');g.addColorStop(.6,'#ffc2d6');g.addColorStop(1,'#ffe3a3');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='rgba(255,255,255,.35)';[[930,140,180],[120,1220,140],[980,1150,90]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  const rr=(X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
  x.fillStyle='rgba(255,255,255,.88)';rr(70,300,940,960,56);x.fill();
  try{const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(bunnySVG('happy',season()).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" '));await img.decode();x.drawImage(img,410,60,260,260)}catch(e){}
  const F=(w,s)=>`${w} ${s}px Nunito, ui-rounded, system-ui, sans-serif`,T=(t,X,Y,f,col,al='left')=>{x.font=f;x.fillStyle=col;x.textAlign=al;x.fillText(t,X,Y)};
  T('WRAPPED · '+monLabel(d.m).toUpperCase(),540,380,F(900,34),'#7c6fd6','center');
  T(fmt(d.total),540,470,F(900,84),'#2b2f57','center');T(`${d.count} khoản chi${d.inc?' · thu '+fmtS(d.inc):''}`,540,525,F(700,34),'#7c82a9','center');
  const c1=cat(d.cats[0][0]),rows=[['🥇','Chi nhiều nhất',`${catEmo(c1)} ${c1.name} · ${Math.round(d.cats[0][1]/d.total*100)}%`]];
  if(d.fav){const v=VERB[d.fav.c]||['chi cho','lần'];rows.push(['❤️','Món ruột',`${d.fav.label} × ${d.fav.n} ${v[1]}`])}
  rows.push(['💸','Ngày phá nhất',WDL[d.maxWd]],['🌱','Ngày không tiêu',d.zero+' ngày']);if(d.tb)rows.push(['🎯','Ngân sách',d.total<=d.tb?'Dư '+fmtS(d.tb-d.total):'Vượt '+fmtS(d.total-d.tb)]);
  rows.forEach((r,i)=>{const Y=610+i*92;x.fillStyle='rgba(218,232,255,.7)';rr(120,Y-58,840,78,26);x.fill();T(r[0],150,Y-6,F(700,38),'#000');T(r[1],215,Y-6,F(800,30),'#7c82a9');T(r[2],930,Y-6,F(900,32),'#2b2f57','right')});
  const py=610+rows.length*92+40;T('Danh hiệu',540,py,F(800,30),'#7c82a9','center');T(d.per[1]+' '+d.per[0],540,py+62,F(900,52),'#d4497a','center');
  T('Sổ chi tiêu của tui 🐰',540,H-40,F(800,30),'rgba(43,47,87,.7)','center');
  return c.toDataURL('image/png')}

/* ===== 15-ui-components.js ===== */
/* Lucian UX/UI Prompt #095 #097 #035 #452 #441 #408 #417 #448 #266 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/ */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== #095 Biểu đồ cột đổi hình: Tuần / Tháng / Năm ===== */
const BARP=['week','month','year'];
/* v6: gom theo ngày một lượt (biểu đồ, danh sách từng ngày dùng chung) */
const txDays=()=>memo('days',()=>{const M=new Map();for(const t of S.transactions){let d=M.get(t.date);if(!d)M.set(t.date,d={e:0,i:0,L:[]});d.L.push(t);if(t.type==='income')d.i+=t.amount;else d.e+=t.amount}return M});
const firstDay=()=>memo('first',()=>S.transactions.reduce((m,t)=>t.date<m?t.date:m,today()));
const sumDays=(A,B)=>{const M=txDays();let s=0;for(let d=A;d<=B;d=addDays(d,1)){const x=M.get(d);if(x)s+=x.e}return s};
const dmy=d=>+d.slice(8)+'/'+ +d.slice(5,7);
function barSets(){const m=ui.month,td=today();if(ui.wkm!==m){ui.wk='';ui.wkm=m}
  const an=m===ymOf(td)?td:m+'-'+pad(dim(m)),mon=ui.wk||addDays(an,-((new Date(an+'T00:00:00').getDay()+6)%7)),cw=addDays(td,-((new Date(td+'T00:00:00').getDay()+6)%7));
  const wk={l:[],f:[],v:[],fu:[],r:[],pp:'so với hôm trước'};
  for(let i=0;i<7;i++){const k=addDays(mon,i);wk.l.push(WD[new Date(k+'T00:00:00').getDay()]);wk.f.push(dlabel(k));wk.v.push(sumDays(k,k));wk.fu.push(k>td);wk.r.push([k,k])}
  wk.t=mon===cw?'Tuần này':mon===addDays(cw,-7)?'Tuần trước':'Tuần '+dmy(mon);wk.p='so với tuần trước';wk.tot=wk.v.reduce((a,b)=>a+b,0);wk.prev=sumDays(addDays(mon,-7),addDays(mon,-1));wk.sp=dmy(mon)+' – '+dmy(addDays(mon,6));wk.nx=mon<cw;wk.mon=mon;
  const n=dim(m),mo={l:[],f:[],v:[],fu:[],r:[],pp:'so với tuần trước'};
  for(let a=1,w=1;a<=n;a+=7,w++){const b=Math.min(n,a+6),A=m+'-'+pad(a),B=m+'-'+pad(b);mo.l.push('Tuần '+w);mo.f.push('Tuần '+w+' · '+a+'–'+b+'/'+Number(m.slice(5)));mo.v.push(sumDays(A,B));mo.fu.push(A>td);mo.r.push([A,B])}
  mo.t=monLabel(m);mo.p='so với tháng trước';mo.tot=spent(m);mo.prev=spent(addMonth(m,-1));mo.sp=monLabel(m);mo.nx=m<ymOf(td);
  const y=m.slice(0,4),yr={l:[],f:[],v:[],fu:[],r:[],pp:'so với tháng trước'};let pv=0;
  for(let k=1;k<=12;k++){const mm=y+'-'+pad(k);yr.l.push(String(k));yr.f.push(monLabel(mm));yr.v.push(spent(mm));yr.fu.push(mm>ymOf(td));yr.r.push([mm+'-01',mm+'-'+pad(dim(mm))]);pv+=spent(+y-1+'-'+pad(k))}
  yr.t='Năm '+y;yr.p='so với năm trước';yr.tot=yr.v.reduce((a,b)=>a+b,0);yr.prev=pv;yr.sp='Năm '+y;yr.nx=y<td.slice(0,4);
  return[wk,mo,yr]}
const u95Html=()=>`<div class="card u95" id="u95"><div class="u95-h"><div><div class="u95-top"><small class="u95-lab"></small><span class="u95-dl"></span></div><b class="u95-big num">0 ₫</b></div>
  <div class="u95-seg" role="group" aria-label="Khoảng thời gian"><button type="button" aria-pressed="false">Tuần</button><button type="button" aria-pressed="false">Tháng</button><button type="button" aria-pressed="false">Năm</button></div></div>
  <div class="u95-ch"><div class="u95-grid" aria-hidden="true"></div><div class="u95-bars" role="group" aria-label="Biểu đồ chi tiêu"></div><div class="u95-avg" aria-hidden="true"><span>TB</span></div><div class="u95-tip" aria-hidden="true"><span></span><small></small></div></div>
  <div class="u95-nv"><button type="button" class="ib" data-w="-1" aria-label="Lùi lại">‹</button><b></b><button type="button" class="ib" data-w="1" aria-label="Tiến tới">›</button></div><div class="drs" id="u95d"></div></div>`;
/* ---- từng ngày bên dưới biểu đồ: chạm một ngày để mở các khoản của ngày đó ---- */
const DRMAX=8;
function dayRow(d,mx){const x=txDays().get(d)||{e:0,i:0,L:[]},on=ui.dx===d,wd=new Date(d+'T00:00:00').getDay(),near=d===today()?'Hôm nay':d===dayOff(1)?'Hôm qua':WDL[wd],n=x.L.length,cs=[...new Set(x.L.slice().sort((a,b)=>b.amount-a.amount).map(t=>t.categoryId))].slice(0,4),lv=!x.e?0:x.e>=mx*.75?4:x.e>=mx*.4?3:x.e>=mx*.15?2:1;
  return `<div class="dr ${on?'on':''}"><button type="button" class="dr-h" data-act="dOpen" data-d="${d}" aria-expanded="${on}"><span class="dr-t l${lv}"><small>${WD[wd]}</small><b>${+d.slice(8)}</b></span><span class="dr-m"><b>${near}</b><small>${n?`${n} khoản`:'Không chi khoản nào'}</small>${cs.length?`<span class="dr-i" aria-hidden="true">${cs.map(c=>catIco(cat(c),1)).join('')}</span>`:''}</span><span class="dr-a num">${x.e?`<b>${fmt(x.e)}</b>`:n?'':'<b class="z">0 ₫</b>'}${x.i?`<small>+${fmt(x.i)}</small>`:''}</span><i class="dr-c" aria-hidden="true">›</i></button>${on?`<div class="dr-b">${x.L.slice().sort(byTime).map(t=>txRow(t,false)).join('')}${d<=today()?`<button type="button" class="dr-add" data-act="dAdd" data-d="${d}">＋ Thêm khoản cho ngày này</button>`:''}</div>`:''}</div>`}
function dayList(set,pin,D){const td=today(),M=txDays(),d=D[set];
  if(set===2){const L=d.r.map(([a],i)=>({m:a.slice(0,7),i})).filter(o=>txIdx().M.has(o.m)).reverse(),mx=Math.max(1,...d.v);if(!L.length)return `<p class="note">Năm này chưa có khoản nào.</p>`;
    return `<div class="dr-l"><span>Chạm một tháng để xem từng ngày</span></div>`+L.map(o=>{const {i,e}=sums(txIn(o.m)),n=txIn(o.m).length;return `<div class="dr ${pin===o.i?'hi':''}"><button type="button" class="dr-h" data-act="dMon" data-m="${o.m}"><span class="dr-t l${!e?0:e>=mx*.75?4:e>=mx*.4?3:e>=mx*.15?2:1}"><small>Th</small><b>${+o.m.slice(5)}</b></span><span class="dr-m"><b>${monLabel(o.m)}</b><small>${n} khoản</small></span><span class="dr-a num"><b>${fmt(e)}</b>${i?`<small>+${fmt(i)}</small>`:''}</span><i class="dr-c" aria-hidden="true">›</i></button></div>`}).join('')}
  const [A,B]=set===1?(pin>=0?d.r[pin]:[ui.month+'-01',ui.month+'-'+pad(dim(ui.month))]):[d.r[0][0],d.r[6][1]],all=[];for(let x=B;x>=A;x=addDays(x,-1))if(x<=td||M.has(x))all.push(x);
  const L=set===1&&pin<0?all.filter(x=>M.has(x)):all,none=all.length-all.filter(x=>(M.get(x)||{e:0}).e>0).length,mx=Math.max(1,...all.map(x=>(M.get(x)||{e:0}).e)),lim=ui.dmore||L.length<=DRMAX+2?L.length:Math.max(DRMAX,L.indexOf(ui.dx)+1);
  if(!L.length)return `<p class="note">${set===1?'Tháng này chưa có khoản nào.':'Tuần này chưa có khoản nào.'}</p>`;
  return `<div class="dr-l"><span>${set===1&&pin>=0?d.f[pin]:'Từng ngày'}</span>${set===1&&pin>=0?'<button type="button" data-act="dAll">Xem cả tháng</button>':none?`<small>${none} ngày không chi</small>`:''}</div>`+L.slice(0,lim).map(x=>dayRow(x,mx)).join('')+(lim<L.length?`<button type="button" class="dr-more" data-act="dMore">Xem thêm ${L.length-lim} ngày</button>`:'')}
let barApi=null;
Object.assign(ui,{dx:'',dmore:false,wk:'',wkm:''});
function mountBar(){const root=$('#u95');if(!root||root._m)return;root._m=1;const q=s=>root.querySelector(s);
  const lab=q('.u95-lab'),big=q('.u95-big'),dl=q('.u95-dl'),segs=root.querySelectorAll('.u95-seg button'),grid=q('.u95-grid'),bars=q('.u95-bars'),avg=q('.u95-avg'),tip=q('.u95-tip'),ch=q('.u95-ch'),rm=RM(),nv=q('.u95-nv'),box=q('.drs');let D=barSets();
  const B=[];for(let i=0;i<12;i++){const b=document.createElement('button');b.type='button';b.className='u95-b off';b.tabIndex=-1;b.innerHTML='<i></i><em></em>';bars.appendChild(b);B.push(b)}
  const G=[0,1,2,3].map(k=>{const g=document.createElement('div');g.className='u95-gl';g.style.bottom=(k/3*100).toFixed(3)+'%';g.innerHTML='<span></span>';grid.appendChild(g);return g});
  let set=0,act=-1,pin=-1,shown=0,tw=0,lastReal=0;
  const nice=m=>{if(!(m>0))return 300000;const p=Math.pow(10,Math.floor(Math.log10(m/3)));return[1,2,2.5,5,10].map(k=>k*p).filter(k=>k*3>=m)[0]*3};
  const pct=(a,b)=>{const r=(a-b)/b;return(r>=0?'+':'−')+Math.abs(Math.round(r*100))+'%'};
  function roll(to){cancelAnimationFrame(tw);const from=shown,t0=performance.now(),dur=rm?1:420;(function f(n){if(!root.isConnected)return;const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);shown=from+(to-from)*e;big.textContent=fmt(shown);if(k<1)tw=requestAnimationFrame(f)})(t0)}
  function header(){const d=D[set],idx=act>=0?act:pin;
    if(idx>=0){lab.textContent=d.f[idx];roll(d.v[idx]);const pv=idx?d.v[idx-1]:0;dl.textContent=idx&&pv?pct(d.v[idx],pv)+' '+d.pp:'';dl.classList.toggle('dn',idx>0&&d.v[idx]>pv)}
    else{lab.textContent=d.t;roll(d.tot);dl.textContent=d.prev?pct(d.tot,d.prev)+' '+d.p:'';dl.classList.toggle('dn',d.tot>d.prev)}}
  function draw(k,first){set=k;act=-1;pin=-1;ui.period=BARP[k];
    const d=D[k],n=d.v.length,max=nice(Math.max(...d.v)),fst=firstDay(),real=d.v.filter((v,i)=>!d.fu[i]&&d.r[i][1]>=fst),mean=real.length?real.reduce((a,b)=>a+b,0)/real.length:0;
    lastReal=Math.max(0,d.fu.indexOf(true)>0?d.fu.indexOf(true)-1:n-1);
    segs.forEach((s,j)=>s.setAttribute('aria-pressed',String(j===k)));q('.u95-seg').style.setProperty('--k',k);
    B.forEach((b,j)=>{const on=j<n;b.classList.toggle('off',!on);b.classList.remove('on','pin');b.classList.toggle('last',on&&j===lastReal);b.classList.toggle('fu',on&&!!d.fu[j]);
      b.style.setProperty('--d',j);b.style.setProperty('--pad',n>8?'2.5px':'5px');
      if(on){b.querySelector('em').textContent=d.l[j];b.setAttribute('aria-label',d.f[j]+' '+fmt(d.v[j]));b.style.setProperty('--h',first?0:(d.v[j]/max).toFixed(3))}else b.style.setProperty('--h',0);
      b.tabIndex=on&&j===lastReal?0:-1});
    if(first)requestAnimationFrame(()=>requestAnimationFrame(()=>B.forEach((b,j)=>{if(j<n)b.style.setProperty('--h',(d.v[j]/max).toFixed(3))})));
    G.forEach((g,j)=>{g.firstChild.textContent=j?fmtS(max*j/3):'0';g.firstChild.style.opacity=Math.abs(j/3-mean/max)<.07?0:1});
    avg.style.setProperty('--a',(mean/max).toFixed(3));avg.style.display=mean?'':'none';root.classList.remove('has');nv.querySelector('b').textContent=d.sp;nv.lastElementChild.disabled=!d.nx;header();days()}
  const days=()=>{box.innerHTML=dayList(set,pin,D)};
  function show(j){act=j;B.forEach((b,k)=>b.classList.toggle('on',k===j||(j<0&&k===pin)));const idx=j>=0?j:pin;root.classList.toggle('has',idx>=0);
    if(idx>=0){const d=D[set],b=B[idx],sm=tip.querySelector('small');tip.firstChild.textContent=fmt(d.v[idx]);const pv=idx?d.v[idx-1]:0;sm.textContent=idx&&pv?pct(d.v[idx],pv):'';sm.classList.toggle('dn',idx>0&&d.v[idx]>pv);
      const cw=ch.clientWidth,tw2=tip.offsetWidth,cx=b.offsetLeft+b.offsetWidth/2,hh=parseFloat(b.style.getPropertyValue('--h'))*(ch.clientHeight-26);
      tip.style.setProperty('--tx',Math.max(0,Math.min(cw-tw2,cx-tw2/2)).toFixed(1)+'px');tip.style.setProperty('--ty',Math.max(-6,ch.clientHeight-26-hh-36).toFixed(1)+'px')}
    header()}
  const idxAt=x=>{const n=D[set].v.length;let best=0;for(let j=0;j<n;j++){if(x>=B[j].getBoundingClientRect().left)best=j}return best};
  bars.addEventListener('pointermove',e=>show(idxAt(e.clientX)));
  bars.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){try{bars.setPointerCapture(e.pointerId)}catch(_){}show(idxAt(e.clientX))}});
  bars.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(-1)});
  bars.addEventListener('click',e=>{const b=e.target.closest('.u95-b');if(!b)return;const j=B.indexOf(b);pin=pin===j?-1:j;B.forEach((x,k)=>x.classList.toggle('pin',k===pin));show(j);if(set===0)ui.dx=pin>=0?D[0].r[pin][0]:'';days()});
  nv.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b||b.disabled)return;const w=+b.dataset.w;snd('tap');ui.dx='';ui.dmore=false;if(set===0){ui.wk=addDays(D[0].mon,7*w);D=barSets();return draw(0)}let m=addMonth(ui.month,set===1?w:12*w);if(m>ymOf(today()))m=ymOf(today());ui.month=m;render()});
  barApi={days,unpin(){pin=-1;B.forEach(x=>x.classList.remove('pin','on'));root.classList.remove('has');header();days()}};
  bars.addEventListener('keydown',e=>{const n=D[set].v.length,j=B.indexOf(document.activeElement);let to=e.key==='ArrowRight'?j+1:e.key==='ArrowLeft'?j-1:e.key==='Home'?0:e.key==='End'?n-1:null;if(to===null)return;e.preventDefault();to=Math.max(0,Math.min(n-1,to));B.forEach((b,k)=>b.tabIndex=k===to?0:-1);B[to].focus();show(to)});
  bars.addEventListener('focusin',e=>{const j=B.indexOf(e.target);if(j>=0)show(j)});
  bars.addEventListener('focusout',e=>{if(!bars.contains(e.relatedTarget))show(-1)});
  segs.forEach((s,k)=>s.addEventListener('click',()=>{if(k!==set){ui.dx='';ui.dmore=false;draw(k)}}));
  draw(Math.max(0,BARP.indexOf(ui.period)),!rm)}

/* ===== #097 Donut chia lại ===== */
const DNOFF={};
const u97Html=()=>`<div class="card u97" id="u97"><div class="ct">Theo danh mục</div><div class="u97-dn"><svg viewBox="0 0 216 216" aria-hidden="true"><circle class="u97-trk" cx="108" cy="108" r="80"/></svg><div class="u97-c" aria-live="polite"><small></small><b class="num"></b><span></span></div></div>
  <button type="button" class="u97-go" data-act="catTx" hidden>Xem giao dịch ›</button><div class="u97-lg" role="group" aria-label="Danh mục chi tiêu"></div><p class="u97-hint">Chạm lát bánh để xem chi tiết · chạm danh mục để bật/tắt</p></div>`;
function mountDonut(){const root=$('#u97');if(!root||root._m)return;root._m=1;const m=ui.month,bc={};txIn(m).filter(t=>t.type==='expense').forEach(t=>bc[t.categoryId]=(bc[t.categoryId]||0)+t.amount);
  const D=Object.entries(bc).sort((a,b)=>b[1]-a[1]).map(([id,v])=>{const c=cat(id);return[catEmo(c)+' '+c.name,v,c.color,id]});
  if(!D.length){root.querySelector('.u97-dn').outerHTML=empty('Chưa có khoản chi nào trong tháng này.');root.querySelector('.u97-hint').remove();return}
  const svg=root.querySelector('svg'),center=root.querySelector('.u97-c'),cs=center.querySelector('small'),cb=center.querySelector('b'),cp=center.querySelector('span'),lg=root.querySelector('.u97-lg'),go=root.querySelector('.u97-go'),rm=RM();
  const R=80,C=2*Math.PI*R,GAP=D.length>1?3:0,offs=DNOFF[m]=DNOFF[m]||{};
  let on=D.map(d=>!offs[d[3]]),fr=D.map(()=>0),act=-1,tw=0,shownTotal=0,cnt=0;if(!on.some(Boolean)){on=D.map(()=>true);for(const k in offs)delete offs[k]}
  const prevM=spent(addMonth(m,-1)),all=D.reduce((s,d)=>s+d[1],0);
  const segs=D.map((d,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('class','u97-sg');c.setAttribute('cx',108);c.setAttribute('cy',108);c.setAttribute('r',R);c.style.stroke=d[2];
    c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')focus(i)});c.addEventListener('click',()=>{if(act===i&&on[i])A.catTx({dataset:{id:d[3]}});else{act=-2;focus(i)}});svg.appendChild(c);return c});
  const items=D.map((d,i)=>{const b=document.createElement('button');b.type='button';b.className='u97-it';b.style.setProperty('--c',d[2]);b.setAttribute('aria-pressed',String(on[i]));
    b.innerHTML='<i aria-hidden="true"></i><span></span><small></small>';b.querySelector('span').innerHTML=catIco(cat(d[3]),1)+esc(cat(d[3]).name);b.querySelector('small').textContent=fmtS(d[1]);
    b.setAttribute('aria-label',d[0]+' '+fmt(d[1])+(on[i]?', đang tính':', đã loại'));
    b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')focus(i)});b.addEventListener('focus',()=>focus(i));b.addEventListener('click',()=>toggle(i));lg.appendChild(b);return b});
  svg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')focus(-1)});
  lg.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!lg.contains(document.activeElement))focus(-1)});
  lg.addEventListener('focusout',e=>{if(!lg.contains(e.relatedTarget))focus(-1)});
  const total=()=>D.reduce((s,d,i)=>s+(on[i]?d[1]:0),0);
  function paint(){let acc=0;segs.forEach((c,i)=>{const len=fr[i]*C,vis=Math.max(0,len-GAP);c.setAttribute('stroke-dasharray',vis.toFixed(2)+' '+C.toFixed(2));c.setAttribute('stroke-dashoffset',(-acc-GAP/2).toFixed(2));
    const mid=(acc+len/2)/C*Math.PI*2;c.style.transform=i===act&&on[i]?`translate(${(Math.cos(mid)*7).toFixed(2)}px,${(Math.sin(mid)*7).toFixed(2)}px)`:'';acc+=len})}
  function morph(stagger){cancelAnimationFrame(tw);const t=total(),to=D.map((d,i)=>on[i]?d[1]/t:0),from=fr.slice(),t0=performance.now(),dur=rm?1:stagger?1100:600;
    (function f(n){if(!root.isConnected)return;const k=Math.min(1,(n-t0)/dur);fr=from.map((v,i)=>{const kk=stagger?Math.max(0,Math.min(1,(k-i*.1)/.6)):k,e=kk<.5?4*kk*kk*kk:1-Math.pow(-2*kk+2,3)/2;return v+(to[i]-v)*e});paint();if(k<1)tw=requestAnimationFrame(f)})(t0)}
  function rollTotal(to){const from=shownTotal,t0=performance.now(),dur=rm?1:600,my=++cnt;(function f(n){if(!root.isConnected||my!==cnt||act>=0)return;const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);shownTotal=from+(to-from)*e;cb.textContent=fmt(shownTotal);if(k<1)requestAnimationFrame(f)})(t0)}
  function label(){center.classList.remove('sw');void center.offsetWidth;center.classList.add('sw');
    if(act>=0&&on[act]){cs.textContent=D[act][0];cb.textContent=fmt(D[act][1]);cp.textContent=Math.round(D[act][1]/total()*100)+'% tổng';go.hidden=false;go.dataset.id=D[act][3];go.textContent='Xem giao dịch '+D[act][0]+' ›'}
    else{go.hidden=true;const n=on.filter(Boolean).length;cs.textContent=n===D.length?'Tổng chi':n+' danh mục đang chọn';cb.textContent=fmt(shownTotal);
      if(n===D.length){const ch=prevM?Math.round((all-prevM)/prevM*100):null;cp.textContent=ch==null?monLabel(m):(ch>0?'▲':'▼')+Math.abs(ch)+'% so với tháng trước'}else cp.textContent='trên '+fmtS(all)+' tổng';rollTotal(total())}}
  function focus(i){if(i===act)return;act=i;root.classList.toggle('has',i>=0&&on[i]);segs.forEach((c,k)=>c.classList.toggle('on',k===i&&on[k]));items.forEach((b,k)=>b.classList.toggle('on',k===i));paint();label()}
  function toggle(i){if(on[i]&&on.filter(Boolean).length===1){items[i].animate&&items[i].animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:300});return}
    on[i]=!on[i];if(on[i])delete offs[D[i][3]];else offs[D[i][3]]=1;items[i].setAttribute('aria-pressed',String(on[i]));items[i].setAttribute('aria-label',D[i][0]+' '+fmt(D[i][1])+(on[i]?', đang tính':', đã loại'));
    morph(false);act=-2;focus(on[i]?i:-1)}
  shownTotal=0;label();morph(!rm)}

/* ===== #035 Ô số tiền: chữ số bật lên, chip cộng nhanh, cảnh báo vượt số dư ví ===== */
let amtPrev='';
const amtHtml=()=>`<div class="u35 ${F.type==='income'?'i':''}" id="u35"><div class="u35-amt"><span class="u35-num" id="u35n" aria-hidden="true"></span><span class="u35-cur">₫</span></div><p class="u35-sub" id="u35s" aria-live="polite"></p><div class="u35-badge" id="kAmt"></div></div>
  <div class="u35-chips">${[10000,50000,100000,500000].map(v=>`<button type="button" class="u35-chip" data-act="fAdd" data-v="${v}">+${fmtS(v)}</button>`).join('')}</div><div class="conv" id="fConv"></div>`;
function kamtDraw(){const k=$('#kAmt');if(!k)return;const c=F.cat&&cat(F.cat),w=wal(F.wal);k.innerHTML=`<button type="button" class="${c?'':'z'}" data-act="kJump" data-to="fCats">${c?catIco(c,1)+esc(c.name):'Chọn danh mục'}</button>${w&&w.name?`<button type="button" data-act="kJump" data-to="fWals">${esc(w.emoji+' '+w.name)}</button>`:''}`}
function drawAmt(shake){kamtDraw();const root=$('#u35');if(!root)return;const num=$('#u35n'),sub=$('#u35s'),a=+F.amt||0;root.classList.toggle('i',F.type==='income');
  const s=a?a.toLocaleString('vi-VN'):'0',p=amtPrev,off=s.length-p.length;num.innerHTML='';
  [...s].forEach((ch,i)=>{const sp=document.createElement('span');sp.textContent=ch;if(ch==='.')sp.className='c';if(!a)sp.classList.add('ph');if(ch!=='.'&&p[i-off]!==ch)sp.classList.add('new');num.appendChild(sp)});amtPrev=s;
  const w=S.wallets.find(x=>x.id===F.wal);let over=false,msg=conv(a),cv='';
  if(w&&F.type==='expense'&&a){const old=F.id?S.transactions.find(t=>t.id===F.id):null;let bal=balance(w);if(old&&old.walletId===w.id)bal+=old.type==='income'?-old.amount:old.amount;
    const after=bal-a;over=after<0;msg=bal<0?`${w.name} đang âm ${fmt(-bal)} từ trước`:over?`Vượt số dư ${w.name} ${fmt(-after)}`:`${w.name} còn ${fmt(after)} sau khoản này`;cv=conv(a)}
  const was=root.classList.contains('is-over');root.classList.toggle('is-over',over);sub.textContent=msg;$('#fConv').textContent=cv;
  if(over&&!was&&shake!==false){root.classList.remove('is-shake');void root.offsetWidth;root.classList.add('is-shake')}}

/* ===== #452 Khung nhắn cho Bông ===== */
let pbModel=LS.get('ct_model','flash'),pbSugOn=false,chatTok=0;
const PBM={flash:'Gemini Flash',lite:'Flash Lite'};
const pbHtml=()=>`<div class="u52" id="u52"><div class="u52-box"><i class="u52-glow" aria-hidden="true"></i><textarea class="u52-ta" id="chatIn" rows="1" aria-label="Tin nhắn cho Bông" placeholder="Nhắn cho Bông…" enterkeyhint="send" maxlength="800" spellcheck="false"></textarea>
  <div class="u52-bar"><button type="button" class="u52-add" data-act="pbSug" aria-label="Hiện gợi ý câu hỏi" aria-pressed="${pbSugOn}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
  <button type="button" class="u52-md" data-act="pbModel" aria-label="Model: ${PBM[pbModel]}"><span class="u52-mv"><b>${PBM[pbModel]}</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button>
  <button type="button" class="u52-send" data-act="chatSend" aria-label="Gửi" aria-disabled="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.5M6 11l6-6 6 6"/></svg><i class="u52-sq" aria-hidden="true"></i></button></div></div></div>`;
let pbReady=false;
function pbGrow(){const ta=$('#chatIn');if(!ta)return;const LH=24,MAX=96,h0=ta.offsetHeight;ta.style.transition='none';ta.style.height='0px';const sh=ta.scrollHeight,h=Math.max(LH,Math.min(MAX,sh));ta.style.height=h0+'px';void ta.offsetHeight;ta.style.transition='';ta.style.height=h+'px';ta.style.overflowY=sh>MAX?'auto':'hidden'}
function pbBump(k){const s=document.querySelector('.u52-send');if(RM()||!s||!s.animate)return;s.animate([{transform:'scale(1)'},{transform:'scale('+k+')',offset:.35},{transform:'scale(1.06)',offset:.7},{transform:'scale(1)'}],{duration:460,easing:'ease-out'})}
function pbSync(){const ta=$('#chatIn'),send=document.querySelector('.u52-send');if(!ta||!send)return;const can=!!ta.value.trim();if(can&&!pbReady&&!aiBusy)pbBump(.86);pbReady=can;
  send.setAttribute('aria-disabled',aiBusy||can?'false':'true');send.setAttribute('aria-label',aiBusy?'Dừng':'Gửi')}
function pbGen(on){const r=$('#u52');if(r)r.classList.toggle('is-gen',on);pbBump(on?.82:.9);pbSync()}
function pbFly(text){if(RM())return;const r=$('#u52'),box=r&&r.querySelector('.u52-box'),ta=$('#chatIn');if(!r||!ta||!ta.animate)return;const f=document.createElement('div');f.className='u52-fly';f.textContent=text;
  f.style.left=(box.offsetLeft+ta.offsetLeft)+'px';f.style.top=(box.offsetTop+ta.offsetTop)+'px';f.style.width=ta.clientWidth+'px';r.appendChild(f);
  const a=f.animate([{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'translateY(-22px) scale(.97)',filter:'blur(3px)'}],{duration:420,easing:'cubic-bezier(.3,.6,.3,1)',fill:'forwards'});a.onfinish=()=>f.remove()}
function pbFitModel(b){const mv=document.querySelector('.u52-mv');if(!mv)return;b=b||mv.querySelector('b:not(.is-out)');if(b&&b.offsetWidth)mv.style.width=b.offsetWidth+'px'}
function pbBind(){const ta=$('#chatIn');if(!ta)return;pbReady=false;
  ta.addEventListener('input',()=>{pbGrow();pbSync()});
  ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();A.chatSend()}else if(e.key==='Escape'&&aiBusy){e.preventDefault();e.stopPropagation();stopChat()}});
  const box=document.querySelector('.u52-box');box.addEventListener('mousedown',e=>{if(e.target===box){e.preventDefault();ta.focus({preventScroll:true})}});
  pbFitModel();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>pbFitModel());if(aiBusy)$('#u52').classList.add('is-gen');pbSync()}
function stopChat(){if(!aiBusy)return;chatTok++;aiBusy=false;pbGen(false);chat.push({role:'bot',text:'Dạ em dừng rồi nè 🐰 Cậu hỏi lại lúc nào cũng được nha.'});saveChat();drawChat()}

/* ===== #441 Thẻ chọn màu hũ ===== */
const JARN=['Hồng','Xanh','Bạc hà','Oải hương','Vàng','San hô','Ngọc','Đá'];
JARC.push(['#ff7d7d','#ffd0d0'],['#3ec5d6','#c3f1f7'],['#8d99c2','#dde2f2']);
function jarLive(g,size=118){const top=28,h=84,y=top+h*.38,id='jv'+(++jarN);
  return `<svg viewBox="0 0 100 120" width="${size}" height="${size*1.2}" aria-hidden="true"><defs><clipPath id="${id}"><rect x="14" y="${top}" width="72" height="${h}" rx="20"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop class="jstop" offset="0" style="stop-color:var(--j0);stop-opacity:.7"/><stop class="jstop" offset="1" style="stop-color:var(--j0)"/></linearGradient></defs>
  <ellipse cx="50" cy="116" rx="34" ry="3.5" fill="rgba(120,110,200,.18)"/><rect class="jl" x="14" y="${top}" width="72" height="${h}" rx="20" style="fill:rgba(255,255,255,.6);stroke:var(--j0)" stroke-opacity=".45" stroke-width="2"/>
  <g clip-path="url(#${id})"><g class="wave"><path d="M-100 ${y} q12.5 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V130 H-100z" fill="url(#${id}g)"/><path d="M-100 ${y} q12.5 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/></g><circle cx="32" cy="${y+18}" r="2.2" fill="#fff" opacity=".7"/><circle cx="62" cy="${y+30}" r="1.6" fill="#fff" opacity=".6"/></g>
  <path d="M24 38 q-3 26 0 52" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75" fill="none"/><rect class="jl" x="22" y="14" width="56" height="16" rx="6" style="fill:var(--j0)"/><rect x="22" y="14" width="56" height="5" rx="2.5" fill="#fff" opacity=".35"/>
  <text id="u41em" x="50" y="${top+h/2+9}" text-anchor="middle" font-size="26">${esc(g.emoji||'🫙')}</text></svg>`}
const jc=i=>JARC[(+i||0)%JARC.length];
function u41Card(x){const c=jc(x.color);return `<div class="u41-c"><div class="u41-img"><span class="u41-tag">Xem trước</span><div class="u41-pr" id="u41pr" style="--j0:${c[0]};--j1:${c[1]}">${jarLive(x)}</div>
  <button type="button" class="u41-wl ${''}" data-act="goPin" aria-pressed="${x.pinned?'true':'false'}" aria-label="Ghim hũ lên đầu trang chủ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg><i></i>${[0,60,120,180,240,300].map((a,k)=>`<b style="--a:${a}deg${k%2?';--c:var(--warn)':''}"></b>`).join('')}</button></div>
  <div class="u41-bd"><p class="u41-nm"><span id="u41nm" style="color:var(--ink);font-weight:900">${esc(x.name||'Hũ mới')}</span> <span id="u41cn">· ${JARN[(+x.color||0)%JARN.length]}</span></p><div class="u41-pc" id="u41pc">${x.target?'Mục tiêu '+fmt(x.target):'Chưa đặt mục tiêu'}${x.deadline?' · hạn '+fmtD(x.deadline):''}</div>
  <div class="u41-row"><div class="u41-sws" role="radiogroup" aria-label="Màu hũ">${JARC.map((cc,i)=>`<button type="button" class="u41-sw" role="radio" style="--c:${cc[0]}" aria-label="${JARN[i]}" aria-checked="${(+x.color||0)===i}" tabindex="${(+x.color||0)===i?0:-1}" data-act="goC" data-i="${i}"></button>`).join('')}</div></div></div></div>`}
function u41SetColor(i,bump){const s=top(),pr=$('#u41pr');if(!s||!pr)return;s.x.color=i;const c=jc(i);pr.style.setProperty('--j0',c[0]);pr.style.setProperty('--j1',c[1]);$('#u41cn').textContent='· '+JARN[i];
  $$('.u41-sw').forEach((b,k)=>{b.setAttribute('aria-checked',k===i?'true':'false');b.tabIndex=k===i?0:-1});
  if(bump&&!RM()){pr.classList.remove('is-bump');void pr.offsetWidth;pr.classList.add('is-bump')}}
function u41Bind(){const sws=$$('.u41-sw');sws.forEach(b=>b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(!d)return;e.preventDefault();const n=((+top().x.color||0)+d+JARC.length)%JARC.length;u41SetColor(n,true);sws[n].focus({preventScroll:true})}));
  const nm=$('#goN'),em=$('#goE'),tg=$('#goT'),dl=$('#goD'),pc=()=>{const t=parseMoney(tg.value);$('#u41pc').textContent=(t>0?'Mục tiêu '+fmt(t):'Chưa đặt mục tiêu')+(dl.value?' · hạn '+fmtD(dl.value):'')};
  nm.addEventListener('input',()=>$('#u41nm').textContent=nm.value.trim()||'Hũ mới');em.addEventListener('input',()=>{const e=$('#u41em');if(e)e.textContent=em.value.trim()||'🫙'});tg.addEventListener('input',pc);dl.addEventListener('change',pc)}

/* ===== #408 Menu tài khoản ===== */
let PROF=LS.get('ct_profile',{name:'Cậu',emoji:'bunny'});
const meImg=()=>PROF.emoji==='img'&&/^data:image\/(?:jpeg|png|webp);base64,[\w+/=]+$/.test(PROF.img||'')?PROF.img:'';   // v7: ảnh tự chọn (43-avatar.js)
const avHtml=()=>meImg()?'<i class="me-p"></i>':PROF.emoji==='bunny'||PROF.emoji==='img'?bunnySVG('happy',season()):`<span>${esc(PROF.emoji)}</span>`;
const IC={user:'<circle cx="9" cy="6.2" r="3.2"/><path d="M3 16c.6-3.2 3-5 6-5s5.4 1.8 6 5"/>',gear:'<circle cx="9" cy="9" r="2.4"/><path d="M9 1.8v2M9 14.2v2M1.8 9h2M14.2 9h2M3.9 3.9l1.4 1.4M12.7 12.7l1.4 1.4M3.9 14.1l1.4-1.4M12.7 5.3l1.4-1.4"/>',
  grid:'<rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1.5"/><rect x="10" y="2.5" width="5.5" height="5.5" rx="1.5"/><rect x="2.5" y="10" width="5.5" height="5.5" rx="1.5"/><rect x="10" y="10" width="5.5" height="5.5" rx="1.5"/>',
  pal:'<path d="M9 2a7 7 0 1 0 0 14c1 0 1.5-.6 1.5-1.4 0-1.2-1-1.3-1-2.3 0-.8.6-1.3 1.4-1.3H13a3 3 0 0 0 3-3C16 4.6 12.9 2 9 2z"/><circle cx="5.5" cy="8" r=".9"/><circle cx="8" cy="5" r=".9"/><circle cx="11.5" cy="5.5" r=".9"/>',
  help:'<circle cx="9" cy="9" r="7"/><path d="M7 7a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.4"/><path d="M9 12.8v.1"/>',moon:'<path d="M14.5 11.2A6.5 6.5 0 0 1 6.8 3.5a6.5 6.5 0 1 0 7.7 7.7z"/>',lock:'<rect x="3.5" y="8" width="11" height="7.5" rx="2"/><path d="M6 8V5.8a3 3 0 0 1 6 0V8"/>'};
const icon=k=>`<svg viewBox="0 0 18 18" aria-hidden="true">${IC[k]}</svg>`;
function acctHtml(){const it=(i,act,ic,t,cl='')=>`<button type="button" class="u08-it ${cl}" role="menuitem" tabindex="-1" style="--i:${i}" data-act="${act}">${icon(ic)}<span>${t}</span></button>`;
  const mode=cfg.mode==='google'?(cfg.email||'Google Sheets'):cfg.mode==='sheet'?'Đồng bộ Google Sheets':'Chỉ lưu trên máy này';
  return `<div class="u08" id="u08"><button type="button" class="u08-av" aria-label="Mở menu tài khoản" aria-haspopup="menu" aria-expanded="false" aria-controls="u08m">${avHtml()}</button><span class="u08-dot ${status}" aria-hidden="true"></span>
  <div class="u08-m" id="u08m" role="menu" aria-label="Menu tài khoản"><div class="u08-hd" style="--i:0"><b>${esc(PROF.name||'Cậu')}</b><span>${mode}</span></div>
  ${it(1,'profile','user','Hồ sơ')}${it(2,'tab','gear','Cài đặt').replace('data-act="tab"','data-act="tab" data-tab="set"')}${it(3,'layout','grid','Tuỳ chỉnh giao diện')}${it(4,'palette','pal','Bảng màu app')}${it(5,'modeMenu','moon',isDark()?'Chế độ sáng':'Chế độ tối')}${it(6,'wardrobe','user','Tủ đồ của Bông')}${it(6,'help','help','Trợ giúp')}
  <div class="u08-hr" role="separator" style="--i:7"></div>${cfg.mode==='demo'?it(8,'exitDemo','lock','Thoát xem thử','is-out'):pin?it(8,'lockNow','lock','Khoá app','is-out'):it(8,'setPin','lock','Đặt mã PIN')}</div></div>`}
function acctBind(){const root=$('#u08');if(!root)return;const av=root.querySelector('.u08-av'),its=[...root.querySelectorAll('.u08-it')];
  const isOpen=()=>root.classList.contains('is-open');
  const open=f=>{root.classList.add('is-open');av.setAttribute('aria-expanded','true');if(f!=null)its[(f+its.length)%its.length].focus({preventScroll:true})};
  const close=back=>{if(!isOpen())return;root.classList.remove('is-open');av.setAttribute('aria-expanded','false');if(back)av.focus({preventScroll:true})};
  root._close=close;
  av.addEventListener('click',()=>isOpen()?close():open());
  av.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open(e.key==='ArrowDown'?0:-1)}else if(e.key==='Escape'&&isOpen()){e.stopPropagation();close()}});
  root.querySelector('.u08-m').addEventListener('keydown',e=>{const i=its.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();its[(i+1)%its.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();its[(i-1+its.length)%its.length].focus()}
    else if(e.key==='Home'){e.preventDefault();its[0].focus()}else if(e.key==='End'){e.preventDefault();its[its.length-1].focus()}
    else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}else if(e.key==='Tab')close()});
  its.forEach(it=>it.addEventListener('click',()=>close()))}
document.addEventListener('pointerdown',e=>{const r=$('#u08');if(r&&r.classList.contains('is-open')&&!r.contains(e.target)&&r._close)r._close()},true);
const EMOS=['bunny','🐰','🐱','🐻','🐼','🦊','🐧','🐥','🌸','🍓','⭐','🫧'];
function profileSheet(){let pick=PROF.emoji;openSheet({title:'Hồ sơ',html:()=>`<div class="dhead"><div class="u08-av" style="width:84px;height:84px;margin:0 auto;font-size:44px;pointer-events:none">${pick==='bunny'?bunnySVG('happy',season()).replace('<svg ','<svg style="width:80px;height:80px;margin-top:8px" '):esc(pick)}</div></div>
  <label class="f">Tên hiển thị</label><input class="inp" id="prN" value="${esc(PROF.name||'')}" maxlength="30" placeholder="VD: Thư">
  <label class="f">Ảnh đại diện</label><div class="emopick">${EMOS.map(e=>`<button type="button" class="${pick===e?'on':''}" data-act="prE" data-e="${e}" aria-label="${e==='bunny'?'Bông':e}">${e==='bunny'?'🐇':e}</button>`).join('')}</div>
  <p class="note">Bông sẽ gọi cậu bằng tên này trong lời chào.</p><button class="btn" data-act="prSave">Lưu</button>`,pick:v=>{if(v)pick=v;return pick}})}
const GUIDE=[
 ['Bắt đầu',`<p>Lần đầu mở app có 3 lựa chọn:</p><ul><li><b>Đăng nhập bằng Google</b>: app tạo bảng tính “Sổ chi tiêu” trong Drive của cậu và lưu mọi thứ vào đó. Đổi điện thoại hay mở trên máy tính, đăng nhập cùng tài khoản là thấy lại dữ liệu.</li><li><b>Kết nối qua Apps Script</b>: dành cho ai muốn tự cài Code.gs để dùng thêm Bông (Gemini), ảnh hoá đơn, nhắc qua email và tự ghi từ ngân hàng.</li><li><b>Chỉ lưu trên máy</b>: không cần tài khoản, nhưng xoá app hay đổi máy là mất dữ liệu.</li></ul><p>Mã PIN 4–6 số để khoá app là tuỳ chọn, bật lúc nào cũng được trong Cài đặt.</p>`],
 ['Ghi một khoản chi hoặc thu',`<ol><li>Bấm nút <b>+</b> ở giữa thanh dưới.</li><li>Chọn <b>Chi tiêu</b> hoặc <b>Thu nhập</b>, chọn danh mục, gõ số tiền bằng bàn phím số (phím <b>000</b> để gõ nhanh hàng nghìn).</li><li>Chọn ví, đổi ngày hoặc thêm ghi chú nếu cần, rồi bấm <b>Lưu</b>.</li></ol><p>Nhanh hơn: gõ vào ô trên cùng, <b>không cần dấu</b>: “banh mi 15”, “tra sua 45k hom qua”, “luong 12tr”. Ngay bên dưới hiện app hiểu thế nào; sai chỗ nào thì chạm chỗ đó để đổi, đúng rồi thì bấm Lưu.</p><p>Tiền nói kiểu nào cũng được: <b>2 xị rưỡi</b> = 250k, <b>3 củ 5</b> = 3,5 triệu, <b>1 củ 2</b> = 1,2 triệu, <b>2 tỏi</b> = 2 tỷ, 5 lít = 500k, 1tr2, trăm rưỡi, 45 nghìn.</p><p>Gõ nhiều khoản một lần, ngăn bằng dấu phẩy: “bánh mì 15, trà sữa 45k, đổ xăng 80”. Bấm <b>Lưu, nhập tiếp</b> (hoặc phím Gửi trên bàn phím) để ghi liền mấy khoản. Lưu nhầm thì bấm <b>Hoàn tác</b>.</p>`],
 ['Nói để ghi',`<p>Bấm <b>micro</b> ở ô nhập nhanh, hoặc <b>giữ nút +</b> chừng nửa giây rồi thả tay, và nói: “ăn phở 45 nghìn, đổ xăng 80 nghìn hôm qua”. Nói xong app tách thành từng khoản, cậu xem lại rồi bấm Lưu.</p><p>Lần đầu điện thoại hỏi quyền dùng micro, bấm Cho phép. Trên iPhone, app thu một đoạn ngắn rồi nhờ Bông chép lại nên cần có mạng. Nếu không nghe được, bấm micro trên bàn phím rồi nói cũng được như vậy.</p>`],
 ['App học theo cậu',`<p>App nhớ cách cậu hay ghi. Từng ghi “Be 500k” là thu nhập thì lần sau gõ “be 500k” app tự chọn thu nhập, còn “be 35k” vẫn là đi lại nếu cậu quen ghi vậy. Mỗi lần cậu sửa danh mục hoặc loại thu chi, app nhớ luôn cho lần sau.</p><p>Việc học diễn ra ngay trên máy, không gửi đi đâu.</p>`],
 ['Sửa hoặc xoá giao dịch',`<p>Vào tab <b>Lịch sử</b>, chạm vào một giao dịch để sửa. Vuốt sang trái để hiện nút sửa và xoá. App luôn hỏi lại trước khi xoá.</p>`],
 ['Tìm lại giao dịch cũ',`<p>Ở tab Lịch sử, gõ vào ô tìm (ghi chú, danh mục, ví hoặc số tiền, có dấu hay không dấu đều được). Chọn phạm vi: tháng đang xem, 3 tháng, năm nay, tất cả hoặc tự chọn từ ngày đến ngày. Có thể lọc thêm theo Chi/Thu, danh mục và ví.</p>`],
 ['Ví và số dư',`<p>Trang chủ có mục <b>Ví của tui</b> với số dư từng ví. Chạm vào một ví để <b>nạp thêm, rút bớt, chuyển sang ví khác</b> hoặc <b>chỉnh số dư</b> cho khớp với tiền thật. Mỗi lần như vậy được ghi vào <b>Lịch sử ví</b> ngay bên dưới, chạm × để xoá nếu ghi nhầm.</p><p>Nạp, rút, chuyển ví không tính vào thu chi. Muốn tính là thu nhập hay chi tiêu thì bật công tắc tương ứng. Thêm ví, đổi tên hay số dư ban đầu ở Cài đặt › Ví & tài khoản.</p>`],
 ['Ngân sách',`<p>Cài đặt › Ngân sách: đặt mức chi cho cả tháng hoặc từng danh mục (gõ “800k”, “5tr” đều được). Trang chủ hiện thanh tiến độ, chuyển màu khi sắp hết và báo rõ số tiền đã vượt.</p><p>Thẻ <b>Dự báo cuối tháng</b> ước tính cả tháng sẽ chi bao nhiêu. Mấy ngày đầu tháng app dựa thêm vào các tháng trước, còn khoản lớn một lần như tiền nhà chỉ tính một lần.</p>`],
 ['Thống kê và Wrapped',`<p>Tab <b>Thống kê</b>: biểu đồ cột theo tuần/tháng/năm (nút ‹ › để lùi về trước), ngay dưới là <b>từng ngày</b>, chạm một ngày để xem các khoản. Biểu đồ tròn theo danh mục (chạm từng phần để xem), so với tháng trước, giờ hay tiêu tiền, tổng tài sản và lịch chi tiêu.</p><p><b>Wrapped</b> tổng kết một tháng thành các trang ngắn, lưu được thành ảnh. Tháng mới sẽ có banner Wrapped tháng trước trên trang chủ, còn trong Thống kê có thể chọn xem Wrapped của bất kỳ tháng nào.</p>`],
 ['Tiện ích',`<ul><li><b>Sổ nợ</b>: ghi ai nợ cậu, cậu nợ ai, hạn trả, tiền lãi và từng lần trả.</li><li><b>Chia bill</b>: tạo nhóm, nhập hoá đơn, chia đều hoặc theo người, một hay nhiều người trả. App tự tính ai phải trả ai bao nhiêu.</li><li><b>Chuyến đi</b> và <b>Sổ mừng</b>: xem hai mục ngay dưới.</li><li><b>Hũ tiết kiệm</b>: đặt mục tiêu, bỏ tiền vào, xem còn bao lâu nữa.</li><li><b>Thử thách</b>: “7 ngày không trà sữa”, “52 tuần tiết kiệm”, chuỗi ngày vào app và huy hiệu.</li></ul>`],
 ['QR nhận tiền',`<p>Tiện ích › <b>QR nhận tiền</b>: điền ngân hàng, số tài khoản và tên một lần là xong. Trong Sổ nợ, Chia bill và Chuyến đi, cạnh tên người nợ cậu có nút <b>QR</b>, bấm vào là mã có sẵn số tiền và nội dung.</p><p>Đưa màn hình cho bạn quét, hoặc bấm <b>Gửi ảnh QR</b> để gửi qua Zalo, Messenger. Mã theo chuẩn VietQR các ngân hàng Việt Nam dùng chung. Lần đầu nên tự quét thử xem đúng tên mình chưa. App chỉ tạo mã, không biết tiền đã vào hay chưa, nên nhận được rồi thì bấm <b>Đã chuyển</b> hoặc <b>Xong</b>.</p>`],
 ['Chuyến đi',`<p>Tiện ích › <b>Chuyến đi</b>: đặt tên, ngày đi, ngày về, ngân sách. Khoản chi ghi trong mấy ngày đó tự gom vào chuyến (trừ khoản định kỳ như tiền nhà). Khoản nào không liên quan thì bấm ✕, vé đặt trước thì bấm <b>Gom thêm khoản đã ghi</b>.</p><p>Đi chung thì thêm tên bạn. Tab <b>Cả nhóm</b> ghi ai trả khoản nào, chia khoản cậu đã trả, rồi tính ai chuyển cho ai với ít lần chuyển nhất. Bấm <b>Gửi bảng chốt tiền</b> để dán vào nhóm chat.</p>`],
 ['Sổ mừng và lì xì',`<p>Tiện ích › <b>Sổ mừng</b>: ghi ai mừng cậu và cậu mừng ai, dịp gì, bao nhiêu tiền hay món quà gì. Lúc ghi, gõ tên là hiện lần trước người ta mừng bao nhiêu. Ai cậu chưa mừng lại thì có nhãn <b>Chưa mừng lại</b>.</p><p>Để bật <b>Ghi luôn vào sổ chi tiêu</b> thì khoản đó cũng nằm trong thu chi, sửa bên nào thì bên kia đổi theo. Gõ nhanh “mừng cưới Nam 500k” app cũng gợi ý ghi vào đây.</p><p>Trước Tết 60 ngày có thẻ <b>Tính tiền lì xì</b>: nhập mấy bé, mỗi bé bao nhiêu, app cộng tổng và nói cần đổi mấy tờ mỗi loại.</p>`],
 ['Chuỗi lửa',`<p>Mỗi ngày mở app là chuỗi tự cộng thêm một ngày, không cần ghi khoản nào. Hôm nào không tiêu gì vẫn được tính. Vắng vài hôm thì chuỗi đứng yên chờ cậu, chỉ bắt đầu lại nếu vắng quá 7 ngày liền. Lửa đổi màu theo mốc: cam (1 ngày), hồng (30), tím (100), xanh (200), ngọc (300), vàng (365), cầu vồng (500).</p>`],
 ['Trợ lý Bông',`<p>Chạm Bông ở góc màn hình để hỏi “tháng này tiêu bao nhiêu cho ăn uống” hay nhờ ghi “hôm qua đổ xăng 70k”. Bông soạn sẵn, cậu xem lại rồi bấm Lưu. Nhấn giữ Bông để kéo sang chỗ khác nếu bị che.</p><p>Bông trả lời thông minh hơn khi kết nối qua Apps Script và có khoá Gemini.</p>`],
 ['Tự ghi từ ngân hàng',`<p>Cần kết nối qua Apps Script. Vào Cài đặt › Tự ghi từ ngân hàng và làm theo hướng dẫn cho Android (MacroDroid) hoặc iPhone (Phím tắt). Mỗi khi app ngân hàng báo biến động số dư, khoản đó tự vào sổ với nhãn 🏦, tự thêm dấu tiếng Việt và đoán danh mục.</p>`],
 ['Đồng bộ và dùng nhiều máy',`<p>Chấm màu cạnh chữ trạng thái: <b>xanh</b> là đã lưu lên Google Sheets, <b>vàng</b> là đang chờ gửi, <b>đỏ</b> là có lỗi, <b>xám</b> là chưa kết nối Google trong lần mở app này. Chạm vào để xem lần đồng bộ gần nhất, số thay đổi đang chờ và cách xử lý.</p><p>Khi dùng đăng nhập Google, mở app là thấy ngay dữ liệu trên máy. Chạm <b>Đồng bộ</b> để lấy bản mới nhất. Nếu còn thay đổi chưa gửi, app tự chuyển qua Google 1–2 giây để gửi lên.</p><p>Mất mạng vẫn ghi bình thường, có mạng lại app tự gửi lên. Nếu hai máy cùng sửa một khoản, app giữ bản gửi sau và báo trong màn Tình trạng đồng bộ.</p>`],
 ['Tuỳ chỉnh giao diện',`<p>Nhấn giữ một khối ở trang chủ hoặc Thống kê để kéo đổi chỗ hay ẩn đi. Chạm ảnh đại diện › <b>Hồ sơ</b> để đổi tên và chọn ảnh từ máy. Menu tài khoản có Bảng màu (12 bảng có sẵn, tự chọn từng màu hoặc chọn 1 màu để app phối), chế độ tối, giao diện theo mùa, tiếng Anh, icon danh mục dễ thương hoặc emoji.</p><p>Cài đặt › Giao diện có thêm: mức <b>hiệu ứng chuyển động</b> (Tự động, Đầy đủ, Nhẹ; máy ì thì chọn Nhẹ), hiệu ứng mở đầu và công tắc <b>Dynamic Island</b>.</p>`],
 ['Bảo mật và sao lưu',`<p>Cài đặt › Dữ liệu & bảo mật để bật, đổi hoặc tắt mã PIN. Có PIN thì app tự khoá khi rời đi quá 1 phút, vẫn đồng bộ ngầm khi đang khoá.</p><p>Cài đặt › <b>Sao lưu & phục hồi</b>: tải một file chứa toàn bộ dữ liệu (giao dịch, ví, hũ, nợ, chia bill, chuyến đi, sổ mừng, ngân sách, cài đặt giao diện). Đổi máy hay lỡ xoá thì chọn file đó để phục hồi. Nên sao lưu định kỳ nếu chỉ lưu trên máy. Ngoài ra mỗi ngày app tự cất một bản dự phòng trên máy, giữ 10 ngày, lỡ xoá nhầm thì phục hồi ngay trong màn này. Xuất CSV chỉ chứa giao dịch, dùng để mở bằng Excel.</p><p>Quên PIN: xoá dữ liệu trang của app trong cài đặt trình duyệt, mở lại app và đăng nhập Google (hoặc kết nối lại Apps Script). Dữ liệu trên Google Sheets vẫn còn nguyên.</p>`],
 ['Nghe nhạc',`<p><b>Nhạc nền</b>: Cài đặt › Âm thanh & nhạc nền. App có sẵn bài “Chiều mây”, không lời, nghe được khi không có mạng. Bật tắt và chỉnh to nhỏ ngay ở đó.</p><p>Muốn nghe bài khác thì vào Tiện ích › <b>Trung tâm nhạc</b>. Đang phát thì có nút nhạc nhỏ cạnh ảnh đại diện, chạm để mở lại.</p><ul><li><b>Thêm file nhạc</b> trên máy: phát được khi tắt màn hình, không cần mạng. Đặt tên file kiểu “Nghệ sĩ - Tên bài”.</li><li><b>YouTube</b>: dán link vào ô tìm, hoặc thêm API key để tìm thẳng. Khung video luôn hiện khi đang phát; ra trang khác thì thu thành ô nhỏ ở góc.</li><li><b>Nghe nhanh</b>: nhạc mùa, bài gần đây, bài yêu thích. <b>Album mùa</b>: tự chọn bài cho từng mùa.</li></ul><p>Thích viên đen kiểu iPhone ở đầu màn hình thì bật <b>Dynamic Island</b> trong Cài đặt › Giao diện: hiện bài đang phát, đồng bộ và thông báo, chạm để mở rộng.</p>`],
 ['Xoá dữ liệu',`<p>Cài đặt › Tài khoản Google › <b>Xoá dữ liệu trên Google</b>: app xoá vĩnh viễn bảng tính “Sổ chi tiêu” trong Drive và gỡ quyền của app. Có thể chọn xoá luôn dữ liệu trên máy.</p><p>Chỉ muốn xoá trên máy này: Cài đặt › Đặt lại app trên máy này.</p><p>Đăng xuất cũng gỡ quyền Google, nhưng giữ nguyên bảng tính và dữ liệu trên máy.</p>`]];
const GUIDE_EN=[
 ['Getting started',`<p>The first time you open the app you have 3 choices:</p><ul><li><b>Sign in with Google</b>: the app creates a “Sổ chi tiêu” spreadsheet in your Drive and keeps everything there. Switch phones or open it on a computer, sign in with the same account and your data is back.</li><li><b>Connect via Apps Script</b>: for people who install Code.gs themselves to get Bông (Gemini), receipt photos, email reminders and bank auto-logging.</li><li><b>This device only</b>: no account needed, but deleting the app or changing phones loses your data.</li></ul><p>A 4–6 digit PIN to lock the app is optional; turn it on any time in Settings.</p>`],
 ['Add an expense or income',`<ol><li>Tap the <b>+</b> button in the middle of the bottom bar.</li><li>Choose <b>Expense</b> or <b>Income</b>, pick a category and type the amount on the keypad (the <b>000</b> key adds thousands quickly).</li><li>Pick a wallet, change the date or add a note if needed, then tap <b>Save</b>.</li></ol><p>Faster: type in the top box, <b>accents not needed</b>: “banh mi 15”, “tra sua 45k hom qua”, “luong 12tr”. Right below you see how the app reads it; tap whatever is wrong to change it, or just tap Save.</p><p>It understands spoken amounts: <b>2 xị rưỡi</b> = 250k, <b>3 củ 5</b> = 3.5 million, <b>1 củ 2</b> = 1.2 million, <b>2 tỏi</b> = 2 billion, 5 lít = 500k, 1tr2, trăm rưỡi.</p><p>Type several entries at once, separated by commas: “bánh mì 15, trà sữa 45k, đổ xăng 80”. <b>Save, add another</b> (or the Send key on your keyboard) keeps the sheet open. Saved by mistake? Tap <b>Undo</b>.</p>`],
 ['Speak to add',`<p>Tap the <b>mic</b> in the quick box, or <b>hold the + button</b> for half a second and let go, then say “coffee 25 thousand, taxi 80 thousand yesterday”. The app splits it into entries; check them and tap Save.</p><p>The first time, your phone asks for microphone access. On iPhone the app records a short clip and Bông writes it down, so you need to be online. If listening doesn’t work, the mic on your keyboard does the same job.</p>`],
 ['It learns from you',`<p>The app remembers how you log things. If you once saved “Be 500k” as income, typing “be 500k” later picks income by itself. Whenever you change a category or switch between expense and income, it remembers for next time.</p><p>Learning happens on your device; nothing is sent anywhere.</p>`],
 ['Edit or delete a transaction',`<p>Open the <b>History</b> tab and tap a transaction to edit it. Swipe left to show edit and delete. The app always asks before deleting.</p>`],
 ['Find old transactions',`<p>In History, type in the search box (note, category, wallet or amount, with or without Vietnamese accents). Choose a range: this month, 3 months, this year, all time or a custom date range. You can also filter by expense/income, category and wallet.</p>`],
 ['Wallets and balances',`<p>Home shows <b>My wallets</b> with each balance. Tap a wallet to <b>top up, withdraw, move money to another wallet</b> or <b>fix the balance</b> to match your real cash. Each of these goes into the <b>Wallet history</b> below it; tap × to remove a mistake.</p><p>Top-ups, withdrawals and moves don’t count as income or spending unless you turn on the matching switch. Add wallets or change names and starting balances in Settings › Wallets.</p>`],
 ['Budgets',`<p>Settings › Budget: set a limit for the whole month or per category (“800k” or “5tr” both work). Home shows a progress bar that changes colour as you get close and says exactly how much you went over.</p><p>The <b>end-of-month forecast</b> card estimates your total for the month. Early in the month it also looks at previous months, and one-off big items like rent are only counted once.</p>`],
 ['Stats and Wrapped',`<p>The <b>Stats</b> tab: bar chart by week/month/year (‹ › to go back), with <b>day by day</b> right below: tap a day to see its entries. Category donut (tap a slice), comparison with last month, when you tend to spend, net worth and a spending calendar.</p><p><b>Wrapped</b> sums up a month in short story pages you can save as an image. A new month shows a last-month Wrapped banner on Home, and in Stats you can open the Wrapped of any month.</p>`],
 ['Tools',`<ul><li><b>Debts</b>: who owes you, who you owe, due dates, interest and each repayment.</li><li><b>Split bills</b>: create a group, enter bills, split evenly or by person, with one or several payers. The app works out who pays whom.</li><li><b>Trips</b> and <b>Gifts</b>: see the next topics.</li><li><b>Savings jars</b>: set a goal, add money, see how long is left.</li><li><b>Challenges</b>: “7 days without milk tea”, “52-week savings”, app-visit streak and badges.</li></ul>`],
 ['Payment QR',`<p>Tools › <b>Payment QR</b>: enter your bank, account number and name once. In Debts, Split bills and Trips there is a <b>QR</b> button next to anyone who owes you; the code already holds the amount and a message.</p><p>Let your friend scan the screen, or tap <b>Send QR image</b> to share it. It follows VietQR, the standard Vietnamese banks share. Scan it yourself once first to check the name is right. The app only makes the code and can’t see whether the money arrived, so tap <b>Paid</b> or <b>Done</b> once it does.</p>`],
 ['Trips',`<p>Tools › <b>Trips</b>: give it a name, dates and a budget. Everything you log on those days is gathered into the trip (except recurring items such as rent). Tap ✕ on anything unrelated, and use <b>Add earlier expenses</b> for tickets booked before.</p><p>Travelling with friends? Add their names. The <b>Group</b> tab tracks who paid what, splits what you paid and works out who pays whom in the fewest transfers. Tap <b>Send the tally</b> to paste it into your group chat.</p>`],
 ['Gifts and lucky money',`<p>Tools › <b>Gifts</b>: log who gave you something and what you gave, for which occasion, money or a present. When you type a name you see how much they gave last time. Anyone you haven’t given back to is marked <b>Not returned yet</b>.</p><p>With <b>Also log it in my spending</b> on, the amount is part of your income or expenses too, and editing one side updates the other.</p><p>From 60 days before Tết there is a <b>Plan lucky money</b> card: enter how many people and how much each, and the app adds it up and lists the notes you need.</p>`],
 ['Streak flame',`<p>Every day you open the app adds one day to the streak; you don’t need to log anything. A few days away just pause it. It only starts over after more than 7 days in a row without opening the app. The flame changes colour at milestones: orange (1 day), pink (30), purple (100), blue (200), teal (300), gold (365), rainbow (500).</p>`],
 ['Bông assistant',`<p>Tap Bông in the corner to ask “how much did I spend on food this month” or to log “filled up petrol 70k yesterday”. Bông drafts it, you check and tap Save. Press and hold Bông to drag it out of the way.</p><p>Bông gives smarter answers when connected via Apps Script with a Gemini key.</p>`],
 ['Bank auto-logging',`<p>Needs an Apps Script connection. Go to Settings › Bank auto-logging and follow the steps for Android (MacroDroid) or iPhone (Shortcuts). Whenever your bank app sends a balance notification, the entry is logged with a 🏦 tag, Vietnamese accents are added and a category is guessed.</p>`],
 ['Sync and multiple devices',`<p>The dot next to the status: <b>green</b> saved to Google Sheets, <b>yellow</b> waiting to send, <b>red</b> error, <b>grey</b> not connected to Google yet this session. Tap it to see the last sync, pending changes and how to fix problems.</p><p>With Google sign-in, the app opens straight to the data on this device. Tap <b>Sync</b> to get the latest copy. If there are unsent changes, the app hops to Google for a second or two to send them.</p><p>Offline you can keep logging; the app sends everything when you’re back online. If two devices edit the same entry, the later one wins and the Sync screen tells you.</p>`],
 ['Customise the look',`<p>Press and hold a block on Home or Stats to move or hide it. Tap your avatar › <b>Profile</b> to change your name or choose a photo. The account menu has Colour palettes (12 presets, pick each colour or let the app match one colour), dark mode, seasonal themes, English, cute category icons or emoji.</p>`],
 ['Security and backup',`<p>Settings › Security to change the PIN or lock now. The app locks itself after you leave for more than a minute and keeps syncing while locked.</p><p>Settings › <b>Backup & restore</b>: download one file with all your data (transactions, wallets, jars, debts, split bills, trips, gifts, budgets, look settings). If you change phones or delete something by mistake, pick that file to restore. Back up regularly if you only keep data on this device. CSV export only has transactions and is meant for Excel.</p><p>Forgot your PIN: clear the app’s site data in your browser settings, reopen the app and sign in with Google (or reconnect Apps Script). Your Google Sheets data is untouched.</p>`],
 ['Listening to music',`<p><b>Background music</b>: Settings › Sound & music. The app comes with its own instrumental track, “Chiều mây”, which also works offline. Turn it on or off and set the volume there.</p><p>For other songs, tap the black pill at the top (Dynamic Island) or go to Tools › <b>Music center</b>.</p><ul><li><b>Add music files</b> from your device: they keep playing with the screen off and work offline. Name files “Artist - Title”.</li><li><b>YouTube</b>: paste a link in the search box, or add an API key to search directly. The video stays visible while playing; on other pages it shrinks to a small box in the corner.</li><li><b>Quick picks</b>: seasonal music, recently played, favourites. <b>Seasonal albums</b>: pick songs for each season.</li></ul><p>The pill also shows sync status and app notifications. Tap to expand, swipe sideways to switch between music and sync.</p>`],
 ['Delete your data',`<p>Settings › Google account › <b>Delete data on Google</b>: the app permanently deletes the “Sổ chi tiêu” spreadsheet from Drive and removes its access. You can also delete the data on this device at the same time.</p><p>Only this device: Settings › Reset app on this device.</p><p>Signing out also removes Google access but keeps the spreadsheet and the data on this device.</p>`]];
function helpSheet(){const G=lang==='en'?GUIDE_EN:GUIDE;openSheet({title:'Trợ giúp',html:()=>`<div class="guide"><p class="note" style="margin-top:0">Chạm vào từng mục để xem cách dùng.</p>${G.map(([t,h],i)=>`<details${i===0?' open':''}><summary>${t}</summary>${h}</details>`).join('')}${GAS?'':'<p class="legal"><a href="privacy.html" target="_blank" rel="noopener">Chính sách quyền riêng tư</a> · <a href="terms.html" target="_blank" rel="noopener">Điều khoản sử dụng</a> · <a href="xoa-du-lieu.html'+(lang==='en'?'#en':'')+'" target="_blank" rel="noopener">Xoá dữ liệu</a></p>'}</div>`})}

/* ===== #417 Sidebar thu gọn (màn hình rộng) ===== */
const WIDE=matchMedia('(min-width:900px)');let rail=LS.get('ct_rail',false);
const SIDE=[['home','Tổng quan','<path d="M3.5 9.2 10 3.8l6.5 5.4V16.5h-4.2v-4.2H7.7v4.2H3.5z"/>'],['stats','Thống kê','<path d="M4.5 16.5v-6M10 16.5v-12M15.5 16.5v-8"/>'],['hist','Lịch sử','<path d="M7 5.5h10M7 10h10M7 14.5h10M3.5 5.5h.01M3.5 10h.01M3.5 14.5h.01"/>'],['debt','Tiện ích','<path d="M3.5 7h11.5l-3-3M16.5 13H5l3 3"/>'],['set','Cài đặt','<circle cx="10" cy="10" r="2.6"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/>']];
function renderSide(){document.body.classList.toggle('wide',WIDE.matches);const el=$('#side');if(!el||!WIDE.matches||!cfg){if(el)el.innerHTML='';return}
  document.body.style.setProperty('--sw',rail?'64px':'224px');const due=S.debts.filter(d=>!d.closed&&d.due&&daysTo(d.due)<=3).length;
  el.innerHTML=`<div class="u17 ${rail?'is-rail':''}"><aside class="u17-sb" id="u17sb" aria-label="Thanh điều hướng"><div class="u17-hd"><span class="u17-mk" aria-hidden="true">${bunnySVG(mood(),season())}</span><b class="u17-lb">Sổ chi tiêu</b></div>
  <ul class="u17-nav"><li class="u17-pl" aria-hidden="true"></li>${SIDE.map(([k,t,p])=>`<li><button type="button" class="u17-it" data-act="tab" data-tab="${k}" title="${t}" ${ui.tab===k?'aria-current="page"':''}><svg viewBox="0 0 20 20" aria-hidden="true">${p}</svg><span class="u17-lb">${t}</span>${k==='debt'&&due?`<span class="u17-bd" aria-label="${due} khoản sắp đến hạn">${due}</span>`:''}</button></li>`).join('')}</ul>
  <button type="button" class="u17-add" data-act="add" title="Thêm giao dịch"><i aria-hidden="true">+</i><span class="u17-lb">Thêm giao dịch</span></button>
  <button class="u17-tg" type="button" data-act="railTg" aria-controls="u17sb" aria-expanded="${!rail}" aria-label="${rail?'Mở rộng thanh bên':'Thu gọn thanh bên'}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5"/></svg></button></aside></div>`;
  const pl=el.querySelector('.u17-pl'),cur=el.querySelector('.u17-it[aria-current]'),its=[...el.querySelectorAll('.u17-it')];
  pl.style.transition='none';pl.style.setProperty('--py',(SIDE.findIndex(s=>s[0]===(LS.get('ct_lasttab','home')))*44)+'px');void pl.offsetWidth;pl.style.transition='';
  requestAnimationFrame(()=>{if(cur)pl.style.setProperty('--py',cur.parentNode.offsetTop+'px');else pl.style.opacity=0});LS.set('ct_lasttab',ui.tab);
  its.forEach((a,i)=>a.addEventListener('keydown',e=>{const to=e.key==='ArrowDown'?i+1:e.key==='ArrowUp'?i-1:null;if(to===null||!its[to])return;e.preventDefault();its[to].focus()}))}
WIDE.addEventListener&&WIDE.addEventListener('change',()=>{renderSide();if(cfg)render()});

/* ===== #448 Chọn ngôn ngữ + dịch giao diện ===== */
let lang=LS.get('ct_lang','vi');
const LANGS=[['vi','Tiếng Việt','VI'],['en','English','EN']];
const u48Html=()=>{const cur=LANGS.find(l=>l[0]===lang)||LANGS[0];return `<div class="u48" id="u48"><div class="u48-row"><span class="lirow"><i class="ri li">${liSvg('lang')}</i>Ngôn ngữ</span>
  <button type="button" class="u48-b" aria-haspopup="listbox" aria-expanded="false" aria-controls="u48p"><span class="u48-g" aria-hidden="true"><svg viewBox="0 0 22 22"><defs><clipPath id="u48c"><circle cx="11" cy="11" r="8.6"/></clipPath></defs><circle cx="11" cy="11" r="8.6"/><g clip-path="url(#u48c)"><g class="mer"><path d="M-13 2.4c-4.2 2.6-4.2 14.6 0 17.2M-13 2.4c4.2 2.6 4.2 14.6 0 17.2M-5 2.4c-4.2 2.6-4.2 14.6 0 17.2M-5 2.4c4.2 2.6 4.2 14.6 0 17.2M3 2.4c-4.2 2.6-4.2 14.6 0 17.2M3 2.4c4.2 2.6 4.2 14.6 0 17.2M11 2.4c-4.2 2.6-4.2 14.6 0 17.2M11 2.4c4.2 2.6 4.2 14.6 0 17.2M19 2.4c-4.2 2.6-4.2 14.6 0 17.2M19 2.4c4.2 2.6 4.2 14.6 0 17.2M27 2.4c-4.2 2.6-4.2 14.6 0 17.2M27 2.4c4.2 2.6 4.2 14.6 0 17.2"/></g><path d="M2.6 8.2h16.8M2.6 13.8h16.8"/></g></svg></span>
  <span class="u48-lb"><span lang="${cur[0]}" data-notr="1">${cur[1]}</span></span><svg class="u48-cv" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.6 6 7.6l3-3"/></svg></button></div>
  <ul class="u48-p" id="u48p" role="listbox" aria-label="Ngôn ngữ" tabindex="-1">${LANGS.map((l,k)=>`<li class="u48-o" role="option" id="u48o${k}" lang="${l[0]}" aria-selected="${l[0]===lang}" style="--i:${k}"><span data-notr="1">${l[1]}</span><em>${l[2]}</em><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg></li>`).join('')}</ul><p class="u48-live" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p></div>`};
function langBind(){const root=$('#u48');if(!root)return;const b=root.querySelector('.u48-b'),p=root.querySelector('.u48-p'),lb=root.querySelector('.u48-lb'),g=root.querySelector('.u48-g'),os=[...root.querySelectorAll('.u48-o')];
  let cur=Math.max(0,LANGS.findIndex(l=>l[0]===lang)),act=cur;
  const fit=()=>{const s=lb.querySelector('span:not(.is-out)');if(s)lb.style.width=s.offsetWidth+'px'};fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  const setAct=k=>{act=(k+os.length)%os.length;os.forEach((o,n)=>o.classList.toggle('is-act',n===act));p.setAttribute('aria-activedescendant',os[act].id)};
  const open=()=>{root.classList.add('is-open');b.setAttribute('aria-expanded','true');setAct(cur);p.focus({preventScroll:true})};
  const close=back=>{root.classList.remove('is-open');b.setAttribute('aria-expanded','false');os.forEach(o=>o.classList.remove('is-act'));if(back)b.focus({preventScroll:true})};
  function pick(k){close(true);if(k===cur)return;cur=k;os.forEach((o,n)=>o.setAttribute('aria-selected',String(n===k)));
    lb.querySelectorAll('.is-out').forEach(s=>s.remove());const old=lb.querySelector('span'),s=document.createElement('span');s.textContent=LANGS[k][1];s.lang=LANGS[k][0];s.className='is-in';s.dataset.notr='1';
    old.classList.add('is-out');lb.appendChild(s);setTimeout(()=>{if(old.isConnected)old.remove()},420);fit();g.classList.remove('is-spin');void g.offsetWidth;g.classList.add('is-spin');
    root.querySelector('.u48-live').textContent='Ngôn ngữ: '+LANGS[k][1];setTimeout(()=>setLang(LANGS[k][0]),RM()?0:650)}
  b.addEventListener('click',()=>root.classList.contains('is-open')?close():open());
  b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
  os.forEach((o,k)=>{o.addEventListener('click',()=>pick(k));o.addEventListener('pointerenter',()=>{if(root.classList.contains('is-open'))setAct(k)})});
  p.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setAct(act+1)}else if(e.key==='ArrowUp'){e.preventDefault();setAct(act-1)}else if(e.key==='Home'){e.preventDefault();setAct(0)}else if(e.key==='End'){e.preventDefault();setAct(os.length-1)}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(act)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}else if(e.key==='Tab')close()});
  root._close=close}
document.addEventListener('pointerdown',e=>{const r=$('#u48');if(r&&r.classList.contains('is-open')&&!r.contains(e.target)&&r._close)r._close()},true);
function setLang(l){lang=l;LS.set('ct_lang',l);document.documentElement.lang=l;render();refreshSheet();if(l==='en')trAll(document.body)}

/* ===== #266 Bảng màu app ===== */
const PALDEF=['#fdeef4','#dae8ff','#b5cdff','#feabc5','#ffd4e1'],PALN=['Nền','Màu nhạt','Màu chính','Màu nhấn','Nhấn nhạt'];
const PALPRE=[['Mặc định',PALDEF],['Đào cam',['#FFF7F0','#FFE6D5','#FFC9A3','#FFB3C1','#FFE0E6']],['Bạc hà',['#F2FFF9','#D9F7EA','#A8E6CF','#FFD3B6','#FFEBDD']],['Oải hương',['#F8F5FF','#EAE2FF','#C9B5FF','#FFB5D8','#FFE1EF']],['Biển xanh',['#F2FAFF','#D6EEFF','#9FD3FF','#A0F0E0','#DDFBF5']],['Chanh vàng',['#FFFDF0','#FFF5C7','#FFE27A','#B5E8A1','#E3F7DA']],['Hoàng hôn',['#FFF6F3','#FFE0D6','#FFB199','#C7A6FF','#ECE1FF']],['Matcha',['#F7FBF2','#E4F2D4','#B8DB98','#F2C9A0','#FBE8D6']],['Kẹo bông',['#FFF5FB','#FFDDF0','#FFB0DA','#A8D8FF','#DCEFFF']],['Cà phê sữa',['#FBF7F3','#F0E4D8','#D9B99B','#F4A6A6','#FBDCDC']],['Dâu tây',['#FFF5F6','#FFE0E4','#FF9EAE','#B8E3B0','#E4F5E0']],['Tối giản',['#F7F8FA','#E8EBF0','#B9C2D0','#F0B8C8','#FBE3EA']]];
function hex2hsl(hex){const n=parseInt(hex.slice(1),16);let r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]}
function palFrom(hex){const[h,s0]=hex2hsl(hex),H=x=>(x%360+360)%360,s=Math.max(45,Math.min(95,s0)),off=s0<15?0:140;return[hsl2hex(H(h+off*.5),Math.min(s,70),96),hsl2hex(h,s,92),hex.toUpperCase(),hsl2hex(H(h+(off||25)),s0<15?40:90,82),hsl2hex(H(h+(off||25)),s0<15?40:95,92)]}
let PAL=LS.get('ct_pal',null),palLock=[false,false,false,false,false],palDraft=null;
function applyPalette(P){let st=$('#palStyle');if(!P){if(st)st.remove();return}if(!st){st=document.createElement('style');st.id='palStyle';document.head.appendChild(st)}
  const common=`--blue:${P[2]};--blue2:${P[1]};--pink:${P[3]};--pink2:${P[4]};--g1:color-mix(in oklab,${P[2]},#3d55e0 24%);--g2:color-mix(in oklab,${P[3]},#e0306f 24%)`;
  const lightInk=`--blueInk:color-mix(in oklab,${P[2]},#000 52%);--pinkInk:color-mix(in oklab,${P[3]},#000 42%);--bg1:${P[0]};--bg2:color-mix(in oklab,${P[1]},#fff 40%)`,darkInk=`--blueInk:color-mix(in oklab,${P[2]},#fff 35%);--pinkInk:color-mix(in oklab,${P[3]},#fff 28%)`;
  st.textContent=`:root{${common};${lightInk}}@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${darkInk};--bg1:#1d1d3a;--bg2:#141a35}}:root[data-theme=dark]{${darkInk};--bg1:#1d1d3a;--bg2:#141a35}`}
applyPalette(PAL);
function hsl2hex(h,s,l){s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(c*255).toString(16).padStart(2,'0')};return('#'+f(0)+f(8)+f(4)).toUpperCase()}
function lum(hex){const n=parseInt(hex.slice(1),16),c=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function palScheme(){const h=Math.random()*360,mode=Math.floor(Math.random()*3),off=mode===0?40:mode===1?180:140,H=x=>(x%360+360)%360;
  return[hsl2hex(H(h+off*.5),70,96),hsl2hex(H(h),90,92),hsl2hex(H(h),85,83),hsl2hex(H(h+off),90,82),hsl2hex(H(h+off),95,92)]}
const LOCKI='<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2.5" y="5.5" width="7" height="5" rx="1.3" fill="currentColor"/><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',OPENI='<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2.5" y="5.5" width="7" height="5" rx="1.3" fill="currentColor"/><path d="M4 5.5V4a2 2 0 0 1 3.8-.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
function paletteSheet(){palDraft=(PAL||PALDEF).slice();openSheet({title:'Bảng màu app',html:()=>`<p class="note">Bấm Xáo màu để ra bảng màu mới. Khoá 🔒 màu ưng ý rồi xáo tiếp. Chạm vào dải màu để sao chép mã.</p>
  <div class="u66" id="u66"><div class="u66-cs">${palDraft.map((c,i)=>`<div class="u66-cl" data-i="${i}"><button type="button" class="u66-cp" data-act="palCopy" data-i="${i}"><small>${PALN[i]}</small><code></code></button><button type="button" class="u66-lk" data-act="palLock" data-i="${i}"></button></div>`).join('')}</div>
  <div class="u66-tb"><button type="button" class="u66-sh" data-act="palShuffle"><svg viewBox="0 0 13 13" aria-hidden="true"><path d="M1.5 4h2.2c1.6 0 2.5.9 3.3 2.5S8.7 9 10.3 9h1.2M1.5 9h2.2c.9 0 1.5-.3 2-.8M8.6 4.8c.5-.5 1-.8 1.7-.8h1.2M10 2.3L11.7 4 10 5.7M10 7.3L11.7 9 10 10.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Xáo màu</button><kbd>Space</kbd></div>
  <div class="u66-pv" aria-hidden="true"><div class="ph"><small>Đã chi · xem trước</small><b>2.450.000 ₫</b></div><div class="pr"><span class="pb">Lưu</span><span class="pc">−45k trà sữa</span></div></div><div class="u66-tt" role="status"></div></div>
  <div class="ct" style="margin-top:16px">Bảng màu có sẵn</div><div class="palpre">${PALPRE.map(([n,p],i)=>`<button type="button" data-act="palPre" data-i="${i}"><span class="pp">${p.slice(1).map(c=>`<i style="background:${c}"></i>`).join('')}</span><small>${n}</small></button>`).join('')}</div>
  <div class="ct" style="margin-top:16px">Tự chọn từng màu</div><p class="note" style="margin-top:0">Chạm vào ô màu để chọn bất kỳ màu nào. Màu đã chọn sẽ tự khoá khi xáo.</p>
  <div class="palown">${palDraft.map((c,i)=>`<label class="palc"><input type="color" data-pc="${i}" value="${c.toLowerCase()}"><span>${PALN[i]}</span></label>`).join('')}</div>
  <label class="palone"><input type="color" id="palOne" value="${palDraft[2].toLowerCase()}"><span><b>Chọn 1 màu yêu thích</b><small>App tự phối các màu còn lại cho hợp</small></span></label>
  <button class="btn" data-act="palApply">Áp dụng cho app</button><button class="btn ghost" data-act="palReset">Về màu mặc định</button>`,bind:()=>{palDraft.forEach((c,i)=>palPaint(i));
  $$('[data-pc]').forEach(inp=>inp.oninput=()=>{const i=+inp.dataset.pc;palDraft[i]=inp.value.toUpperCase();palLock[i]=true;palPaint(i)});
  const one=$('#palOne');if(one)one.oninput=()=>{palFrom(one.value).forEach((c,i)=>{palDraft[i]=c;palPaint(i)})}}})}
function palPaint(i){const root=$('#u66');if(!root)return;const col=root.querySelectorAll('.u66-cl')[i],hex=palDraft[i],t=lum(hex)>.35?'#1A1A1A':'#FFFFFF',lk=col.querySelector('.u66-lk'),cp=col.querySelector('.u66-cp');
  col.style.setProperty('--c',hex);col.style.setProperty('--t',t);cp.querySelector('code').textContent=hex;lk.innerHTML=palLock[i]?LOCKI:OPENI;lk.setAttribute('aria-pressed',palLock[i]);
  lk.setAttribute('aria-label',PALN[i]+' '+hex+(palLock[i]?' — mở khoá':' — khoá'));cp.setAttribute('aria-label',PALN[i]+' '+hex+' — sao chép');root.style.setProperty('--p'+i,hex);const ci=document.querySelector('[data-pc="'+i+'"]');if(ci&&/^#[0-9a-f]{6}$/i.test(hex))ci.value=hex.toLowerCase()}
function palShuffle(){const root=$('#u66');if(!root)return;const n=palScheme(),sh=root.querySelector('.u66-sh');sh.classList.remove('is-spin');void sh.offsetWidth;sh.classList.add('is-spin');
  n.forEach((hex,i)=>{if(palLock[i])return;setTimeout(()=>{palDraft[i]=hex;palPaint(i)},RM()?0:i*70)})}
document.addEventListener('keydown',e=>{if(e.key===' '&&$('#u66')&&!/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)){e.preventDefault();palShuffle()}});

/* ===== Dịch giao diện sang tiếng Anh ===== */
const EN={'Xoá dữ liệu trên Google…':'Delete data on Google…','Xoá dữ liệu trên Google':'Delete data on Google','Xoá luôn dữ liệu trên máy này':'Also delete data on this device','Xoá vĩnh viễn':'Delete permanently','Đang xoá…':'Deleting…','Xoá dữ liệu':'Delete data','Không lấy lại được. Muốn giữ một bản thì sao lưu trước.':'This cannot be undone. Make a backup first if you want a copy.','💾 Sao lưu trước':'💾 Back up first','Tổng quan':'Home','Thống kê':'Stats','Lịch sử':'History','Tiện ích':'Tools','Cài đặt':'Settings','Tiện ích ':'Tools','Đã chi':'Spent','Thu nhập':'Income','Còn dư':'Left','Ngân sách':'Budget','Chỉnh':'Edit','Ví của tui':'My wallets','Gần đây':'Recent','Xem tất cả':'See all',
 '🔮 Dự báo cuối tháng':'🔮 End-of-month forecast','🫙 Hũ tiết kiệm':'🫙 Savings jars','Theo danh mục':'By category','Lịch chi tiêu':'Spending calendar','Chỉ số tháng':'Monthly stats','Trung bình/ngày':'Avg per day','Số khoản chi':'Expenses','Ngày tiêu nhiều nhất':'Biggest day','Khoản lớn nhất':'Biggest expense',
 'Ít':'Less','Nhiều':'More','Tuần':'Week','Tháng':'Month','Năm':'Year','Tuần này':'This week','TB':'Avg','Tổng chi':'Total spent','Xem giao dịch ›':'View transactions ›','Chạm lát bánh để xem chi tiết · chạm danh mục để bật/tắt':'Tap a slice for details · tap a category to toggle',
 'Tất cả':'All','Chi':'Expense','Thu':'Income','Mọi danh mục':'All categories','Mọi ví':'All wallets','🔎 Tìm theo ghi chú, danh mục':'🔎 Search notes, categories','Vuốt sang trái để sửa hoặc xoá.':'Swipe left to edit or delete.','Sửa':'Edit','Xoá':'Delete',
 'Quản lý':'Manage','Danh mục':'Categories','Ví & tài khoản':'Wallets & accounts','Khoản định kỳ':'Recurring','Tuỳ chỉnh giao diện':'Customize layout','Ẩn/hiện, sắp xếp':'Show/hide, reorder','Trò chuyện với Bông':'Chat with Bông','Đơn vị quy đổi':'Conversion units','Giao diện theo mùa':'Seasonal themes','Xoá lịch sử chat với Bông':'Clear chat with Bông','Bảng màu app':'App color palette',
 'Dữ liệu':'Data','Google Sheets':'Google Sheets','Đồng bộ ngay':'Sync now','Xuất CSV':'Export CSV','Bảo mật':'Security','Đổi mã PIN':'Change PIN','Tạo mã PIN':'Create PIN','Khoá ngay':'Lock now','Đặt lại app trên máy này':'Reset app on this device','Thoát xem thử, bắt đầu dùng thật':'Exit demo, start for real','🌐 Ngôn ngữ':'🌐 Language',
 'Thêm giao dịch':'Add transaction','Sửa giao dịch':'Edit transaction','Chi tiêu':'Expense','Lưu':'Save','Lưu thay đổi':'Save changes','Xoá giao dịch':'Delete transaction','Ghi chú':'Note','✨ Gõ nhanh: trà sữa 45k hôm qua':'✨ Quick: bubble tea 45k yesterday','📷 Đính kèm ảnh hoá đơn':'📷 Attach receipt','🧾 Xem hoá đơn':'🧾 View receipt','Gỡ ảnh':'Remove',
 'Xác nhận':'Confirm','Thôi':'Cancel','Đã lưu':'Saved','Trên máy':'Local','Xem thử':'Demo','Chờ đồng bộ':'Pending','Đang đồng bộ':'Syncing','Lỗi':'Error','Ngoại tuyến':'Offline',
 'Hồ sơ':'Profile','Trợ giúp':'Help','Khoá app':'Lock app','Đặt mã PIN':'Set PIN','Thoát xem thử':'Exit demo','Đồng bộ Google Sheets':'Synced with Google Sheets','Đang xem thử':'Demo mode','Chỉ lưu trên máy này':'Saved on this device only','Tên hiển thị':'Display name','Ảnh đại diện':'Avatar',
 '📒 Sổ nợ':'📒 Debts','🍕 Chia bill':'🍕 Split bills','🫙 Hũ':'🫙 Jars','Người ta nợ cậu':'Owed to you','Cậu đang nợ':'You owe','Đang mở':'Open','Đã xong':'Settled','+ Thêm khoản nợ':'+ Add debt','Bạn bè nợ cậu':'Friends owe you','Cậu nợ bạn bè':'You owe friends','+ Tạo nhóm':'+ New group',
 'Đã để dành':'Saved','Tổng mục tiêu':'Total goals','+ Tạo hũ mới':'+ New jar','Đã hoàn thành':'Completed','Hũ tiết kiệm':'Savings jar','Lịch sử ':'History','Rút ra':'Withdraw','Sửa hũ':'Edit jar','Xoá hũ':'Delete jar','Còn thiếu':'Remaining','Còn lại':'Left','Mỗi ngày cần':'Needed per day','Mỗi tuần cần':'Needed per week','Số khác…':'Other…',
 'Hũ tiết kiệm mới':'New savings jar','Sửa hũ ':'Edit jar','Biểu tượng':'Icon','Tên mục tiêu':'Goal name','Số tiền mục tiêu':'Target amount','Hạn (tuỳ chọn)':'Deadline (optional)','Màu hũ':'Jar color','Lưu hũ':'Save jar','Xem trước':'Preview',
 'Bông 🐰 trợ lý của cậu':'Bông 🐰 your assistant','Nhắn cho Bông…':'Message Bông…','Gửi':'Send','Dừng':'Stop','Tháng này tớ tiêu gì nhiều nhất?':'What did I spend most on this month?','Trưa nay ăn phở 50k':'Lunch pho 50k','Nam mượn tớ 200k, hẹn thứ 6 trả':'Nam borrowed 200k, pays back Friday','Ai đang nợ tớ?':'Who owes me?','Bỏ 100k vào hũ':'Put 100k in a jar','Cuối tháng tớ có vượt ngân sách không?':'Will I go over budget this month?','Gợi ý tớ cách tiết kiệm':'Give me saving tips',
 'Bỏ':'Skip','✓ Đã lưu':'✓ Saved','Đã bỏ qua':'Skipped','Xáo màu':'Shuffle','Áp dụng cho app':'Apply to app','Về màu mặc định':'Reset to default','Nền':'Background','Xanh nhạt':'Light blue','Xanh':'Blue','Hồng':'Pink','Hồng nhạt':'Light pink',
 'Hôm nay':'Today','Hôm qua':'Yesterday','T2':'Mon','T3':'Tue','T4':'Wed','T5':'Thur','T6':'Fri','T7':'Sat','CN':'Sun','Ăn uống':'Food','Cafe/trà sữa':'Coffee/tea','Đi lại':'Transport','Mua sắm':'Shopping','Nhà cửa/hoá đơn':'Home/bills','Giải trí':'Fun','Sức khoẻ':'Health','Học tập':'Learning','Khác':'Other','Đăng nhập bằng Google':'Sign in with Google','Đồng bộ':'Sync','Mở bảng tính':'Open spreadsheet','Tình trạng đồng bộ':'Sync status','Đăng xuất (giữ dữ liệu)':'Sign out (keep data)','Đăng nhập lại Google':'Sign in to Google again','Đang chờ gửi':'Waiting to upload','Chưa đồng bộ được':'Not synced','Đang mất mạng':'Offline','Chỉ lưu trên máy':'On this device only','Nơi lưu':'Stored in','Đồng bộ gần nhất':'Last synced','Thay đổi chờ gửi':'Pending changes','Cách xử lý':'How to fix','Đã xem':'Got it','Trùng với thay đổi ở máy khác':'Changed on another device','Tháng đang xem':'This month','3 tháng':'3 months','Năm nay':'This year','Chọn ngày':'Pick dates','Tìm trong tất cả các tháng':'Search all months','Chạm vào từng mục để xem cách dùng.':'Tap a topic to see how it works.','Bắt đầu':'Getting started','Ghi một khoản chi hoặc thu':'Add an expense or income','Sửa hoặc xoá giao dịch':'Edit or delete','Tìm lại giao dịch cũ':'Find old transactions','Ví và số dư':'Wallets & balance','Thống kê và Wrapped':'Stats & Wrapped','Chuỗi lửa':'Streak flame','Trợ lý Bông':'Bông assistant','Đồng bộ và dùng nhiều máy':'Sync & multiple devices','Bảo mật và sao lưu':'Security & backup','Lửa cam':'Orange flame','Lửa hồng':'Pink flame','Lửa tím':'Purple flame','Lửa xanh':'Blue flame','Lửa ngọc':'Jade flame','Lửa vàng':'Gold flame','Lửa cầu vồng':'Rainbow flame','Chưa có lửa':'No flame yet','Kỷ lục':'Best','Huy hiệu':'Badges','Thử thách':'Challenges','Hũ':'Jars','Đang thử thách':'Active challenges','Bắt đầu thử thách mới':'Start a new challenge','Nhập mã PIN':'Enter PIN','Nhập lại mã PIN':'Re-enter PIN','Nhập PIN hiện tại':'Enter current PIN','Huỷ':'Cancel','Lưu ảnh':'Save image','Xem lại':'Replay','Đang chuẩn bị…':'Getting ready…','Ai trả tiền?':'Who paid?','Đã trả':'Paid','Chưa trả':'Unpaid','Thêm hoá đơn':'Add bill','Tạo nhóm':'New group','Thêm khoản nợ':'Add debt','Hạn trả':'Due date','Lịch sử trả':'Payment history','Đã trả hết':'Fully paid','Tự ghi từ ngân hàng':'Auto-log from bank','Phiên bản':'Version','Đang chạy':'Running','Chưa cài':'Not set up','Phiên bản & có gì mới':'Version & what\'s new','Chọn danh mục':'Pick category','Đọc thử':'Try reading','Màu nhạt':'Light','Màu chính':'Main','Màu nhấn':'Accent','Nhấn nhạt':'Light accent','Bảng màu có sẵn':'Preset palettes','Tự chọn từng màu':'Pick each color','Chọn 1 màu yêu thích':'Pick one favorite color','App tự phối các màu còn lại cho hợp':'The app matches the rest for you','Một người trả':'One payer','Nhiều người trả':'Several payers','Chưa chọn danh mục':'No category yet','Icon danh mục':'Category icons','Dễ thương':'Cute','Hiệu ứng icon danh mục':'Category icon effects','Biểu tượng':'Icon','Hoặc dùng emoji':'Or use an emoji','Đã bật icon dễ thương':'Cute icons on','Đã chuyển về emoji':'Switched to emoji','Đã bật hiệu ứng icon':'Icon effects on','Đã tắt hiệu ứng icon':'Icon effects off','Lương':'Salary','Thưởng':'Bonus','Thu khác':'Other income','Tiền mặt':'Cash','Thẻ ngân hàng':'Bank card','Ví điện tử':'E-wallet',
 'Đóng':'Close','Quay lại':'Back','Không có giao dịch nào khớp.':'No matching transactions.','Đã sòng phẳng ✓':'All settled ✓','Thanh điều hướng':'Navigation','Thêm giao dịch ':'Add transaction','Mở menu tài khoản':'Open account menu','Menu tài khoản':'Account menu','Ngôn ngữ':'Language'};
Object.assign(EN,{'Chế độ tối':'Dark mode','Chế độ sáng':'Light mode','Đang theo máy':'Following system','Theo máy':'Use system','Đã chọn tay ·':'Manual ·','Hiện icon trước chữ':'Show icons before labels','Bật':'On','Tắt':'Off','Sổ nợ':'Debts','Chia bill':'Split bills','Dự báo cuối tháng':'End-of-month forecast','Tổng tháng':'Monthly total','Xong':'Done','Ẩn':'Hide','Hiện':'Show','Nạp thêm':'Add money','Rút bớt':'Take out','Chuyển ví':'Transfer','Chỉnh số dư':'Set balance','Số dư hiện tại':'Current balance','Số dư thực tế':'Actual balance','Số tiền':'Amount','Chuyển sang':'Transfer to','Tính là thu nhập':'Count as income','Tính là chi tiêu':'Count as expense','Sửa tên, biểu tượng ví':'Edit wallet name & icon','Thêm ví':'Add wallet','Vượt ngân sách:':'Over budget:','Đang xem thử với dữ liệu mẫu. Vào Cài đặt để bắt đầu dùng thật.':'Demo mode with sample data. Go to Settings to start for real.','Đính kèm ảnh hoá đơn':'Attach receipt','Xem hoá đơn':'View receipt','Tìm theo ghi chú, danh mục':'Search notes, categories','Giữ rồi kéo để đổi chỗ · bấm Ẩn để giấu':'Hold and drag to reorder · tap Hide to hide','Mẹo: nhấn giữ một khối để sắp xếp hoặc ẩn bớt':'Tip: press and hold a block to reorder or hide it','Giao diện theo mùa':'Seasonal themes','Gõ số rồi bấm k hoặc tr':'Type a number, then tap k or tr','Chung':'General'});
const ENRX=[[/^(\d+) ngày liền$/,'$1-day streak'],[/^(\d+) giao dịch$/,'$1 transactions'],[/^Xem thêm \((\d+) giao dịch\)$/,'Show more ($1)'],[/^còn (\d+) ngày tới (.+)$/,'$1 days to next flame'],[/^Wrapped tháng (\d+)$/,'Wrapped · month $1'],[/^Đã chi · (.+)$/,'Spent · $1'],[/^TB (.+)\/ngày$/,'Avg $1/day'],[/^(▲|▼) ?(\d+)% so với (?:cùng kỳ|(?:cùng kỳ )?tháng trước)$/,'$1 $2% vs last month'],[/^Tuần (\d+)$/,'Week $1'],[/^Tuần (\d+) · (.+)$/,'Week $1 · $2'],[/^Năm (\d{4})$/,'Year $1'],[/^Wrapped tháng (\d+), (\d{4})$/,'Wrapped · $1/$2'],
 [/^so với (tuần|tháng|năm|hôm) trước$/,m=>'vs last '+{tuần:'week',tháng:'month',năm:'year',hôm:'day'}[m.match(/với (\S+)/)[1]]],[/^([+−]\d+%) so với (tuần|tháng|năm|hôm) trước$/,(m,a,b)=>a+' vs last '+{tuần:'week',tháng:'month',năm:'year',hôm:'day'}[b]],
 [/^Vượt số dư (.+?) (\S+ ₫)$/,'Over $1 balance by $2'],[/^(\d+)% tổng$/,'$1% of total'],[/^Xem giao dịch (.+) ›$/,'View $1 ›'],[/^(\d+) danh mục đang chọn$/,'$1 categories selected'],[/^trên (.+) tổng$/,'of $1 total']];
const trS=s=>{const k=s.trim();if(!k)return null;if(EN[k])return s.replace(k,EN[k]);for(const[r,v]of ENRX)if(r.test(k)){const o=k.replace(r,v);if(o===k||o.includes(k))return null;return s.replace(k,o)}
  if(k.includes(' · ')){const o=k.split(' · ').map(x=>trS(x)??x).join(' · ');if(o!==k)return s.replace(k,o)}return null};
const TL=s=>lang==='en'?trS(String(s))??s:s;   // dịch tại chỗ cho chữ nằm trong vùng không dịch tự động
function trAll(root){if(lang!=='en'||!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest('[data-notr],script,style,textarea,.bub,.tm b,.tm span')?1:2});let n;const L=[];while((n=w.nextNode()))L.push(n);
  L.forEach(n=>{const t=trS(n.nodeValue);if(t!=null&&t!==n.nodeValue)n.nodeValue=t});
  (root.querySelectorAll?[...(root.matches&&root.matches('[placeholder],[aria-label],[title]')?[root]:[]),...root.querySelectorAll('[placeholder],[aria-label],[title]')]:[]).forEach(e=>{['placeholder','aria-label','title'].forEach(a=>{const v=e.getAttribute(a);if(v){const t=trS(v);if(t!=null&&t!==v)e.setAttribute(a,t)}})})}
new MutationObserver(ms=>{if(lang!=='en')return;for(const m of ms){if(m.type==='characterData'){const t=trS(m.target.nodeValue);if(t!=null&&t!==m.target.nodeValue&&m.target.parentElement&&!m.target.parentElement.closest('[data-notr],textarea,.bub'))m.target.nodeValue=t}else m.addedNodes.forEach(n=>{if(n.nodeType===1)trAll(n);else if(n.nodeType===3&&n.parentElement&&!n.parentElement.closest('[data-notr],textarea,.bub')){const t=trS(n.nodeValue);if(t!=null)n.nodeValue=t}})}}).observe(document.body,{childList:true,subtree:true,characterData:true});

/* ===== #406 Ô nhập mã PIN ===== */
const waitMs=ms=>new Promise(r=>setTimeout(r,ms));
const pinMax=()=>G.step==='unlock'||G.step==='old'?pin.n:G.step==='confirm'?G.first.length:6;
function u06Html(){const n=pinMax();return `<div class="u06-wrap"><div class="u06-row" id="u06" role="group" aria-label="Mã PIN ${n} số" style="grid-template-columns:repeat(${n},46px)">${Array.from({length:n},(_,k)=>`<div class="u06-b ${G.step==='new'&&k>=4?'opt':''} ${k<G.buf.length?'is-fill':''} ${k===G.buf.length?'is-cur':''}" style="--i:${k};--mx:${(((n-1)/2-k)*54).toFixed(0)}px;--d:${(Math.abs((n-1)/2-k)*2).toFixed(1)}"><span class="u06-g">${k<G.buf.length?'●':''}</span></div>`).join('')}</div><svg class="u06-ck" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="30"/><path d="M18 30.5l8 8L42.5 22"/></svg></div><p class="u06-live" role="status"></p>`}
function u06Draw(pop){const row=$('#u06');if(!row)return;[...row.children].forEach((b,k)=>{const g=b.firstChild,v=k<G.buf.length?'●':'';b.classList.toggle('is-fill',!!v);b.classList.toggle('is-cur',k===G.buf.length&&!G.busy);
    if(g.textContent!==v){g.textContent=v;if(v&&k===pop&&!RM()){g.classList.remove('is-pop');void g.offsetWidth;g.classList.add('is-pop')}}});
  const nk=document.querySelector('.pk .nk[data-act=pinok]');if(nk)nk.textContent=G.step==='new'&&G.buf.length>=4?'Xong':'';const e=$('#gate .err');if(e)e.textContent=G.err}
function u06Err(msg){const row=$('#u06');G.err=msg;u06Draw();if(!row)return;row.classList.add('is-err');row.classList.remove('is-shake');void row.offsetWidth;row.classList.add('is-shake');const l=document.querySelector('.u06-live');if(l)l.textContent=msg;try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}}
async function pinKey(k){if(G.busy)return;
  if(k==='del'){G.buf=G.buf.slice(0,-1);G.err='';u06Draw();return}
  if(G.buf.length>=pinMax())return;snd('tap');G.buf+=k;G.err='';const row=$('#u06');if(row)row.classList.remove('is-err');u06Draw(G.buf.length-1);
  if((G.step==='unlock'||G.step==='old')&&G.buf.length===pin.n){G.busy=true;u06Draw();row&&row.classList.add('is-busy');
    const ok=await hash(G.buf)===pin.h;await waitMs(RM()?150:520);row&&row.classList.remove('is-busy');
    if(ok){snd('unlock');row&&row.classList.add('is-merge');const l=document.querySelector('.u06-live');if(l)l.textContent='Đã mở khoá';await waitMs(RM()?250:950);G.busy=false;
      if(G.step==='old'){G={step:'new',buf:'',first:'',err:''};return gate()}return unlockDone()}
    snd('err');u06Err('Sai mã PIN');await waitMs(RM()?300:700);G.buf='';G.busy=false;row&&row.classList.remove('is-err');u06Draw();return}
  if(G.step==='confirm'&&G.buf.length===G.first.length)return pinOk();
  if(G.step==='new'&&G.buf.length===6)return pinOk()}
async function pinOk(){if(G.busy||G.buf.length<4)return;
  if(G.step==='new'){G.first=G.buf;G.buf='';G.step='confirm';return gate()}
  if(G.step==='confirm'){const row=$('#u06');
    if(G.buf!==G.first){G.busy=true;u06Err('Hai lần nhập không khớp, thử lại nhé');await waitMs(RM()?300:750);G={step:'new',buf:'',first:'',err:'Hai lần nhập không khớp, thử lại nhé'};return gate()}
    G.busy=true;row&&row.classList.add('is-merge');pin={h:await hash(G.buf),n:G.buf.length};LS.set('ct_pin',pin);await waitMs(RM()?250:950);G.busy=false;toast('Đã đặt mã PIN 🔒');unlockDone()}}

/* ===== #447 Công tắc ngày / đêm ===== */
let themeMode=LS.get('ct_mode','auto');const MQD=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>themeMode==='dark'||(themeMode==='auto'&&MQD.matches);
function applyMode(){const r=document.documentElement;if(themeMode==='auto'){if(r.dataset.ctTheme){delete r.dataset.theme;delete r.dataset.ctTheme}}else{r.dataset.theme=themeMode;r.dataset.ctTheme='1'}
  document.querySelectorAll('meta[name=theme-color]').forEach(m=>{if(themeMode==='auto')m.setAttribute('content',m.media.includes('dark')?'#1a1b35':'#fdeef4');else m.setAttribute('content',isDark()?'#1a1b35':'#fdeef4')})}
applyMode();MQD.addEventListener&&MQD.addEventListener('change',()=>{if(themeMode==='auto')document.querySelectorAll('.u47-b').forEach(b=>b.setAttribute('aria-checked',String(isDark())))});
const u47Html=()=>`<div class="u47row"><div><b>Chế độ tối</b><small id="u47t">${themeMode==='auto'?'Đang theo máy':'Đã chọn tay · <button type="button" data-act="modeAuto">Theo máy</button>'}</small></div>
  <span class="u47-z"><button type="button" class="u47-b" role="switch" aria-checked="${isDark()}" aria-label="Chế độ tối" data-act="modeTg"><span class="u47-sky"></span><span class="u47-ngt"></span>
  <svg class="u47-sr" viewBox="0 0 90 58" aria-hidden="true"><path d="M14 9Q14 14 19 14Q14 14 14 19Q14 14 9 14Q14 14 14 9Z"/><path d="M42 6Q42 10 46 10Q42 10 42 14Q42 10 38 10Q42 10 42 6Z"/><path d="M28 31Q28 35 32 35Q28 35 28 39Q28 35 24 35Q28 35 28 31Z"/><path d="M60 23Q60 26 63 26Q60 26 60 29Q60 26 57 26Q60 26 60 23Z"/><circle cx="7" cy="31" r="1.3"/><circle cx="50" cy="42" r="1.1"/><circle cx="68" cy="10" r="1.3"/><circle cx="36" cy="51" r="1"/><circle cx="76" cy="38" r="1"/></svg>
  <span class="u47-halo"><i></i><i></i><i></i></span><svg class="u47-cl" viewBox="0 0 136 68" aria-hidden="true"><g fill="#CFE7FF"><circle cx="34" cy="46" r="18"/><circle cx="58" cy="36" r="20"/><circle cx="86" cy="40" r="18"/><circle cx="110" cy="28" r="21"/><circle cx="132" cy="40" r="18"/></g><g fill="#FFFFFF"><circle cx="22" cy="60" r="16"/><circle cx="46" cy="52" r="18"/><circle cx="74" cy="56" r="18"/><circle cx="98" cy="46" r="19"/><circle cx="124" cy="54" r="19"/></g></svg>
  <span class="u47-th"><svg viewBox="0 0 62 62" aria-hidden="true"><circle cx="22" cy="24" r="6.5"/><circle cx="40" cy="38" r="8"/><circle cx="39" cy="18" r="3.6"/></svg></span></button></span></div>`;
function setMode(m){themeMode=m;LS.set('ct_mode',m);applyMode();document.querySelectorAll('.u47-b').forEach(b=>b.setAttribute('aria-checked',String(isDark())));const t=$('#u47t');if(t)t.innerHTML=m==='auto'?'Đang theo máy':'Đã chọn tay · <button type="button" data-act="modeAuto">Theo máy</button>';
  const av=document.querySelector('.u08-it[data-act=modeMenu] span');if(av)av.textContent=isDark()?'Chế độ sáng':'Chế độ tối'}

/* ===== 16-home-extras.js ===== */
/* ===== Ví ở trang chủ: nạp / rút / chuyển / chỉnh số dư ===== */
function walQuick(id){const w0=S.wallets.find(x=>x.id===id);if(!w0)return;const q={mode:'in',rec:false};
  openSheet({title:w0.emoji+' '+w0.name,q,html:()=>{const w=S.wallets.find(x=>x.id===id)||w0,others=wals().filter(x=>x.id!==id);
    const tip={in:q.rec?'Ghi thành một khoản thu nhập, có tính vào thống kê.':'Chỉ cộng vào số dư ví, không tính là thu nhập (ví dụ rút tiền ATM bỏ vào ví).',out:q.rec?'Ghi thành một khoản chi tiêu, có tính vào thống kê.':'Chỉ trừ số dư ví, không tính là chi tiêu.',move:'Chuyển giữa hai ví, không ảnh hưởng thống kê thu chi.',set:'Nhập số tiền thật đang có, app tự điều chỉnh cho khớp.'}[q.mode];
    return `<div class="dhead"><p>Số dư hiện tại</p><div class="wq-bal num">${fmt(balance(w))}</div></div>
    <div class="seg four">${[['in','Nạp thêm'],['out','Rút bớt'],['move','Chuyển ví'],['set','Chỉnh số dư']].map(([k,t])=>`<button class="${q.mode===k?'on':''}" data-act="wqMode" data-m="${k}">${t}</button>`).join('')}</div>
    <label class="f">${q.mode==='set'?'Số dư thực tế':'Số tiền'}</label><input class="inp num" id="wqA" inputmode="decimal" placeholder="VD: 500k" autocomplete="off">
    ${q.mode==='move'?`<label class="f">Chuyển sang</label><select class="inp" id="wqTo">${others.map(o=>`<option value="${esc(o.id)}">${esc(o.emoji+' '+o.name)} · ${fmtS(balance(o))}</option>`).join('')}</select>`:''}
    ${q.mode==='in'||q.mode==='out'?`<div class="tog">${q.mode==='in'?'Tính là thu nhập':'Tính là chi tiêu'}<button class="${q.rec?'on':''}" data-act="wqRec" aria-label="Bật/tắt"></button></div>
      ${q.rec?`<select class="inp" id="wqC">${cats(q.mode==='in'?'income':'expense').map(c=>`<option value="${esc(c.id)}">${esc(catEmo(c)+' '+c.name)}</option>`).join('')}</select>`:''}`:''}
    <p class="note">${tip}</p><button class="btn" data-act="wqSave" data-id="${esc(id)}">Lưu</button><button class="btn ghost" data-act="walEdit" data-id="${esc(id)}">Sửa tên, biểu tượng ví</button>${wmList(w)}`}})}
/* v3.5: lịch sử nạp / rút / chuyển / chỉnh số dư của ví, xoá được từng dòng để hoàn tác */
const wmName=id=>{const w=S.wallets.find(x=>x.id===id);return w?w.emoji+' '+w.name:'ví đã xoá'};
function wmLine(m,wid){const inc=m.toId===wid?m.amount:-m.amount;
  const t=m.kind==='move'?(m.toId===wid?'Nhận từ '+wmName(m.fromId):'Chuyển sang '+wmName(m.toId)):m.kind==='in'?'Nạp thêm':m.kind==='out'?'Rút bớt':'Chỉnh số dư';
  return `<div class="wm"><div><b>${esc(t)}</b><small>${esc(dShort(m.date))}${m.note?' · '+esc(m.note):''}</small></div><span class="num ${inc>=0?'pos':'neg'}">${inc>=0?'+':'−'}${fmt(Math.abs(inc))}</span><button class="ib" data-act="wmDel" data-id="${esc(m.id)}" aria-label="Xoá">×</button></div>`}
function wmList(w){const l=S.moves.filter(m=>m.toId===w.id||m.fromId===w.id).sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt-a.createdAt);
  return l.length?`<div class="ct" style="margin-top:16px">Lịch sử ví</div><div class="wml">${l.slice(0,30).map(m=>wmLine(m,w.id)).join('')}</div>${l.length>30?`<p class="note">Hiện 30 dòng gần nhất</p>`:''}`:''}
/* ===== Ô nhập tiền: thêm nút .000 / k / tr cho bàn phím số ===== */
function enhanceMoney(root){if(!root)return;root.querySelectorAll('input[inputmode=decimal]:not([data-mx])').forEach(inp=>{inp.dataset.mx=1;if(inp.closest('.shr,.urow'))return;
  const bar=document.createElement('div');bar.className='mx';bar.innerHTML=`<span class="mxp num"></span><span class="mxc">${(inp.dataset.pct?[['%','%'],['k','k'],['tr','tr']]:[['000','.000'],['k','k'],['tr','tr']]).map(([u,t])=>`<button type="button" tabindex="-1" data-u="${u}" aria-label="Thêm ${t}">${t}</button>`).join('')}</span>`;
  inp.insertAdjacentElement('afterend',bar);const pv=bar.querySelector('.mxp');
  const up=()=>{const s=inp.value.trim(),v=parseMoney(s);pv.textContent=s&&inp.dataset.pct&&/%$/.test(s)?'= '+s+' tiền gốc':s?(isNaN(v)?'Chưa đúng, thử 800k hoặc 1,5tr':'= '+fmt(v)):(document.activeElement===inp?'Gõ số rồi bấm k hoặc tr':'')};inp.addEventListener('input',up);inp.addEventListener('focus',()=>{bar.classList.add('on');up()});inp.addEventListener('blur',()=>{bar.classList.remove('on');up()});up();
  bar.querySelectorAll('button').forEach(b=>{b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',e=>{e.stopPropagation();let v=inp.value.trim().replace(/\s*(k|tr|m|ty|tỷ|%)$/i,'');if(!v){inp.focus();return}
    inp.value=b.dataset.u==='%'?v+'%':b.dataset.u==='000'?v.replace(/[.,\s]/g,'')+'000':v+b.dataset.u;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus()})})})}

/* ===== Nhấn giữ để sắp xếp / ẩn khối ===== */
let EDIT=null,lp=null,drag=null,suppressT=0;
/* v6: vừa chuyển trang thì vẽ trước mấy khối nằm trong tầm mắt, các khối bên dưới vẽ ngay sau khi màn hình đã hiện → bấm là mở liền */
let LAZY=false,SECREST=null,lazT=0;const LAZYN=3;
function flushSecs(){clearTimeout(lazT);const r=SECREST;SECREST=null;if(!r||ui.tab!==r.tab)return;const c=document.querySelector(`main .secs[data-tab="${r.tab}"]`);if(!c)return;c.insertAdjacentHTML('beforeend',r.k.map(r.f).join(''));if(r.tab==='stats'){mountBar();mountDonut();drawWorth()}secsReady()}
function secsReady(){}
function secWrap(tab,SEC){SECREST=null;clearTimeout(lazT);const all=lay(tab,true),hid=(LAYC[tab]||{}).hide||[],ed=EDIT===tab,info=k=>LAYDEF[tab].find(x=>x[0]===k)||[k,'',k];
  const one=k=>{const h=hid.includes(k);if(h&&!ed)return '';const html=h?'':SEC[k]();if(!ed&&!String(html).trim())return '';const[,ic,name]=info(k);
    return `<div class="sec ${h?'hid':''}" data-sec="${k}">${ed?`<div class="secx"><span class="grip" aria-hidden="true">⋮⋮</span><b><span class="ico">${ic} </span>${name}</b><button type="button" class="sech" data-act="${h?'edShow':'edHide'}" data-k="${k}">${h?'Hiện':'Ẩn'}</button></div>`:''}${html}</div>`};
  let L=all;if(LAZY&&!ed&&all.length>LAZYN+1){L=all.slice(0,LAZYN);SECREST={tab,k:all.slice(LAZYN),f:one};lazT=setTimeout(()=>requestAnimationFrame(()=>setTimeout(flushSecs,0)),30)}
  const body=L.map(one).join('');
  return (ed?`<div class="edbar" role="status"><span>Giữ rồi kéo để đổi chỗ · bấm Ẩn để giấu</span><button type="button" data-act="edDone">Xong</button></div>`:'')+`<div class="secs ${ed?'editing':''}" data-tab="${tab}">${body}</div>`+(!ed&&!LS.get('ct_lphint',0)?`<p class="lphint">Mẹo: nhấn giữ một khối để sắp xếp hoặc ẩn bớt</p>`:'')}
function startDrag(sec,y){if(!sec)return;const r=sec.getBoundingClientRect();drag={sec,cont:sec.parentElement,grab:y-r.top,tab:sec.parentElement.dataset.tab};sec.classList.add('drag');moveDrag(y)}
function moveDrag(y){const{sec,cont,grab}=drag;sec.style.transform='none';const sibs=[...cont.children].filter(c=>c!==sec);
  const c=y-grab+sec.offsetHeight/2;
  for(const s of sibs){const r=s.getBoundingClientRect(),mid=r.top+r.height/2,before=sec.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_PRECEDING;
    if(before&&c<mid){cont.insertBefore(sec,s);break}if(!before&&c>mid)cont.insertBefore(sec,s.nextSibling)}
  const nat=sec.getBoundingClientRect().top;sec.style.transform=`translateY(${(y-grab-nat).toFixed(1)}px) scale(1.02)`;
  if(y<90)scrollBy(0,-12);else if(y>innerHeight-110)scrollBy(0,12)}
function endDrag(){const{sec,cont,tab}=drag;sec.classList.remove('drag');sec.style.transform='';const order=[...cont.querySelectorAll('.sec')].map(s=>s.dataset.sec);
  LAYC[tab]={...(LAYC[tab]||{}),order:lay(tab,true).length===order.length?order:order.concat(lay(tab,true).filter(k=>!order.includes(k)))};LS.set('ct_layout',LAYC);drag=null;suppressT=Date.now()}
document.addEventListener('pointerdown',e=>{if(e.button>0||document.body.classList.contains('sh'))return;const sec=e.target.closest('.secs .sec');if(!sec)return;
  const tab=sec.parentElement.dataset.tab,editing=EDIT===tab;if(editing&&e.target.closest('.sech'))return;
  lp={x:e.clientX,y:e.clientY,sec,tab,t:setTimeout(()=>{if(!lp)return;lp.fired=1;suppressT=Date.now();try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}
    if(!editing){EDIT=tab;LS.set('ct_lphint',1);lp=null;render();toast('Đang sắp xếp · giữ rồi kéo, bấm Xong khi xong')}else{startDrag(sec,lp.y);lp=null}},editing?170:520)}});
document.addEventListener('pointermove',e=>{if(drag){moveDrag(e.clientY);return}if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>9){clearTimeout(lp.t);lp=null}},{passive:true});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(lp){clearTimeout(lp.t);lp=null}if(drag)endDrag()}));
document.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.secs'))e.preventDefault()});
document.addEventListener('click',e=>{if(Date.now()-suppressT<450&&!e.target.closest('.sech,.edbar')){e.stopPropagation();e.preventDefault()}},true);

/* ===== Ẩn icon trước chữ ===== */
kwApply();let noico=LS.get('ct_noico',false);document.body.classList.toggle('noico',noico);
const ico=e=>`<span class="ico">${e} </span>`;

/* ===== Lãi cho vay ===== */
const interestOf=d=>Number(d.interest)||0;
const daysBetween=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);
function rateText(amount,interest,date,due){if(!(amount>0)||!(interest>0))return '';const p=interest/amount*100;let s=nfmt(p)+'%';
  if(date&&due){const d=daysBetween(date,due);if(d>0)s+=' · ~'+nfmt(p*365/d)+'%/năm';}return s}
function parseInterest(str,amount){str=String(str||'').trim();if(!str)return 0;if(/%$/.test(str)){const p=parseFloat(str.replace('%','').replace(',','.'));return isNaN(p)?NaN:Math.round((amount||0)*p/100)}return parseMoney(str)}

/* ===== Kéo Bông khắp màn hình ===== */
let BPOS=LS.get('ct_bpos',null),bdrag=null;
function placeBunny(){const b=$('#bunny'),bb=$('#bubble');if(!b)return;if(!BPOS){b.style.left=b.style.top='';b.style.right=b.style.bottom='';if(bb){bb.style.left=bb.style.top=bb.style.right=bb.style.bottom=''}return}
  const W=innerWidth,H=innerHeight,x=Math.max(6,Math.min(W-70,BPOS.x*W)),y=Math.max(40,Math.min(H-150,BPOS.y*H));
  Object.assign(b.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto'});
  if(bb){const left=x>W/2;Object.assign(bb.style,{top:Math.max(10,y-46)+'px',bottom:'auto',left:left?'auto':(x+58)+'px',right:left?(W-x+6)+'px':'auto'});bb.style.borderRadius=left?'16px 16px 4px 16px':'16px 16px 16px 4px'}}
addEventListener('resize',placeBunny);
document.addEventListener('pointerdown',e=>{const b=e.target.closest('#bunny');if(!b)return;const r=b.getBoundingClientRect();bdrag={id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,moved:false,t:setTimeout(()=>{if(bdrag){bdrag.moved=true;b.classList.add('lift');try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}}},350)}});
document.addEventListener('pointermove',e=>{if(!bdrag)return;const b=$('#bunny');if(!bdrag.moved&&Math.hypot(e.clientX-bdrag.sx,e.clientY-bdrag.sy)>8){bdrag.moved=true;b.classList.add('lift')}
  if(bdrag.moved){const x=e.clientX-bdrag.ox,y=e.clientY-bdrag.oy;Object.assign(b.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto'});$('#bubble').classList.remove('show')}},{passive:true});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(!bdrag)return;clearTimeout(bdrag.t);const b=$('#bunny');if(bdrag.moved){b.classList.remove('lift');const r=b.getBoundingClientRect();BPOS={x:r.left/innerWidth,y:r.top/innerHeight};LS.set('ct_bpos',BPOS);placeBunny();suppressT=Date.now()}bdrag=null}));
document.addEventListener('touchmove',e=>{if(bdrag&&bdrag.moved)e.preventDefault()},{passive:false});

/* ===== Bông soi khoản lạ ===== */
const weekStart=d=>{const x=new Date(d+'T00:00:00');x.setDate(x.getDate()-((x.getDay()+6)%7));return ymd(x)};
const addDays=(d,k)=>{const x=new Date(d+'T00:00:00');x.setDate(x.getDate()+k);return ymd(x)};
function soiFind(){return memo('soi',soiFind0)}
function soiFind0(){const td=today(),ex=S.transactions.filter(t=>t.type==='expense'),out=[],ws=weekStart(td),wkey=ws.replace(/-/g,'');
  // 1. danh mục tăng vọt trong tuần
  const byCat={};ex.forEach(t=>{(byCat[t.categoryId]=byCat[t.categoryId]||[]).push(t)});
  for(const[cid,l]of Object.entries(byCat)){const now=l.filter(t=>t.date>=ws&&t.date<=td&&!t.recurringId).reduce((s,t)=>s+t.amount,0);if(now<100000)continue;
    const from=addDays(ws,-56),base=l.filter(t=>t.date>=from&&t.date<ws&&!t.recurringId).reduce((s,t)=>s+t.amount,0)/8,c=cat(cid);
    if(base>0&&now>=2*base&&now-base>=100000)out.push({k:'spike'+cid+wkey,ic:'📈',t:`Tuần này ${c.name} gấp ${nfmt(now/base)}× mọi khi`,d:`${fmtS(now)} so với khoảng ${fmtS(base)}/tuần trong 2 tháng qua`,cat:cid});
    else if(base===0&&now>=300000&&l.some(t=>t.date<from))out.push({k:'spike'+cid+wkey,ic:'📈',t:`Tuần này chi ${c.name} ${fmtS(now)}`,d:'Bình thường gần như không có khoản này',cat:cid})}
  // 2. một khoản lớn bất thường trong 7 ngày
  const from7=addDays(td,-6);
  ex.filter(t=>t.date>=from7&&!t.recurringId).forEach(t=>{const hist=(byCat[t.categoryId]||[]).filter(x=>x.id!==t.id&&x.date>=addDays(td,-90)).map(x=>x.amount).sort((a,b)=>a-b);if(hist.length<5)return;
    const med=hist[Math.floor(hist.length/2)];if(t.amount>=Math.max(3*med,300000))out.push({k:'big'+t.id,ic:'💥',t:`Khoản "${t.note||cat(t.categoryId).name}" ${fmtS(t.amount)} lớn gấp ${nfmt(t.amount/med)}× bình thường`,d:`${dlabel(t.date)} · thường cậu chi khoảng ${fmtS(med)} cho ${cat(t.categoryId).name}`,tx:t.id})});
  // 3. khoản trừ hằng tháng chưa theo dõi
  const recNames=S.recurring.map(r=>r.name.toLowerCase().trim()),groups={};const m0=ymOf(td),months=[m0,addMonth(m0,-1),addMonth(m0,-2),addMonth(m0,-3)];
  ex.filter(t=>!t.recurringId&&t.date>=months[3]+'-01').forEach(t=>{const key=(t.note||'').trim().toLowerCase()||('#'+t.categoryId+'|'+Math.round(t.amount/1000));(groups[key]=groups[key]||[]).push(t)});
  for(const[key,l]of Object.entries(groups)){if(recNames.includes(key))continue;const per={};l.forEach(t=>{const m=ymOf(t.date);(per[m]=per[m]||[]).push(t)});
    if(Object.values(per).some(a=>a.length>1))continue;const ms=months.filter(m=>per[m]);if(ms.length<2)continue;
    const consecutive=ms.length>=2&&(per[months[0]]&&per[months[1]]||per[months[1]]&&per[months[2]]);if(!consecutive)continue;
    const am=ms.map(m=>per[m][0].amount),days=ms.map(m=>+per[m][0].date.slice(8)),avgA=am.reduce((a,b)=>a+b,0)/am.length;
    if(am.some(a=>Math.abs(a-avgA)>avgA*.1)||Math.max(...days)-Math.min(...days)>5||avgA<20000)continue;
    const t=per[ms[0]][0];out.push({k:'sub'+key,ic:'🔁',t:`"${t.note||cat(t.categoryId).name}" ${fmtS(avgA)} có vẻ trừ hằng tháng`,d:`Khoảng ngày ${Math.round(days.reduce((a,b)=>a+b,0)/days.length)} mỗi tháng, ${ms.length} tháng gần đây. Thêm vào khoản định kỳ để khỏi quên?`,sub:{name:t.note||cat(t.categoryId).name,amount:Math.round(avgA),categoryId:t.categoryId,walletId:t.walletId,day:Math.round(days.reduce((a,b)=>a+b,0)/days.length)}})}
  const x=LS.get('ct_soi_x',[]);return out.filter(f=>!x.includes(f.k)).slice(0,4)}
let SOIC=[];
/* v6: chuỗi tính theo ngày VÀO APP, không cần ghi gì. Ngày vắng không được cộng nhưng cũng không làm mất chuỗi, trừ khi vắng quá STREAK_GAP ngày liền.
   Những ngày từng ghi giao dịch trước đây cũng được tính là có vào app. */
const STREAK_GAP=7;
let VIS=LS.get('ct_visits',[]);
function markVisit(){const t=today();if(VIS[VIS.length-1]===t)return false;if(!VIS.includes(t)){VIS.push(t);VIS.sort();VIS=VIS.slice(-1500);LS.set('ct_visits',VIS);DV++}return true}
function streakInfo(){return memo('streak',()=>{const td=today(),D=new Set(VIS);D.add(td);for(const t of S.transactions){if(t.recurringId)continue;if(t.date<=td)D.add(t.date);if(t.createdAt>1.5e12){const c=ymd(new Date(t.createdAt));if(c<=td)D.add(c)}}
  const L=[...D].sort();let run=0,best=0,prev='',from='';for(const d of L){if(prev&&daysBetween(prev,d)<=STREAK_GAP+1)run++;else{run=1;from=d}if(run>best)best=run;prev=d}
  const wk=[];for(let k=6;k>=0;k--){const d=addDays(td,-k);wk.push([d,D.has(d)])}return{cur:run,best,today:true,from,wk,total:L.length}})}
const W52=1378;
function chInfo(c){const td=today();
  if(c.type==='nospend'){const kw=(c.keyword||'').toLowerCase(),hit=S.transactions.filter(t=>t.type==='expense'&&t.date>=c.start&&t.date<=td&&(c.catId?t.categoryId===c.catId:!kw||(t.note||'').toLowerCase().includes(kw))).sort((a,b)=>a.date<b.date?-1:1)[0];
    const end=addDays(c.start,c.days-1);if(hit&&hit.date<=end)return{st:'failed',done:Math.max(0,daysBetween(c.start,hit.date)),total:c.days,fail:hit};
    const elapsed=Math.min(c.days,daysBetween(c.start,td)+1);return{st:td>end?'done':'active',done:td>end?c.days:Math.max(0,elapsed-1),total:c.days,todayOk:true}}
  if(c.type==='w52'){const g=S.goals.find(x=>x.id===c.goalId),sv=g?savedOf(g):0,wk=Math.min(52,Math.floor(daysBetween(c.start,td)/7)+1),need=c.unit*wk*(wk+1)/2;
    return{st:sv>=c.unit*W52?'done':'active',week:wk,saved:sv,need,thisWeek:c.unit*wk,total:c.unit*W52,behind:Math.max(0,need-sv),goal:g}}
  return{st:'active'}}
const BADGES=[['first','🌱','Khởi đầu','Ghi giao dịch đầu tiên',()=>S.transactions.length>0],['s3','🔥','3 ngày đầu tiên','Chuỗi 3 ngày vào app',()=>streakInfo().best>=3],['s7','🔥','Tuần chăm chỉ','Chuỗi 7 ngày vào app',()=>streakInfo().best>=7],
  ['s30','🏅','Một tháng bên nhau','Chuỗi 30 ngày vào app',()=>streakInfo().best>=30],['s100','💯','100 ngày','Chuỗi 100 ngày vào app',()=>streakInfo().best>=100],['tx100','📒','Sổ dày','Ghi đủ 100 giao dịch',()=>S.transactions.length>=100],
  ['ns1','🧋','Cai được rồi','Hoàn thành 1 thử thách nhịn',()=>S.challenges.some(c=>c.type==='nospend'&&chInfo(c).st==='done')],['ns3','💪','Ý chí thép','Hoàn thành 3 thử thách nhịn',()=>S.challenges.filter(c=>c.type==='nospend'&&chInfo(c).st==='done').length>=3],
  ['w10','📅','10 tuần bền bỉ','Đi được 10 tuần thử thách 52 tuần',()=>S.challenges.some(c=>c.type==='w52'&&chInfo(c).saved>=c.unit*55)],['w52','🏆','52 tuần','Hoàn thành thử thách 52 tuần',()=>S.challenges.some(c=>c.type==='w52'&&chInfo(c).st==='done')],
  ['jar1','🫙','Hũ đầu tiên','Làm đầy một hũ tiết kiệm',()=>S.goals.some(g=>goalInfo(g).done)],['zero5','🌿','Tháng thanh đạm','5 ngày không tiêu đồng nào trong 1 tháng',()=>zeroDaysBest()>=5],
  ['budget','👑','Tháng chuẩn chỉnh','Một tháng chi dưới ngân sách tổng',()=>{const tb=budget('');if(!tb)return false;for(let k=1;k<=6;k++){const m=addMonth(ymOf(today()),-k),s=spent(m);if(s>0&&s<=tb)return true}return false}],
  ['debt0','🤝','Sòng phẳng','Có nợ và đã trả/đòi xong hết',()=>S.debts.length>0&&S.debts.every(d=>d.closed)]];
function zeroDaysBest(){return memo('zero5',zeroDaysCalc)}
function zeroDaysCalc(){const exD=new Set(S.transactions.filter(t=>t.type==='expense').map(t=>t.date));let best=0;const first=S.transactions.reduce((m,t)=>t.date<m?t.date:m,today());
  for(let k=0;k<12;k++){const m=addMonth(ymOf(today()),-k);if(m<ymOf(first))break;const last=m===ymOf(today())?new Date().getDate():dim(m);let z=0;for(let d=1;d<=last;d++){const ds=m+'-'+pad(d);if(ds>=first&&!exD.has(ds))z++}best=Math.max(best,z)}return best}
const earned=()=>memo('earned',()=>BADGES.filter(b=>{try{return b[4]()}catch(e){return false}}).map(b=>b[0]));
function checkBadges(){if(!cfg||cfg.mode==='demo')return;const got=earned(),seen=LS.get('ct_badges_seen',null);if(seen===null){LS.set('ct_badges_seen',got);return}
  const nw=got.filter(k=>!seen.includes(k));if(nw.length){LS.set('ct_badges_seen',got);const b=BADGES.find(x=>x[0]===nw[0]);setTimeout(()=>{confetti();toast(`🎖️ Huy hiệu mới: ${b[1]} ${b[2]}`+(OUTFITS.find(o=>o[3]===b[0])?' · mở khoá đồ mới cho Bông!':''))},1200)}}

/* ===== Tủ đồ của Bông ===== */
const OUTFITS=[['bow','🎀','Nơ xanh','',{front:''}],['beanie','🧶','Mũ len','s7',{head:1,front:'<path d="M30 46Q30 14 60 12Q90 14 90 46Z" fill="#ff8fb6"/><path d="M38 30Q60 22 82 30M34 38Q60 30 86 38" stroke="#ffc4d8" stroke-width="2.5" fill="none"/><rect x="27" y="40" width="66" height="11" rx="5.5" fill="#ffd4e1"/><circle cx="60" cy="11" r="7" fill="#fff" stroke="#ffd4e1" stroke-width="2"/>'}],
  ['glasses','👓','Kính tròn','ns1',{front:'<circle cx="44" cy="64" r="9.5" fill="rgba(255,255,255,.25)" stroke="#2b2f57" stroke-width="2.6"/><circle cx="76" cy="64" r="9.5" fill="rgba(255,255,255,.25)" stroke="#2b2f57" stroke-width="2.6"/><path d="M53.5 63h13M34.5 62l-6-3M85.5 62l6-3" stroke="#2b2f57" stroke-width="2.6" stroke-linecap="round"/>'}],
  ['hoodie','🧥','Áo hoodie','jar1',{front:'<path d="M31 94Q33 80 60 78Q87 80 89 94Q89 114 60 115Q31 114 31 94Z" fill="#8fb0ff"/><path d="M42 82Q60 92 78 82" stroke="#6f93ef" stroke-width="3" fill="none"/><path d="M53 88v12M67 88v12" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><rect x="47" y="102" width="26" height="8" rx="4" fill="#6f93ef"/>'}],
  ['crown','👑','Vương miện','budget',{head:1,front:'<path d="M41 42L45 20L54 31L60 15L66 31L75 20L79 42Z" fill="#ffd24a" stroke="#e8a500" stroke-width="1.6" stroke-linejoin="round"/><circle cx="60" cy="29" r="3" fill="#ff5d8f"/><circle cx="48" cy="34" r="2" fill="#7fa4ff"/><circle cx="72" cy="34" r="2" fill="#7fa4ff"/>'}],
  ['headphones','🎧','Tai nghe','s30',{front:'<path d="M27 68Q27 24 60 24Q93 24 93 68" stroke="#2b2f57" stroke-width="5" fill="none"/><rect x="19" y="58" width="14" height="22" rx="7" fill="#ff8fb6" stroke="#2b2f57" stroke-width="2"/><rect x="87" y="58" width="14" height="22" rx="7" fill="#ff8fb6" stroke="#2b2f57" stroke-width="2"/>'}],
  ['scarf','🧣','Khăn quàng','zero5',{front:'<path d="M34 86Q60 98 86 86L86 94Q60 106 34 94Z" fill="#7fd3a8"/><rect x="70" y="92" width="9" height="17" rx="3" fill="#7fd3a8"/><path d="M40 89l4 6M50 92l3 6M60 93v6M70 92l-3 6" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>'}],
  ['chef','👨‍🍳','Mũ đầu bếp','tx100',{head:1,front:'<path d="M40 44h40v-9a10 10 0 0 0-5-19a12 12 0 0 0-22-2a11 11 0 0 0-13 21z" fill="#fff" stroke="#e1e6ff" stroke-width="2"/><rect x="40" y="38" width="40" height="8" rx="2" fill="#f3f5ff" stroke="#e1e6ff" stroke-width="1.5"/>'}],
  ['medal','🥇','Huy chương','w10',{front:'<path d="M53 82l7 13 7-13" fill="#7fa4ff"/><circle cx="60" cy="100" r="8" fill="#ffd24a" stroke="#e8a500" stroke-width="2"/><path d="M60 95l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fff"/>'}],
  ['wings','🪽','Cánh thiên thần','debt0',{back:'<path d="M34 86Q6 82 4 58Q18 64 26 60Q22 72 36 78Z" fill="#fff" stroke="#dfe5ff" stroke-width="2"/><path d="M86 86Q114 82 116 58Q102 64 94 60Q98 72 84 78Z" fill="#fff" stroke="#dfe5ff" stroke-width="2"/>',front:''}],
  ['cape','🦸','Áo choàng','w52',{back:'<path d="M38 84Q30 112 20 116L100 116Q90 112 82 84Z" fill="#ff6b8a"/>',front:'<circle cx="60" cy="86" r="4" fill="#ffd24a"/>'}]];
let WEAR=LS.get('ct_wear','');
const wearOf=()=>{const o=OUTFITS.find(x=>x[0]===WEAR);return o&&(!o[3]||earned().includes(o[3]))?o:null};
function wardrobeSheet(){openSheet({title:'Tủ đồ của Bông',html:()=>{const got=earned();
  return `<div class="dhead"><div style="width:120px;height:120px;margin:0 auto">${bunnySVG('happy',season())}</div><p>Đạt huy hiệu để mở khoá đồ mới cho Bông</p></div>
  <div class="wardrobe"><button class="wi ${!WEAR?'on':''}" data-act="wear" data-k=""><i>🌸</i><b>Theo mùa</b><small>Mặc định</small></button>${OUTFITS.map(o=>{const ok=!o[3]||got.includes(o[3]),bd=BADGES.find(b=>b[0]===o[3]);
    return `<button class="wi ${WEAR===o[0]?'on':''} ${ok?'':'lock'}" data-act="${ok?'wear':'wearLock'}" data-k="${o[0]}" aria-label="${o[2]}${ok?'':' (chưa mở khoá)'}"><i>${ok?o[1]:'🔒'}</i><b>${o[2]}</b><small>${ok?'Đã mở':esc(bd?bd[3]:'')}</small></button>`}).join('')}</div>`}})}

/* ===== 17-challenges-charts.js ===== */
/* ===== Thử thách UI ===== */
function vChallenges(){const st=streakInfo(),got=earned(),act=S.challenges.filter(c=>chInfo(c).st==='active'),fin=S.challenges.filter(c=>chInfo(c).st!=='active');
  const ring=(p,c,label)=>`<svg viewBox="0 0 44 44" width="52" height="52" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--field)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(113*Math.min(1,p)).toFixed(1)} 113" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="var(--ink)">${label}</text></svg>`;
  const card=c=>{const f=chInfo(c);
    if(c.type==='nospend')return `<div class="chc ${f.st}"><div class="chh">${ring(f.done/f.total,f.st==='failed'?'var(--danger)':'var(--g1)',f.done+'/'+f.total)}<div class="tm"><b>${esc(c.emoji+' '+c.title)}</b><span>${f.st==='failed'?`Thua ở ngày ${f.done+1} · ${esc(f.fail.note||cat(f.fail.categoryId).name)} ${fmtS(f.fail.amount)}`:f.st==='done'?'Hoàn thành rồi! 🎉':`Còn ${f.total-f.done} ngày · bắt đầu ${fmtD(c.start)}`}</span></div></div>
      <div class="chd">${Array.from({length:Math.min(f.total,31)},(_,i)=>`<i class="${i<f.done?'ok':f.st==='failed'&&i===f.done?'no':''}"></i>`).join('')}</div>
      <div class="soia">${f.st!=='active'?`<button data-act="chRestart" data-id="${esc(c.id)}">Làm lại</button>`:''}<button data-act="chDel" data-id="${esc(c.id)}">Bỏ</button></div></div>`;
    if(c.type==='w52')return `<div class="chc ${f.st}"><div class="chh">${ring(f.saved/f.total,'var(--g2)','T'+f.week)}<div class="tm"><b>📅 ${esc(c.title)}</b><span>${f.st==='done'?'Hoàn thành 52 tuần! 🏆':`Tuần ${f.week}/52 · đã để dành ${fmtS(f.saved)} / ${fmtS(f.total)}`}</span></div></div>
      ${f.st==='active'?`<p class="note" style="margin:6px 0">${f.behind>0?`Tuần này bỏ <b class="num">${fmt(f.thisWeek)}</b>. Cậu đang chậm ${fmtS(f.behind)} so với lịch.`:'Đang đúng tiến độ.'}</p>`:''}
      <div class="soia">${f.st==='active'&&f.goal?`<button data-act="chPay" data-id="${esc(c.id)}">+ Bỏ ${fmtS(f.behind>0?Math.min(f.behind,f.thisWeek):f.thisWeek)} vào hũ</button>`:''}${f.goal?`<button data-act="goalView" data-id="${esc(f.goal.id)}">Xem hũ</button>`:''}<button data-act="chDel" data-id="${esc(c.id)}">Bỏ</button></div></div>`;return ''};
  return `<div class="card streak"><div class="sk"><span class="sk1">${flameSVG(st.cur,52)}</span><div><b class="num">Chuỗi ${st.cur} ngày <em class="ftag t${ftier(st.cur)}">${FTIER[ftier(st.cur)][1]}</em></b>${flameWeek(st)}<span>Vào app là lửa tự cháy, không cần ghi gì. Vắng vài hôm cũng không mất.</span></div><small>Kỷ lục<br><b class="num">${st.best}</b></small></div>${flameRow(st.cur)}</div>
  <div class="ct">Đang thử thách</div>${act.length?act.map(card).join(''):'<p class="note">Chưa có thử thách nào. Chọn một thử thách bên dưới.</p>'}
  <div class="ct" style="margin-top:14px">Bắt đầu thử thách mới</div><div class="chtpl">${CHTPL.map((t,i)=>`<button data-act="chNew" data-i="${i}"><i>${t[1]}</i><b>${t[2]}</b><small>${t[3]}</small></button>`).join('')}</div>
  <div class="ct" style="margin-top:14px">Huy hiệu <span class="pill">${got.length}/${BADGES.length}</span></div><div class="badges">${BADGES.map(b=>`<div class="bd ${got.includes(b[0])?'on':''}" title="${esc(b[3])}"><i>${got.includes(b[0])?b[1]:'🔒'}</i><b>${b[2]}</b><small>${esc(b[3])}</small></div>`).join('')}</div>
  <button class="btn ghost" data-act="wardrobe">👗 Tủ đồ của Bông</button>
  ${fin.length?`<div class="ct" style="margin-top:14px">Đã kết thúc</div>${fin.map(card).join('')}`:''}`}
const CHTPL=[['nospend','🧋','7 ngày không trà sữa','Không chi danh mục Cafe/trà sữa',{days:7,catId:'c1',title:'7 ngày không trà sữa',emoji:'🧋'}],['nospend','🛍️','7 ngày không mua sắm','Không chi danh mục Mua sắm',{days:7,catId:'c3',title:'7 ngày không mua sắm',emoji:'🛍️'}],
  ['nospend','🌿','3 ngày không tiêu gì','Không có khoản chi nào',{days:3,catId:'',keyword:'',title:'3 ngày không tiêu gì',emoji:'🌿'}],['nospend','🎮','14 ngày không giải trí','Không chi danh mục Giải trí',{days:14,catId:'c5',title:'14 ngày không giải trí',emoji:'🎮'}],
  ['w52','📅','52 tuần tiết kiệm','Tuần 1 bỏ 10k, tuần 2 bỏ 20k… cuối năm có 13,78tr',{unit:10000}],['custom','✏️','Tự đặt thử thách','Chọn danh mục và số ngày',{}]];
function chNewSheet(i){const t=CHTPL[i];if(t[0]==='w52'){openSheet({title:'52 tuần tiết kiệm',html:()=>`<p class="note">Tuần thứ N bỏ vào hũ N × mức cơ bản. Hết 52 tuần cậu có 1378 × mức cơ bản.</p><label class="f">Mức cơ bản mỗi tuần</label>
    <div class="chips">${[5000,10000,20000,50000].map(v=>`<button data-act="w52Go" data-v="${v}">${fmtS(v)} → ${fmtS(v*W52)}</button>`).join('')}</div>`});return}
  if(t[0]==='custom'){openSheet({title:'Tự đặt thử thách',html:()=>`<label class="f">Không chi cho</label><select class="inp" id="chC"><option value="">Mọi khoản chi</option>${cats('expense').map(c=>`<option value="${esc(c.id)}">${esc(catEmo(c)+' '+c.name)}</option>`).join('')}</select>
    <label class="f">Hoặc chứa từ khoá trong ghi chú (tuỳ chọn)</label><input class="inp" id="chK" placeholder="VD: highlands, shopee" maxlength="30"><label class="f">Số ngày</label><select class="inp" id="chD">${[3,5,7,10,14,21,30].map(d=>`<option ${d===7?'selected':''}>${d}</option>`).join('')}</select>
    <button class="btn" data-act="chCustom">Bắt đầu từ hôm nay</button>`});return}
  const c={id:uid(),type:'nospend',start:today(),status:'active',createdAt:Date.now(),...t[4]};if(c.catId&&!S.categories.some(x=>x.id===c.catId))c.catId='';put('challenges',c);toast('Bắt đầu: '+c.title+' 💪');render()}

/* ===== Biểu đồ: giờ hay tiêu tiền ===== */
const HB=[[0,6,'0–6h'],[6,9,'6–9h'],[9,12,'9–12h'],[12,14,'12–14h'],[14,17,'14–17h'],[17,19,'17–19h'],[19,21,'19–21h'],[21,24,'21–24h']];
function hoursCard(){return memo('hours'+lang,hoursCard0)}
function hoursCard0(){const from=addDays(today(),-89),ex=S.transactions.filter(t=>t.type==='expense'&&!t.recurringId&&t.createdAt&&t.date>=from&&!String(t.id).startsWith('bill_'));
  if(ex.length<5)return `<div class="card"><div class="ct"><span>${ico('⏰')}Giờ hay tiêu tiền</span></div>${empty('Cần thêm vài giao dịch để vẽ biểu đồ này.')}</div>`;
  const g=Array.from({length:7},()=>HB.map(()=>({s:0,n:0})));ex.forEach(t=>{const d=new Date(t.createdAt),wd=(d.getDay()+6)%7,h=d.getHours(),bi=HB.findIndex(b=>h>=b[0]&&h<b[1]);g[wd][bi].s+=t.amount;g[wd][bi].n++});
  const all=g.flat().map(c=>c.s).filter(v=>v>0).sort((a,b)=>a-b),lv=v=>{if(!v)return 0;const r=all.filter(x=>x<=v).length/all.length;return r<=.25?1:r<=.5?2:r<=.8?3:4};
  let mx={s:0},mi=0,mj=0;g.forEach((r,i)=>r.forEach((c,j)=>{if(c.s>mx.s){mx=c;mi=i;mj=j}}));const WDN=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'],part=j=>j<=1?'sáng sớm':j===2?'buổi sáng':j<=4?'buổi chiều':j===5?'chiều tối':'buổi tối';
  return `<div class="card"><div class="ct"><span>${ico('⏰')}Giờ hay tiêu tiền</span></div><p class="note" style="margin-top:-4px"><b>${WDN[mi]} ${part(mj)} ${HB[mj][2]}</b> là lúc cậu chi nhiều nhất (${fmtS(mx.s)} trong 90 ngày, ${mx.n} khoản).</p>
  <div class="hgrid"><span></span>${HB.map(b=>`<span class="hh">${b[2].replace('h','')}</span>`).join('')}${g.map((r,i)=>`<span class="hd">${WD[(i+1)%7]}</span>${r.map((c,j)=>`<button class="hc l${lv(c.s)} ${i===mi&&j===mj?'top':''}" data-act="hcell" data-v="${WDN[i]} ${HB[j][2]}: ${c.s?fmt(c.s)+' · '+c.n+' khoản':'chưa chi'}" aria-label="${WDN[i]} ${HB[j][2]}: ${fmt(c.s)}"></button>`).join('')}`).join('')}</div>
  <p class="note" id="hinfo" style="margin-bottom:0">Chạm vào ô để xem chi tiết · tính theo giờ cậu ghi giao dịch</p></div>`}

/* ===== Biểu đồ: tổng tài sản ===== */
function worthAt(E){let w=S.wallets.reduce((s,x)=>s+(x.initial||0),0);const ix=txIdx(),em=E.slice(0,7);for(const[m,n]of ix.N)if(m<em)w+=n;for(const t of ix.M.get(em)||[])if(t.date<=E&&ix.wid.has(t.walletId))w+=t.type==='income'?t.amount:-t.amount;
  let rec=0,payb=0;S.debts.forEach(d=>{if(d.date>E)return;const pd=S.pays.filter(p=>p.debtId===d.id&&p.date<=E).reduce((s,p)=>s+p.amount,0),left=d.closed?0:Math.max(0,d.amount+interestOf(d)-pd);
    if(d.walletId){w+=d.dir==='in'?-d.amount+pd:d.amount-pd}if(!d.closed||d.date<=E){if(d.dir==='in')rec+=left;else payb+=left}});
  let jar=0;S.saves.forEach(x=>{if(x.date<=E){jar+=x.amount;if(x.walletId)w-=x.amount}});
  const wid=new Set(S.wallets.map(x=>x.id));S.moves.forEach(m=>{if(m.date<=E){if(wid.has(m.toId))w+=m.amount;if(wid.has(m.fromId))w-=m.amount}});return{w,jar,rec,payb,tot:w+jar+rec-payb}}
function worthCard(){const m0=ymOf(today()),pts=[];for(let k=11;k>=0;k--){const m=addMonth(m0,-k),E=k?m+'-'+pad(dim(m)):today();pts.push({m,...worthAt(E)})}
  const first=S.transactions.reduce((m,t)=>t.date<m?t.date:m,today()).slice(0,7),P=pts.filter(p=>p.m>=first);if(P.length<2)return `<div class="card"><div class="ct"><span>${ico('💎')}Tổng tài sản</span></div>${empty('Cần dữ liệu ít nhất 2 tháng để vẽ biểu đồ.')}</div>`;
  const cur=P[P.length-1],prev=P[P.length-2],ch=cur.tot-prev.tot;
  return `<div class="card" id="worth"><div class="ct"><span>${ico('💎')}Tổng tài sản</span></div><div class="fct num">${fmt(cur.tot)} <span class="pill ${ch>=0?'good':'bad'}">${ch>=0?'▲':'▼'} ${fmtS(Math.abs(ch))} so với tháng trước</span></div>
  <div class="fig" id="worthFig" style="height:170px;margin-top:8px" data-p='${JSON.stringify(P.map(p=>[p.m,Math.round(p.tot)]))}'></div><p class="note" id="worthInfo"></p>
  <div class="kpis"><div class="kpi"><span>Tiền trong ví</span><b class="num">${fmtS(cur.w)}</b></div><div class="kpi"><span>Trong các hũ</span><b class="num">${fmtS(cur.jar)}</b></div><div class="kpi"><span>Người ta nợ cậu</span><b class="num">${fmtS(cur.rec)}</b></div><div class="kpi"><span>Cậu đang nợ</span><b class="num">−${fmtS(cur.payb)}</b></div></div></div>`}
function drawWorth(sel){const el=$('#worthFig');if(!el)return;const P=JSON.parse(el.dataset.p),W=el.clientWidth,H=el.clientHeight,pd=20,vals=P.map(p=>p[1]),mn=Math.min(...vals,0),mx=Math.max(...vals,1),y=v=>pd+(H-pd*2-14)*(1-(v-mn)/((mx-mn)||1)),x=i=>8+i*(W-16)/(P.length-1);
  const line=P.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(p[1]).toFixed(1)}`).join(' '),si=sel==null?P.length-1:sel;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--g1)" stop-opacity=".45"/><stop offset="1" stop-color="var(--g1)" stop-opacity="0"/></linearGradient></defs>
  ${mn<0?`<line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line)" stroke-dasharray="4 4"/>`:''}<path d="${line} L${x(P.length-1)} ${H-14} L${x(0)} ${H-14}Z" fill="url(#wg)"/><path d="${line}" fill="none" stroke="var(--blueInk)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${P.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p[1])}" r="${i===si?6:3.5}" fill="${i===si?'var(--g2)':'var(--solid)'}" stroke="var(--blueInk)" stroke-width="2"/><rect x="${x(i)-W/P.length/2}" y="0" width="${W/P.length}" height="${H}" fill="transparent" data-act="worthSel" data-i="${i}"/>${P.length<=8||i%2===(P.length-1)%2?`<text x="${x(i)}" y="${H-2}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--mute)">T${Number(p[0].slice(5))}</text>`:''}`).join('')}</svg>`;
  const p=P[si],pv=P[si-1];$('#worthInfo').innerHTML=`${monLabel(p[0])}: <b class="num">${fmt(p[1])}</b>${pv?` · ${p[1]>=pv[1]?'tăng':'giảm'} ${fmtS(Math.abs(p[1]-pv[1]))}`:''}`}

/* ===== Biểu đồ: so với tháng trước ===== */
function cmpCard(){const m=ui.month,pm=addMonth(m,-1),cur=m===ymOf(today()),dd=cur?new Date().getDate():31,a={},b={};
  S.transactions.forEach(t=>{if(t.type!=='expense')return;if(t.date.startsWith(m))a[t.categoryId]=(a[t.categoryId]||0)+t.amount;else if(t.date.startsWith(pm)&&+t.date.slice(8)<=dd)b[t.categoryId]=(b[t.categoryId]||0)+t.amount});
  const ids=[...new Set([...Object.keys(a),...Object.keys(b)])].map(id=>({id,a:a[id]||0,b:b[id]||0,d:(a[id]||0)-(b[id]||0)})).sort((x,y)=>Math.abs(y.d)-Math.abs(x.d));
  if(!ids.length)return `<div class="card"><div class="ct"><span>${ico('⚖️')}So với tháng trước</span></div>${empty('Chưa có dữ liệu để so sánh.')}</div>`;
  const mx=Math.max(...ids.map(r=>Math.abs(r.d)),1),ta=ids.reduce((s,r)=>s+r.a,0),tb=ids.reduce((s,r)=>s+r.b,0);
  return `<div class="card"><div class="ct"><span>${ico('⚖️')}So với tháng trước</span></div><p class="note" style="margin-top:-4px">${cur?`So cùng kỳ (1–${dd}) `:''}${monLabel(pm)}: tổng ${fmtS(tb)} → ${fmtS(ta)} <b style="color:${ta>tb?'var(--danger)':'var(--mint)'}">${ta>tb?'▲':'▼'} ${fmtS(Math.abs(ta-tb))}</b></p>
  <div class="cmp">${ids.slice(0,8).map(r=>{const c=cat(r.id),w=Math.abs(r.d)/mx*50;return `<button class="cr" data-act="catTx" data-id="${esc(r.id)}"><span class="cn">${catIco(c,1)}${esc(c.name)}</span><span class="cb"><i class="${r.d>0?'up':'dn'}" style="width:${w.toFixed(1)}%"></i></span><span class="cv num ${r.d>0?'up':'dn'}">${r.d>0?'+':'−'}${fmtS(Math.abs(r.d))}${r.b?`<small>${r.d>0?'▲':'▼'}${Math.abs(Math.round(r.d/r.b*100))}%</small>`:'<small>mới</small>'}</span></button>`}).join('')}</div>
  <p class="note" style="margin-bottom:0">Thanh đỏ sang phải là tiêu nhiều hơn, xanh sang trái là tiêu ít hơn.</p></div>`}

/* ===== Nhắc ghi chép qua email ===== */
function remindSheet(){if(cfg.mode!=='sheet'){openSheet({title:'Nhắc ghi chép',html:()=>`<p class="note">Tính năng gửi email cần kết nối Google Sheets (Apps Script sẽ gửi email từ chính tài khoản Google của cậu).</p><button class="btn" data-act="setConn">Kết nối Google Sheets</button>`});return}
  const R={on:false,hour:21,email:'',loading:true,err:''};
  openSheet({title:'Nhắc ghi chép qua email',R,html:()=>R.loading?'<p class="note" style="text-align:center">⏳ Đang hỏi Apps Script…</p>':R.err?`<p class="err">${esc(R.err)}</p><p class="note">${esc(FIXAUTH)}</p>`:
    `<p class="note">Nếu tới giờ này mà hôm đó cậu chưa ghi khoản nào, Bông sẽ gửi email nhắc tới <b>${esc(R.email||'email Google của cậu')}</b>.</p>
    <div class="tog">Bật nhắc mỗi tối<button class="${R.on?'on':''}" data-act="rmTg" aria-label="Bật/tắt"></button></div>
    <label class="f">Giờ nhắc</label><select class="inp" id="rmH">${[18,19,20,21,22,23].map(h=>`<option value="${h}" ${R.hour===h?'selected':''}>${h}:00</option>`).join('')}</select>
    <button class="btn" data-act="rmSave">Lưu</button><button class="btn ghost" data-act="rmTest">Gửi thử email ngay</button>`});
  api({action:'remind',op:'get'}).then(r=>{if(!r.ok)throw new Error(r.error);Object.assign(R,{on:!!r.on,hour:+r.hour||21,email:r.email||'',loading:false});refreshSheet()}).catch(e=>{R.loading=false;R.err=String(e.message||e)==='unknown action'?'Code.gs trên Apps Script chưa có tính năng nhắc nhở. Cậu thay Code.gs bản mới rồi triển khai phiên bản mới.':errText(e.message);refreshSheet()})}

/* ===== 18-actions.js ===== */
/* ---------- toast ---------- */
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('show'),2400)}

/* ---------- hành động ---------- */
const A={
  noop(){},
  tab(el,e){e.preventDefault();closeSheet();EDIT=null;const mv=ui.tab!==el.dataset.tab;ui.tab=el.dataset.tab;ui.bsel=null;LAZY=mv;try{render()}finally{LAZY=false}if(mv)scrollTo({top:0});else scrollTo({top:0,behavior:'smooth'})},
  add(){closeRow();txSheet()},
  mon(el){ui.month=addMonth(ui.month,+el.dataset.d);ui.bsel=null;render()},
  stat(){syncSheet()},
  cfClear(){LS.del('ct_conflicts');refreshSheet()},
  gSync(){gSyncTap()},
  syncNow(){if(cfg&&cfg.mode==='google'&&!gTok())return gSyncTap();const inSheet=!!$('#sheet #sysc');sync().then(()=>{snd(status==='ok'?'sync':'err');if(!inSheet)toast(status==='ok'?'Đồng bộ xong ✓':statusMsg==='glogin'?errText('glogin'):statusMsg);render()})},
  close:closeSheet,back:popSheet,
  period(el){ui.period=el.dataset.p;ui.bsel=null;render()},
  catTx(el){const id=el.dataset.id,m=ui.month;listSheet(catEmo(cat(id))+' '+cat(id).name+' · '+monLabel(m),()=>S.transactions.filter(t=>t.categoryId===id&&t.date.startsWith(m)))},
  day(el){const d=el.dataset.d;listSheet(dlabel(d),()=>S.transactions.filter(t=>t.date===d))},
  ftype(el){ui.f.type=el.dataset.t;render()},
  hRange(el){ui.f.range=el.dataset.r;ui.f.lim=200;if(ui.tab!=='hist')ui.tab='hist';render()},
  hMore(){ui.f.lim=(ui.f.lim||200)+300;const h=$('#hlist');if(h){h.innerHTML=histList();secsReady()}},
  editTx(el){const r=el.closest('.tx');if(r&&r.dataset.swiped&&Date.now()-r.dataset.swiped<350)return;if(openRow&&el.classList.contains('txi')){closeRow();return}closeRow();const t=S.transactions.find(x=>x.id===el.dataset.id);if(!t)return;closeSheet();txSheet(t)},
  delTx(el){const id=el.dataset.id,t=S.transactions.find(x=>x.id===id);if(!t)return;closeRow();ask(`Xoá khoản <b>${esc(t.note||cat(t.categoryId).name)}</b> (${fmt(t.amount)})?`,'Xoá',()=>{drop('transactions',id);closeSheet();toast('Đã xoá');render()})},
  yes(){const f=confirmFn;confirmFn=null;f&&f()},
  fType(el){F.type=el.dataset.t;setTimeout(tripDraw,0);qHand('type');if(cat(F.cat).type!==F.type)F.cat=F.q?brain(F.q.note,+F.amt||0,F.type).categoryId:'';if(F.q)qPaint();$$('[data-act=fType]').forEach(b=>b.classList.toggle('on',b===el));$('#fCats').innerHTML=catGrid();drawAmt()},
  fCat(el){F.cat=el.dataset.id;qHand('cat');if(F.q)qPaint();$$('#fCats .cat').forEach(b=>b.classList.toggle('on',b===el));kamtDraw()},
  kJump(el){const t=$('#'+el.dataset.to);if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')}},
  whatsNew,bankOpen:bankSheet,
  bkWal(el){LS.set('ct_bankwal',el.dataset.id);$$('.chips [data-act=bkWal]').forEach(b=>b.classList.toggle('on',b===el));toast('Đã chọn ví cho giao dịch ngân hàng')},
  bkCopy(el){const v=window.__bk&&window.__bk[el.dataset.k]();if(!v)return;const ok=()=>toast('Đã chép ✓');try{navigator.clipboard.writeText(v).then(ok,()=>{prompt('Chép thủ công:',v)})}catch(e){prompt('Chép thủ công:',v)}},
  bkTest(){const v=$('#bkT').value;$('#bkR').innerHTML=v.trim()?bkResult(parseBank(v)):'<p class="note">Dán nội dung thông báo vào ô trên trước.</p>'},
  async bkSend(){const v=$('#bkT').value.trim();if(!v)return toast('Dán nội dung thông báo trước');try{const r=await api({action:'bank',app:'Thử từ app',text:v});if(!r.ok)throw new Error(r.error);toast(r.saved?'Đã ghi vào sổ, đang đồng bộ…':(r.reason||'Bông bỏ qua thông báo này'));if(r.saved)sync()}catch(e){toast(errText(String(e.message||e)))}},
  fWal(el){F.wal=el.dataset.id;qHand('wal');$$('#fWals button').forEach(b=>b.classList.toggle('on',b===el));drawAmt();if(F.multi)F.multi.forEach(m=>{if(!m.g.hasWal)m.walletId=F.wal});if(F.q||F.multi)qPaint()},
  kp(el){const k=el.dataset.k;if(k==='⌫')F.amt=F.amt.slice(0,-1);else if(F.amt.length<12)F.amt=(F.amt+k).replace(/^0+/,'');qHand('amt');drawAmt();if(F.q)qPaint()},
  fAdd(el){F.amt=String(Math.min(999999999999,(+F.amt||0)+(+el.dataset.v)));qHand('amt');drawAmt();if(F.q)qPaint()},
  budget(el,e){e&&e.preventDefault();budgetSheet()},
  bSave(){const vals=$$('[data-b]').map(i=>({c:i.dataset.b,v:parseMoney(i.value)}));if(vals.some(x=>isNaN(x.v)))return toast('Có ô số tiền chưa đúng, thử dạng 5tr hoặc 800k');
    vals.forEach(({c,v})=>{const id='b_'+(c||'total'),ex=S.budgets.find(b=>b.categoryId===c);if(v>0)put('budgets',{id:ex?ex.id:id,categoryId:c,amount:v});else if(ex)drop('budgets',ex.id)});closeSheet();toast('Đã lưu ngân sách 🎯');render()},
  setCats:catsSheet,
  cTy(el){const s=stack[stack.length-1];s.setTy(el.dataset.t);showSheet()},
  catEdit(el){const c=el.dataset.id?S.categories.find(x=>x.id===el.dataset.id):null;catEdit(c,el.dataset.t)},
  ceC(el){const s=stack[stack.length-1];s.col(el.dataset.c);$$('.sw button').forEach(b=>b.classList.toggle('on',b===el))},
  ceSave(){const s=stack[stack.length-1],c=s.c,name=$('#ceN').value.trim();if(!name)return toast('Đặt tên cho danh mục');
    put('categories',{...c,id:c.id||uid(),name,emoji:(window.cePick?'kw:'+window.cePick:'')||$('#ceE').value.trim()||(String(c.emoji).startsWith('kw:')?catEmo(c):'')||'🌸',color:s.col(),order:c.id?c.order:S.categories.length});popSheet();render()},
  ceDel(){const c=stack[stack.length-1].c,n=S.transactions.filter(t=>t.categoryId===c.id).length;ask(`Xoá danh mục <b>${esc(c.name)}</b>?${n?`<br><small>${n} giao dịch sẽ thành "Chưa phân loại".</small>`:''}`,'Xoá',()=>{drop('categories',c.id);stack.splice(-2,2);showSheet();render()})},
  setWals:walsSheet,
  walEdit(el){walEdit(el.dataset.id?S.wallets.find(x=>x.id===el.dataset.id):null)},
  weSave(){const w=stack[stack.length-1].w,name=$('#weN').value.trim(),ini=parseMoney($('#weI').value);if(!name)return toast('Đặt tên cho ví');if(isNaN(ini))return toast('Số dư chưa đúng, thử dạng 2tr hoặc 500k');
    put('wallets',{...w,id:w.id||uid(),name,emoji:$('#weE').value.trim()||'👛',initial:ini});popSheet();render()},
  weDel(){const w=stack[stack.length-1].w,n=S.transactions.filter(t=>t.walletId===w.id).length;ask(`Xoá ví <b>${esc(w.name)}</b>?${n?`<br><small>${n} giao dịch vẫn giữ nhưng không thuộc ví nào.</small>`:''}`,'Xoá',()=>{drop('wallets',w.id);stack.splice(-2,2);showSheet();render()})},
  setRec:recSheet,
  recEdit(el){recEdit(el.dataset.id?S.recurring.find(x=>x.id===el.dataset.id):null)},
  reTy(el){const s=stack[stack.length-1];s.sync();s.r.type=el.dataset.t;s.r.categoryId='';showSheet()},
  reOn(el){const s=stack[stack.length-1];s.r.active=!s.r.active;el.classList.toggle('on',s.r.active)},
  reSave(){const s=stack[stack.length-1];s.sync();const r=s.r;if(!r.name.trim())return toast('Đặt tên cho khoản này');if(!(r.amount>0))return toast('Số tiền chưa đúng');if(!r.categoryId)return toast('Chọn danh mục');
    const was=S.recurring.find(x=>x.id===r.id);put('recurring',{...r,id:r.id||uid(),name:r.name.trim(),last:was?was.last:r.last});ensureRecurring();popSheet();toast('Đã lưu khoản định kỳ 🔁');render()},
  reDel(){const r=stack[stack.length-1].r;ask(`Xoá khoản định kỳ <b>${esc(r.name)}</b>?<br><small>Các giao dịch đã ghi trước đó vẫn giữ nguyên.</small>`,'Xoá',()=>{drop('recurring',r.id);stack.splice(-2,2);showSheet();render()})},
  csv:csvSheet,
  csvDl(){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csvText()],{type:'text/csv'}));a.download='chi-tieu-'+today()+'.csv';document.body.appendChild(a);a.click();a.remove();toast('Đang tải file…')}catch(e){toast('Không tải được, thử Sao chép nhé')}},
  csvCp(){navigator.clipboard.writeText(csvText()).then(()=>toast('Đã sao chép ✓'),()=>toast('Không sao chép được'))},
  setConn:connSheet,
  async cSave(){const u=GAS?'':$('#cUrl').value.trim(),k=$('#cKey').value.trim();if(!k)return $('#cErr').textContent='Nhập mã bí mật';if(await connectWith(u,k,$('#cErr'))){closeSheet();toast('Đã kết nối Google Sheets ☁️');setStatus('pending');render();sync()}},
  cOff(){ask('Ngắt kết nối Google Sheets? Dữ liệu vẫn ở trên máy và trên Sheets.','Ngắt',()=>{cfg={mode:'local'};Q=[];LS.set('ct_cfg',cfg);save();setStatus('local');closeSheet();render()})},
  setPin(){closeSheet();G={step:pin?'old':'new',buf:'',first:'',err:''};gate()},
  gCancel(){G={step:'',buf:'',first:'',err:''};document.body.classList.remove('gated')},
  lockNow:lock,
  exitDemo(){ask('Thoát chế độ xem thử? Dữ liệu mẫu sẽ bị xoá.','Thoát',()=>{S=blank();Q=[];cfg=null;LS.del('ct_cfg');save();closeSheet();start()})},
  reset(){ask('Xoá toàn bộ dữ liệu và cài đặt <b>trên máy này</b>?<br><small>Dữ liệu trên Google Sheets không bị ảnh hưởng.</small>','Đặt lại',()=>{wipeLocal();S=blank();Q=[];cfg=null;pin=null;closeSheet();start()})},
  gSheet(){G.step='connect';G.err='';gate()},
  gGoogle(){if(!navigator.onLine)return toast('Cần có mạng để đăng nhập Google');gAuth(false)},
  gRelogin(){gAuth(false)},
  gOpen(){window.open('https://docs.google.com/spreadsheets/d/'+cfg.sheetId,'_blank')},
  gOut(){ask('Đăng xuất Google trên máy này?<br><small>App sẽ gỡ quyền truy cập Google. Bảng tính vẫn nằm trong Drive, dữ liệu trên máy vẫn giữ. Máy khác đang dùng chung tài khoản có thể phải đăng nhập lại.</small>','Đăng xuất',async()=>{await gRevoke();cfg={mode:'local'};Q=[];LS.set('ct_cfg',cfg);LS.del('ct_snap');save();setStatus('local');closeSheet();render()})},
  gWipeAsk(){if(!gTok()){LS.set('ct_gafter','wipe');return ask('Cần đăng nhập Google lại một lần để xác nhận đúng tài khoản trước khi xoá.','Đăng nhập',()=>gAuth(false))}gWipeSheet()},
  async gWipeGo(){const b=$('#wGo'),er=$('#wErr'),all=$('#wLocal')&&$('#wLocal').checked;if(!b||b.disabled)return;b.disabled=true;b.textContent='Đang xoá…';er.textContent='';
    try{const n=await gWipe();await gRevoke();snd('del');
      if(all){wipeLocal();S=blank();Q=[];cfg=null;pin=null;closeSheet();toast('Đã xoá dữ liệu trên Google và trên máy này');start();return}
      cfg={mode:'local'};Q=[];LS.set('ct_cfg',cfg);['ct_snap','ct_conflicts','ct_lastsync'].forEach(k=>LS.del(k));save();setStatus('local');closeSheet();render();
      toast(n?'Đã xoá bảng tính trên Google và gỡ quyền. Dữ liệu trên máy vẫn còn.':'Không còn bảng tính nào trên Google. Đã gỡ quyền.')}
    catch(e){b.disabled=false;b.textContent='Xoá vĩnh viễn';if(e.message==='glogin'){LS.set('ct_gafter','wipe');er.textContent='Phiên đăng nhập đã hết.';return ask('Phiên đăng nhập Google đã hết. Đăng nhập lại để xoá?','Đăng nhập',()=>gAuth(false))}er.textContent=errText(e.message)}},
  gBack(){G.step='welcome';gate()},
  gLocal(){cfg={mode:'local'};LS.set('ct_cfg',cfg);seed();save();status='local';G={step:pin?'':'new',buf:'',first:'',err:''};if(pin)unlockDone();else gate()},
  async gConnect(){const u=GAS?'':$('#gUrl').value.trim(),k=$('#gKey').value.trim();if(!k){G.err='Nhập mã bí mật';return gate()}
    const e=$('#gate .err');if(await connectWith(u,k,e)){status='pending';G={step:pin?'':'new',buf:'',first:'',err:''};if(pin)unlockDone();else gate()}else{G.err=e.textContent}},
  pin(el){pinKey(el.dataset.k)},
  pinok:pinOk,
};
function dueBanner(){const l=S.debts.filter(d=>!d.closed&&d.due&&daysTo(d.due)<=3).sort((a,b)=>a.due<b.due?-1:1);if(!l.length)return '';
  return `<div class="banner" data-act="tab" data-tab="debt" style="background:#fff0d6;color:#7a4b0a">${ico('⏰')}${l.slice(0,2).map(d=>`${esc(d.dir==='in'?d.person+' trả cậu':'Cậu trả '+d.person)} ${fmtS(remainOf(d))} (${daysTo(d.due)<0?'quá hạn':dShort(d.due)})`).join(' · ')}${l.length>2?` +${l.length-2}`:''}</div>`}

/* ===== 18a-quickbar.js ===== */
/* ===== v6: Ô nhập nhanh thông minh (giao diện) =====
   Gõ tới đâu hiện app hiểu tới đó. Gợi ý nằm ngay dưới thanh, sai thì khỏi chọn. Enter = lưu và nhập tiếp. */
const dayLabel=d=>d===today()?'Hôm nay':d===dayOff(1)?'Hôm qua':d===dayOff(2)?'Hôm kia':WD[new Date(d+'T00:00:00').getDay()]+' '+d.slice(8,10)+'/'+d.slice(5,7)+(d.slice(0,4)!==today().slice(0,4)?'/'+d.slice(2,4):'');
let qDone=[];   // các khoản vừa ghi trong lần mở này (để hoàn tác)
const defWal=()=>(wals()[0]||{}).id||'';
const sgn=t=>t==='income'?'+':'−';
function qItem(r){return{type:r.type,amount:r.amount,categoryId:r.categoryId,walletId:r.walletId||F.wal||defWal(),date:r.date,note:r.note,g:r,off:false}}
/* đọc chữ trong ô, điền vào form (trừ những mục người dùng đã tự sửa tay) */
function qApply(v){const t=String(v||'').trim(),x=$('.qb-x');if(x)x.hidden=!t;
  if(!t){if(F.q||F.multi){F.q=null;F.multi=null;F.amt='';F.cat='';F.lock={};const n=$('#fNote');if(n)n.value=F.note='';qForm()}qPaint();return}
  const P=parseAll(t);
  if(P.length>1){const old=F.multi||[];F.multi=P.map((r,i)=>{const it=qItem(r),o=old[i];if(o&&o.g.raw===r.raw&&o.g.amount===r.amount){it.off=o.off;if(o.tch)Object.assign(it,{type:o.type,categoryId:o.categoryId,tch:1})}return it});F.q=null}
  else{F.multi=null;const r=P[0],k=F.lock;if(F.q&&F.q.raw!==r.raw&&!k.noteHand)k.note=false;F.q=r;
    if(!k.amt)F.amt=r.amount?String(r.amount):'';if(!k.type)F.type=r.type;if(!k.cat)F.cat=k.type&&r.type!==F.type?(brain(r.note,r.amount,F.type).categoryId):r.categoryId;if(cat(F.cat).type!==F.type)F.cat='';
    if(!k.wal)F.wal=r.walletId||F.wal0;if(!k.date)F.date=r.hasDate?r.date:F.date0;if(!k.note)F.note=r.note}
  qForm();qPaint()}
/* đồng bộ form bên dưới theo F */
function qForm(){const f=$('#fForm');if(f){f.classList.toggle('multi',!!F.multi);f.classList.toggle('qk',!!F.q)}$$('[data-act=fType]').forEach(b=>b.classList.toggle('on',b.dataset.t===F.type));const c=$('#fCats');if(c)c.innerHTML=catGrid();
  $$('#fWals button').forEach(b=>b.classList.toggle('on',b.dataset.id===F.wal));const d=$('#fDate'),n=$('#fNote');if(d)d.value=F.date;if(n&&document.activeElement!==n)n.value=F.note;drawAmt(false);qSaveLabel();tripDraw()}
/* đã ghi vài khoản bằng “Lưu, nhập tiếp” và ô đang trống: nút chính thành “Xong”, chỉ đóng màn */
const qIdle=()=>!F.id&&qDone.length>0&&!F.multi&&!+F.amt&&!(($('#fQuick')||{}).value||'').trim();
function qSaveLabel(){const n=F.multi?F.multi.filter(x=>!x.off).length:0,b=$('[data-act=fSave]');if(b)b.textContent=F.id?'Lưu thay đổi':F.multi?(n?`Lưu ${n} khoản`:'Chưa chọn khoản nào'):qIdle()?'Xong':'Lưu'}
const qChip=(act,inner,cls='',data='')=>`<button type="button" class="${cls}" data-act="${act}" ${data}>${inner}</button>`;
function qPaint(){const e=$('#fQp');if(!e)return;const v=($('#fQuick')||{}).value||'',t=v.trim();
  const sug=(L,ttl)=>L.length?`<div class="qp-l">${ttl}</div><div class="qp-s">${L.map(g=>qChip('qUse',`${catIco(cat(g.categoryId),1)}<span data-notr>${esc(g.note)}</span> <em class="${g.type==='income'?'i':''}">${g.type==='income'?'+':''}${fmtS(g.amount)}</em>`,'',`data-n="${esc(g.note)}" data-a="${g.amount}" data-t="${g.type}" data-c="${esc(g.categoryId)}" data-w="${esc(g.walletId)}"`)).join('')}</div>`:'';
  const done=qDone.length?`<div class="qp-d">${qDone.slice(-2).reverse().map(d=>`<span>✓ <b data-notr>${esc(d.txt)}</b>${qChip('qUndo','Hoàn tác','',`data-k="${d.k}"`)}</span>`).join('')}</div>`:'';
  if(!t){e.innerHTML=done+(F.touched?'':sug(suggestFrom('',5),'Hay ghi'));return}
  if(F.multi){e.innerHTML=`<div class="qp-l">Em tách thành ${F.multi.length} khoản <small>chạm +/− để đổi thu chi</small></div>`+F.multi.map((m,i)=>`<div class="qm ${m.off?'off':''}">${qChip('qmType',sgn(m.type),'qm-t '+(m.type==='income'?'i':'e'),`data-i="${i}" aria-label="Đổi thu chi"`)}<span class="qm-c">${catIco(cat(m.categoryId),1)}</span><span class="qm-n"><b data-notr>${esc(m.note||cat(m.categoryId).name)}</b><small>${esc(cat(m.categoryId).name)} · ${dayLabel(m.date)} · ${esc(wal(m.walletId).name)}</small></span><b class="num ${m.type==='income'?'i':''}">${fmt(m.amount)}</b>${qChip('qmOff',m.off?'↺':'×','qm-x',`data-i="${i}" aria-label="${m.off?'Lấy lại':'Bỏ khoản này'}"`)}</div>`).join('');return}
  const r=F.q;if(!r){e.innerHTML='';return}
  const c=F.cat?cat(F.cat):null,w=wal(F.wal),row=[];
  row.push(qChip('qType',F.type==='income'?'Thu nhập':'Chi tiêu','qp-t '+(F.type==='income'?'i':'e'),'aria-label="Đổi thu chi"'));
  row.push(+F.amt?`<b class="num ${F.type==='income'?'i':''}">${sgn(F.type)}${fmt(+F.amt)}</b>`:`<i>Thêm số tiền: 45k · 2 xị rưỡi · 3 củ 5</i>`);
  row.push(qChip('kJump',c?catIco(c,1)+esc(c.name):'Chọn danh mục',c?'':'z','data-to="fCats"'));if(F.date!==today())row.push(qChip('qDate',dayLabel(F.date),'d'));if(w&&w.name&&(r.walletId||wals().length>1&&F.wal!==F.wal0))row.push(qChip('kJump',esc(w.emoji+' '+w.name),'','data-to="fWals"'));
  const bal=w&&w.id&&F.type==='expense'&&+F.amt?balance(w)-F.amt:null,bl=bal==null?'':bal<0?`<div class="qp-m bad">Vượt số dư ${esc(w.name)} ${fmtS(-bal)}</div>`:`<div class="qp-m">${esc(w.name)} còn ${fmtS(bal)} sau khoản này</div>`;
  // ghi chú: bản có dấu được chọn sẵn, bản gõ gốc và cách hiểu khác nằm bên cạnh
  const N=[];const add=x=>{if(x&&!N.some(y=>y.toLowerCase()===x.toLowerCase()&&y===x))N.push(x)};if(r.note){add(r.note);r.alts.forEach(add);if(r.accented)add(r.raw)}
  const notes=N.length>1?`<div class="qp-l">Ghi chú</div><div class="qp-s n">${N.slice(0,4).map(x=>qChip('qNote',`<span data-notr>${esc(x)}</span>${x===r.raw&&r.accented?' <em>giữ nguyên</em>':''}`,x===F.note?'on':'',`data-n="${esc(x)}"`)).join('')}</div>`:'';
  // cách hiểu khác: số tiền, loại, danh mục, sổ nợ
  const O=[];if(r.debt&&r.amount)O.push(qChip('qDebt',`📒 Ghi vào Sổ nợ: ${esc(r.debt.dir==='in'?r.debt.person+' nợ cậu':'cậu nợ '+r.debt.person)}`,'hl'));
  if(!r.debt){const g=giftOf(r);if(g)O.push(qChip('qGift',`🧧 Ghi vào Sổ mừng${g.person?': '+esc(g.dir==='out'?'mừng '+g.person:g.person+' mừng cậu'):''}`,'hl'))}
  if(+F.amt===r.amount)r.alt.slice(0,2).forEach(a=>O.push(qChip('qAmt',fmtS(a)+'?','',`data-v="${a}"`)));
  if(!F.lock.cat){const cs=r.rank.filter(id=>id!==F.cat);if(!r.sure||r.rank.length>1)cs.slice(0,2).forEach(id=>O.push(qChip('qCat',catIco(cat(id),1)+esc(cat(id).name),'',`data-id="${esc(id)}"`)));if(r.otherCat&&r.conf<.35&&!F.lock.type)O.push(qChip('qCat',(cat(r.otherCat).type==='income'?'+ ':'− ')+esc(cat(r.otherCat).name),'',`data-id="${esc(r.otherCat)}"`))}
  const L=r.hist&&r.hist.last,mem=r.learned&&L&&L.t===F.type&&L.c===F.cat?`<div class="qp-m">Theo thói quen: “<span data-notr>${esc(L.n)}</span>” ${sgn(L.t)}${fmtS(L.a)} · ${dayLabel(L.d).replace(/^Hôm/,'hôm')}</div>`:'';
  const his=!r.amount?sug(suggestFrom(t,4),'Lần trước'):'';
  e.innerHTML=`<div class="qp-r">${row.join('')}</div>`+(mem||bl)+notes+(O.length?`<div class="qp-l">Hoặc là</div><div class="qp-s">${O.join('')}</div>`:'')+his}
/* chuẩn bị sẵn lúc máy rảnh để chữ đầu tiên gõ vào cũng hiện liền */
let wmT=0;const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:2500}):setTimeout(f,60);
function warm(ms=500){clearTimeout(wmT);wmT=setTimeout(()=>idle(()=>{Promise.resolve(loadVi()).then(()=>idle(()=>{if(!window.SO_VI)return;viModel();idle(()=>{viMine();idle(()=>{try{parseOne('pho 45k');suggestFrom('',5)}catch(e){}})})}))}),ms)}
setTimeout(()=>{if(cfg)warm(0)},3800);
function qRefresh(){const q=$('#fQuick');if(q&&q.value.trim())qApply(q.value)}
function bindQuick(){const q=$('#fQuick'),n=$('#fNote'),d=$('#fDate');loadVi();tripDraw();
  if(q){q.oninput=()=>qApply(q.value);q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();A.fSaveMore()}};qPaint()}
  if(d)d.onchange=()=>{F.date=d.value||today();F.lock.date=true;if(F.multi)F.multi.forEach(m=>m.date=F.date);qPaint();tripDraw()};
  if(n){const sg=()=>{const b=$('#fNs');if(!b)return;const v=n.value.trim(),a=v&&!hasDia(v)?accentize(v):null;const L=a&&a.changed?[capFirst(a.text),...a.alts.map(capFirst)].filter(x=>x.toLowerCase()!==v.toLowerCase()).slice(0,3):[];b.innerHTML=L.map(x=>qChip('qNoteIn',`<span data-notr>${esc(x)}</span>`,'',`data-n="${esc(x)}"`)).join('')};
    n.oninput=()=>{F.note=n.value;F.lock.note=F.lock.noteHand=true;sg();if(!F.id&&!F.lock.cat&&!(F.q&&F.q.sure)){const b=brain(accentize(n.value).text,+F.amt||0,F.type);if(b.sure&&b.categoryId!==F.cat){F.cat=b.categoryId;$$('#fCats .cat').forEach(x=>x.classList.toggle('on',x.dataset.id===F.cat));kamtDraw()}}};n.onfocus=sg}}
/* ghi các khoản đang có trong form; trả về danh sách đã ghi hoặc null nếu thiếu */
function qCollect(){const mk=o=>({id:uid(),date:o.date||today(),type:o.type,amount:o.amount,categoryId:o.categoryId,walletId:o.walletId,note:o.note||'',recurringId:'',receipt:'',createdAt:Date.now()});
  if(F.multi){const L=F.multi.filter(m=>!m.off&&m.amount>0);if(!L.length){snd('err');toast('Chưa chọn khoản nào để lưu');return null}return L.map((m,i)=>[{...mk(m),createdAt:Date.now()+i},m.g])}
  const a=+F.amt||0;if(a<=0){snd('err');toast('Nhập số tiền trước');return null}if(!F.cat){snd('err');toast('Chọn danh mục');const g=$('#fCats');if(g)g.scrollIntoView({behavior:'smooth',block:'center'});return null}
  const n=$('#fNote'),d=$('#fDate');return[[{...mk({date:(d&&d.value)||F.date,type:F.type,amount:a,categoryId:F.cat,walletId:F.wal,note:n?n.value.trim():F.note}),id:F.id||uid(),recurringId:F.rec||'',receipt:F.receipt||'',createdAt:F.created||Date.now(),...(F.src?{src:F.src}:{})},F.q]]}
const txLine=r=>`${r.note||cat(r.categoryId).name} ${sgn(r.type)}${fmtS(r.amount)}`;
function qCommit(L){warm(900);batch(()=>{L.forEach(([r])=>put('transactions',r));tripMark(L.map(x=>x[0]));if(F.tripPre){const t=S.trips.find(x=>x.id===F.tripPre);if(t)put('trips',{...t,inc:[...t.inc,...L.map(x=>x[0].id)]})}});L.forEach(([r,g])=>{if(g&&g.amount)learnFrom(g,r)});const inc=L.every(([r])=>r.type==='income');snd(inc?'income':'save');
  const ex=L.map(x=>x[0]).filter(r=>r.type==='expense');if(ex.length)setTimeout(()=>{for(const r of ex)if(checkBudget(r))break},document.body.classList.contains('sh')?1600:5400);
  const last=L[L.length-1][0];if(ymOf(last.date)!==ui.month)ui.month=ymOf(last.date);const k=uid();return{k,ids:L.map(x=>x[0].id),txt:L.length>1?(n=>L.length+' khoản '+(n>0?'+':'')+fmtS(n).replace(/^-/,'−'))(L.reduce((s,[r])=>s+(r.type==='income'?r.amount:-r.amount),0)):txLine(last)}}
function qUndo(d){if(!d)return;setTimeout(qSaveLabel,0);batch(()=>d.ids.forEach(id=>{if(S.transactions.some(t=>t.id===id))drop('transactions',id)}));qDone=qDone.filter(x=>x!==d);snd('del');toast('Đã bỏ: '+d.txt);render()}
function saveTx(){if(F.done)return;if(qIdle())return closeSheet();const L=qCollect();if(!L)return;F.done=true;   // lỡ chạm Lưu hai lần: chỉ ghi một khoản
  if(F.id){const r=L[0][0];batch(()=>{put('transactions',r);if(F.tripOn!==undefined)tripMark([r])});if(F.was&&(F.was.type!==r.type||F.was.categoryId!==r.categoryId))learnFrom({raw:'',note:F.was.note,type:F.was.type,categoryId:F.was.categoryId,amount:F.was.amount},r);snd('save');closeSheet();toast('Đã cập nhật ✓');render();return}
  const d=qCommit(L);closeSheet();render();toastAct('Đã lưu '+d.txt,'Hoàn tác',()=>qUndo(d))}
/* lưu rồi giữ nguyên màn để nhập tiếp: giữ lại ngày và ví đang chọn */
function saveMore(){if(F.id)return saveTx();const L=qCollect();if(!L)return;const d=qCommit(L);qDone.push(d);const keep={date:F.lock.date?F.date:today(),wal:F.lock.wal?F.wal:defWal(),lk:{date:F.lock.date,wal:F.lock.wal}};
  Object.assign(F,{type:'expense',amt:'',cat:'',note:'',wal:keep.wal,wal0:keep.wal,date:keep.date,date0:keep.date,q:null,multi:null,receipt:'',rec:'',lock:{...keep.lk},touched:true});const q=$('#fQuick'),n=$('#fNote'),ns=$('#fNs');if(q)q.value='';if(n)n.value='';if(ns)ns.innerHTML='';const x=$('.qb-x');if(x)x.hidden=true;const rb=$('#rcBox');if(rb)rb.innerHTML=rcHtml();
  qForm();qPaint();qSaveLabel();const sb=$('#sheetBody');if(sb)sb.scrollTop=0;if(q)q.focus({preventScroll:true});render()}
/* thông báo có nút Hoàn tác: ô riêng phía dưới, không bị thông báo khác (huy hiệu, ngân sách…) chen mất */
let taT=0;function toastAct(m,label,fn){let t=$('#tact');if(!t){t=document.createElement('div');t.id='tact';t.setAttribute('role','status');document.body.appendChild(t)}clearTimeout(taT);t.innerHTML=`<span data-notr>${esc(m)}</span><button type="button">${esc(label)}</button>`;requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('show')));const off=()=>{clearTimeout(taT);t.classList.remove('show')};t.querySelector('button').onclick=()=>{off();fn()};taT=setTimeout(off,5200)}
const qHand=k=>{F.lock[k]=true;F.touched=true};
Object.assign(A,{
  qClear(){const q=$('#fQuick');if(q){q.value='';qApply('');q.focus()}},
  qUse(el){const d=el.dataset,q=$('#fQuick');if(q)q.value=d.n+' '+fmtS(+d.a).replace(' tỷ',' tỷ');qApply(q?q.value:d.n);Object.assign(F,{type:d.t,cat:d.c,amt:d.a,note:d.n,wal:S.wallets.some(w=>w.id===d.w)?d.w:F.wal});F.touched=true;qForm();qPaint()},
  qNote(el){F.note=el.dataset.n;F.lock.note=true;const n=$('#fNote');if(n)n.value=F.note;qPaint()},
  qNoteIn(el){F.note=el.dataset.n;const n=$('#fNote');if(n)n.value=F.note;const b=$('#fNs');if(b)b.innerHTML=''},
  qAmt(el){F.amt=el.dataset.v;F.lock.amt=true;drawAmt();qPaint();qSaveLabel()},
  qType(){const t=F.type==='income'?'expense':'income';qHand('type');F.type=t;F.cat=F.q?brain(F.q.note,+F.amt||0,t).categoryId:'';F.lock.cat=false;qForm();qPaint()},
  qCat(el){const c=cat(el.dataset.id);if(c.type!==F.type){F.type=c.type;F.lock.type=true}F.cat=c.id;F.lock.cat=true;qForm();qPaint()},
  qDate(){const d=$('#fDate');if(d){d.scrollIntoView({block:'center'});try{d.showPicker()}catch(e){d.focus()}}},
  qDebt(){const r=F.q;if(!r||!r.debt)return;closeSheet();debtEdit(null,{person:r.debt.person,dir:r.debt.dir,kind:/mượn/i.test(r.note)?'muon':/ứng/i.test(r.note)?'ung':'vay',amount:r.amount,date:F.date,due:'',note:''})},
  qmType(el){const m=F.multi[+el.dataset.i];m.type=m.type==='income'?'expense':'income';m.categoryId=brain(m.note,m.amount,m.type).categoryId;m.tch=1;qPaint()},
  qmOff(el){const m=F.multi[+el.dataset.i];m.off=!m.off;qPaint();qSaveLabel()},
  qUndo(el){const d=qDone.find(x=>x.k===el.dataset.k);qUndo(d);qPaint()},
  fSave:saveTx,fSaveMore:saveMore});
/* v6: Thống kê › từng ngày */
Object.assign(A,{
  dOpen(el){const d=el.dataset.d;ui.dx=ui.dx===d?'':d;if(barApi)barApi.days()},
  dMore(){ui.dmore=true;if(barApi)barApi.days()},dAll(){if(barApi)barApi.unpin()},
  dMon(el){ui.month=el.dataset.m;ui.period='month';ui.dx='';ui.dmore=false;render();const c=$('#u95');if(c)c.scrollIntoView({block:'start',behavior:'smooth'})},
  dAdd(el){const d=el.dataset.d;txSheet(null,{date:d,date0:d,lock:{date:true}})}});

/* ===== 18b-noi.js ===== */
/* ===== v7: Nói để ghi =====
   Android, máy tính: dùng bộ nhận giọng nói có sẵn của trình duyệt, chữ hiện ra ngay khi đang nói.
   iPhone: bộ nhận giọng nói trong app web từ iOS 27 hay nghe được một lần rồi im (WebKit 321436), nên thu âm rồi nhờ Gemini chép lại qua Trạm Bông.
   Chữ nghe được đổ vào ô nhập nhanh, phần hiểu câu và lưu dùng y như gõ tay. */
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const SRX=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
const VO={st:'',eng:'',base:'',txt:'',stop:null,lv:[],id:0};      // st: '' | wait | on | think
let voSrBad=false;
const voCanRec=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(window.AudioContext||window.webkitAudioContext));
/* nơi chép lời: Trạm Bông, hoặc Apps Script của chính cậu. Bản cũ chưa có phần nghe thì nhớ lại 1 giờ rồi hỏi lại */
const voSrv=()=>{const u=cfgBongUrl()||(cfg&&cfg.mode==='sheet'?'own':'');if(!u)return '';const m=LS.get('ct_nghe',null);return m&&m.u===u&&!m.ok&&Date.now()-m.t<36e5?'':u};
async function voPost(body){const u=cfgBongUrl();if(!u)return api(body);let r;try{r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...body,dev:devId()}),redirect:'follow'})}catch(e){throw new Error(navigator.onLine?'noreach':'offline')}
  try{return JSON.parse(await r.text())}catch(e){throw new Error('noreach')}}
async function voPing(){const u=cfgBongUrl()||'own',m=LS.get('ct_nghe',null);if(m&&m.u===u&&m.ok)return true;let ok=false;try{const r=await voPost({action:u==='own'?'version':'ping'});ok=!!(r&&r.ok&&r.nghe)}catch(e){if(e.message==='offline'||e.message==='noreach')throw e}LS.set('ct_nghe',{u,ok,t:Date.now()});return ok}
function voEngine(){const sr=!!SRX()&&!voSrBad,rec=voCanRec()&&!!voSrv();return IOS?(rec?'rec':sr?'sr':''):(sr?'sr':rec?'rec':'')}

/* ---- giao diện: ô nhập nhanh sáng lên, bên dưới là Bông vểnh tai nghe và sóng tiếng ---- */
const MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>';
const VOHINT=['ăn phở 45 nghìn, đổ xăng 80 nghìn','cà phê hai lăm nghìn','tiền điện 2 xị rưỡi hôm qua','được mẹ cho 500 nghìn','sửa xe 1 củ 2'];
const VOHINT_EN=['coffee 25 thousand','lunch 45 thousand, parking 5 thousand','taxi 80 thousand yesterday'];
const voBars=()=>'<div class="vo-w" aria-hidden="true">'+Array.from({length:23},(_,i)=>`<i style="--d:${((i*7)%23)*46}ms;--h:${(.35+.65*Math.sin((i+1)/24*Math.PI)).toFixed(2)}"></i>`).join('')+'</div>';
function voPanel(){let p=$('#vo');const q=$('.qb');if(!q)return null;if(!p){p=document.createElement('div');p.id='vo';p.setAttribute('role','status');q.insertAdjacentElement('afterend',p)}return p}
function voDraw(){const q=$('.qb'),m=$('.qb-m');if(q)q.classList.toggle('vo-on',VO.st==='on'||VO.st==='wait');if(m){m.classList.toggle('on',!!VO.st);m.setAttribute('aria-label',VO.st?'Dừng nghe':'Nói để ghi')}
  const p=VO.st?voPanel():$('#vo');if(!p)return;if(!VO.st){p.remove();return}
  const T={wait:['Chờ em bật micro…',''],on:['Em đang nghe nè','Nói kiểu: “'+(VO.hint||VOHINT[0])+'”'],think:['Đang chép lại lời cậu…','Vài giây thôi']}[VO.st];
  p.className='vo '+VO.st+(VO.eng==='rec'?' rec':'');p.innerHTML=`<span class="vo-b">${bunnySVG('happy',season())}</span><div class="vo-t"><b>${T[0]}</b>${VO.st==='think'?'<div class="vo-l"><i></i></div>':voBars()}<small>${esc(T[1])}</small></div>${VO.st==='on'?'<button type="button" class="vo-x" data-act="voGo" aria-label="Nói xong"><i></i>Xong</button>':''}`}
const voSet=s=>{VO.st=s;voDraw()};
/* sóng tiếng thật khi đang thu âm */
function voLevel(v){if(VO.st!=='on')return;VO.lv.push(v);if(VO.lv.length>23)VO.lv.shift();$$('#vo .vo-w i').forEach((e,i)=>{const x=VO.lv[VO.lv.length-23+i]||0;e.style.transform=`scaleY(${Math.max(.08,Math.min(1,x*9)).toFixed(3)})`})}
/* chữ nghe được đổ vào ô nhập nhanh; đang có sẵn chữ thì nối thêm khoản mới phía sau */
function voText(t){t=String(t||'').replace(/\s+/g,' ').trim();VO.txt=t;const q=$('#fQuick');if(!q||!t)return;q.value=VO.base?VO.base+', '+t:t;qApply(q.value);q.scrollLeft=q.scrollWidth}
function voSay(m){toast(m);snd('err')}
/* máy không nghe được: đưa con trỏ vào ô để dùng micro trên bàn phím */
function voKey(m){voEnd();const q=$('#fQuick');if(q)q.focus({preventScroll:true});toast(m||'Bấm micro trên bàn phím rồi nói, em vẫn hiểu nhé')}
function voEnd(ok){const s=VO.stop;VO.stop=null;VO.id++;VO.st='';voDraw();if(s)try{s()}catch(e){}bgmHush(false);
  try{if(navigator.audioSession)navigator.audioSession.type=MP.playing?'playback':'ambient'}catch(e){}
  if(ok&&VO.txt){if(navigator.vibrate)navigator.vibrate(12);const q=$('#fQuick');if(q)qApply(q.value);if(!LS.get('ct_votip',0)){LS.set('ct_votip',1);setTimeout(()=>toast('Mẹo: lần sau giữ nút + là nói được luôn'),900)}}}
function voGo(){if(VO.st==='on')return VO.stop&&VO.stop('xong');if(VO.st)return voEnd();if(!$('#fQuick'))return;
  const e=voEngine();if(!e)return voKey(SRX()||voCanRec()?'Bấm micro trên bàn phím rồi nói, em vẫn hiểu nhé':'Trình duyệt này chưa nghe được. Bấm micro trên bàn phím rồi nói nhé');
  const q=$('#fQuick');VO.base=q.value.trim().replace(/[,.]+$/,'');VO.txt='';VO.lv=[];VO.eng=e;{const H=lang==='en'?VOHINT_EN:VOHINT;VO.hint=H[Math.floor(Math.random()*H.length)]};q.blur();bgmHush(true);if(navigator.vibrate)navigator.vibrate(15);
  voSet('wait');e==='sr'?voNative():voRecord()}

/* ---- cách 1: bộ nhận giọng nói của trình duyệt ---- */
function voNative(){const id=++VO.id,me=()=>VO.id===id;let R;try{if(IOS&&navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}
  try{R=new(SRX())()}catch(e){return voKey()}
  R.lang=lang==='en'?'en-US':'vi-VN';R.interimResults=true;R.continuous=false;R.maxAlternatives=1;let got=false,err='';
  const dog=setTimeout(()=>{if(me()&&!got){try{R.abort()}catch(e){}voSrBad=IOS||VO.st==='wait';IOS||VO.st==='wait'?voFall():voQuiet()}},VO.st==='wait'&&!IOS?9000:8000);
  R.onstart=R.onaudiostart=()=>{if(me()&&VO.st==='wait')voSet('on')};R.onspeechstart=()=>{const p=$('#vo');if(me()&&p)p.classList.add('hear')};
  R.onresult=ev=>{if(!me())return;got=true;clearTimeout(dog);if(VO.st!=='on')voSet('on');let t='';for(let i=0;i<ev.results.length;i++)t+=ev.results[i][0].transcript+' ';voText(t);const p=$('#vo');if(p)p.classList.add('hear')};
  R.onerror=ev=>{err=ev.error||'loi'};
  R.onend=()=>{clearTimeout(dog);if(!me())return;if(got)return voEnd(true);if(err==='not-allowed'){voEnd();return voSay('Cậu chưa cho app dùng micro. Bật lại trong phần quyền của trang nhé')}if(err==='audio-capture'){voEnd();return voSay('Không thấy micro trên máy này')}
    if(err==='service-not-allowed'||err==='language-not-supported'||err==='network'&&navigator.onLine){voSrBad=true;return voFall()}if(err==='network'){voEnd();return voSay('Nghe giọng nói cần có mạng')}voQuiet()};
  VO.stop=w=>{clearTimeout(dog);try{w==='xong'?R.stop():R.abort()}catch(e){}if(w==='xong')setTimeout(()=>{if(me())voEnd(got)},1500)};
  try{R.start()}catch(e){clearTimeout(dog);voFall()}}
/* bộ có sẵn không chạy: chuyển sang thu âm nếu được */
function voFall(){VO.stop=null;if(voCanRec()&&voSrv()){VO.eng='rec';VO.lv=[];voSet('wait');return voRecord()}voKey()}
function voQuiet(){voEnd();voSay('Em chưa nghe thấy gì, cậu nói lại nhé')}

/* ---- cách 2: thu âm rồi nhờ Gemini chép lại ---- */
const VOMAX=20;
async function voRecord(){const id=++VO.id,me=()=>VO.id===id;let st=null,cx=null,sp=null,done=false;const buf=[];let n=0,floor=.02,loud=0,quiet=0,heard=false,t0=0;
  const off=()=>{if(done)return;done=true;try{sp&&(sp.onaudioprocess=null,sp.disconnect())}catch(e){}try{st&&st.getTracks().forEach(t=>t.stop())}catch(e){}try{cx&&cx.close()}catch(e){}};
  VO.stop=w=>{if(w==='xong')finish();else off()};
  const ping=voPing().catch(e=>e.message);
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}   // đang để “ambient” thì iPhone từ chối mở micro
  try{const C=window.AudioContext||window.webkitAudioContext;cx=new C();cx.resume&&cx.resume().catch(()=>{});
    st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(!me())return off();
    if(cx.state!=='running')await cx.resume();const src=cx.createMediaStreamSource(st),z=cx.createGain();z.gain.value=0;sp=cx.createScriptProcessor(4096,1,1);src.connect(sp);sp.connect(z);z.connect(cx.destination)}
  catch(e){off();if(!me())return;voEnd();return voSay(/NotAllowed|Permission|Security/i.test(e&&e.name||'')?'Cậu chưa cho app dùng micro. Bật lại trong phần quyền của trang nhé':/NotFound|Overconstrained/i.test(e&&e.name||'')?'Không thấy micro trên máy này':'Chưa mở được micro, cậu thử lại nhé')}
  const rate=cx.sampleRate,dt=4096/rate;voSet('on');t0=Date.now();
  sp.onaudioprocess=e=>{if(!me())return off();const d=e.inputBuffer.getChannelData(0);buf.push(new Float32Array(d));n+=d.length;let s=0;for(let i=0;i<d.length;i++)s+=d[i]*d[i];const v=Math.sqrt(s/d.length);voLevel(v);
    floor=Math.min(.03,v<floor?v*.6+floor*.4:floor+.0006);const on=v>Math.max(.011,floor*2.6);if(on){loud+=dt;quiet=0;if(loud>.16&&!heard){heard=true;const p=$('#vo');if(p)p.classList.add('hear')}}else{quiet+=dt;if(!heard)loud=0}
    if(heard&&quiet>1.5||n/rate>VOMAX||!heard&&n/rate>7)finish()};
  async function finish(){if(done)return;off();if(!me())return;if(!heard)return voQuiet();VO.stop=null;voSet('think');
    try{const p=await ping;if(!me())return;if(p==='offline')throw new Error('offline');if(p!==true){if(typeof p==='string')throw new Error(p);voEnd();voSrBad=voSrBad||IOS&&!SRX();return SRX()&&!voSrBad?(voSay('Trạm Bông chưa có phần nghe, em dùng bộ nghe của máy'),setTimeout(voGo,500)):voKey('Trạm Bông chưa có phần nghe. Bấm micro trên bàn phím rồi nói nhé')}
      const r=await voPost({action:'nghe',mime:'audio/wav',data:voWav(buf,n,rate)});if(!me())return;if(!r||!r.ok)throw new Error(r&&r.error||'loi');if(!r.text)return voQuiet();voText(r.text);voEnd(true)}
    catch(e){if(!me())return;voEnd();const m=e&&e.message||'';voSay(m==='offline'?'Đang không có mạng, em chưa chép lại được':m==='noreach'?'Chưa gọi được Trạm Bông, cậu thử lại nhé':m==='nokey'?'Trạm Bông chưa có khoá Gemini':m)}}}
/* gộp lại thành WAV 16 kHz một kênh (nhẹ, Gemini đọc được), cắt bớt khoảng lặng ở đầu */
function voWav(buf,n,rate){const x=new Float32Array(n);let o=0;for(const b of buf){x.set(b,o);o+=b.length}const k=rate/16000,m=Math.floor(n/k),y=new Int16Array(m);let pk=0;for(let i=0;i<n;i++){const a=Math.abs(x[i]);if(a>pk)pk=a}const g=pk>0?Math.min(6,.85/pk):1;
  for(let i=0;i<m;i++){const a=Math.floor(i*k),b=Math.min(n,Math.max(a+1,Math.floor((i+1)*k)));let s=0;for(let j=a;j<b;j++)s+=x[j];y[i]=Math.max(-32768,Math.min(32767,Math.round(s/(b-a)*g*32767)))}
  const th=Math.max(500,.05*32767);let f=0;while(f<m&&Math.abs(y[f])<th)f++;f=Math.max(0,Math.min(f-6400,m-1600));const z=y.subarray(f),h=new DataView(new ArrayBuffer(44)),w=(p,s)=>[...s].forEach((c,i)=>h.setUint8(p+i,c.charCodeAt(0)));
  w(0,'RIFF');h.setUint32(4,36+z.length*2,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,16000,true);h.setUint32(28,32000,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,z.length*2,true);
  const B=new Uint8Array(44+z.length*2);B.set(new Uint8Array(h.buffer),0);B.set(new Uint8Array(z.buffer,z.byteOffset,z.length*2),44);let s='';for(let i=0;i<B.length;i+=8190)s+=String.fromCharCode.apply(null,B.subarray(i,i+8190));return btoa(s)}

/* đóng màn hay ẩn app là thôi nghe */
{const _c=closeSheet;closeSheet=function(){if(VO.st)voEnd();return _c.apply(this,arguments)};A.close=()=>closeSheet()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&VO.st)voEnd()});
A.voGo=voGo;
/* giữ nút + để nói luôn */
{let t=0,held=false,mute=0;const fab=e=>e.target.closest&&e.target.closest('nav .fab');
  document.addEventListener('pointerdown',e=>{const f=fab(e);if(!f||!cfg)return;held=false;clearTimeout(t);t=setTimeout(()=>{held=true;f.classList.add('hold');if(navigator.vibrate)navigator.vibrate(18)},420)},true);
  const up=e=>{clearTimeout(t);$$('nav .fab.hold').forEach(f=>f.classList.remove('hold'));if(!held)return;held=false;if(e.type!=='pointerup')return;mute=Date.now();A.add();setTimeout(voGo,0)};
  document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
  document.addEventListener('click',e=>{if(fab(e)&&Date.now()-mute<700){e.preventDefault();e.stopImmediatePropagation()}},true);
  document.addEventListener('contextmenu',e=>{if(fab(e))e.preventDefault()},true)}

/* ===== 19-bank-extras.js ===== */
/* ---------- v2.1: giao dịch tự ghi từ ngân hàng ---------- */
const BKW=[['c0',/grabfood|shopeefood|baemin|befood|\b(com|pho|bun|banh mi|lau|nuong|xoi|chao|kfc|lotteria|jollibee|pizza|mcdonald|an trua|an toi|an sang|nha hang|quan an)\b/],['c1',/\b(cafe|ca phe|coffee|tra sua|highlands|phuc long|starbucks|katinat|cong caphe|coffee house|matcha|gong cha|toco)\b/],['c2',/\b(grab|be|gojek|xanh sm|xang|petrolimex|taxi|vexere|ve xe|ve tau|gui xe|vetc|epass)\b/],['c4',/\b(evn|dien luc|tien dien|tien nuoc|nuoc sach|cap nuoc|fpt|viettel|vnpt|internet|wifi|tien nha|thue nha|hoa don)\b/],['c5',/\b(cgv|lotte cinema|bhd|galaxy|netflix|spotify|youtube|steam|karaoke|game|google play|apple)\b/],['c6',/\b(nha thuoc|pharmacity|long chau|an khang|benh vien|phong kham|nha khoa|gym)\b/],['c7',/\b(fahasa|sach|hoc phi|khoa hoc|udemy|coursera)\b/],['c3',/\b(shopee|lazada|tiki|tiktok shop|aeon|winmart|bach hoa xanh|circle ?k|gs25|7-?eleven|ministop|coopmart|uniqlo|don hang)\b/]];
const BINC=[['i0',/\b(luong|salary)\b/],['i1',/\b(thuong|li xi|bonus)\b/]];
function bankGuess(note,type){const n=bankNorm(note),has=id=>S.categories.some(c=>c.id===id&&c.type===type);
  for(const[id,re]of(type==='income'?BINC:BKW))if(re.test(n)&&has(id))return id;
  const g=guessCat(String(note||'').toLowerCase(),type);if(g)return g;
  const byName=cats(type).find(c=>{const k=bankNorm(c.name.split('/')[0]).trim();return k.length>2&&n.includes(k)});if(byName)return byName.id;
  return(cats(type).find(c=>/khac/.test(bankNorm(c.name)))||cats(type).slice(-1)[0]||{id:''}).id}
function bankWal(bank){const ws=wals(),b=bankNorm(bank).split(' ')[0];
  const byName=b&&b.length>1&&ws.find(w=>{const n=bankNorm(w.name);return n.split(/\s+/).includes(b)||n.replace(/\s/g,'').includes(bankNorm(bank).replace(/\s/g,''))});
  return(byName||ws.find(w=>w.id===LS.get('ct_bankwal',''))||ws.find(w=>/(the|ngan hang|bank|atm)/.test(bankNorm(w.name)))||ws[0]||{id:''}).id}
function bankFix(){let n=0;for(const t of S.transactions.slice()){if(!String(t.src||'').startsWith('bank'))continue;const fixN=vnFix(t.note);if(t.categoryId&&t.walletId&&fixN===t.note)continue;
    const row={...t,note:fixN};if(!row.categoryId)row.categoryId=bankGuess(t.note,t.type);if(!row.walletId)row.walletId=bankWal(t.src.slice(5));put('transactions',row);n++}
  if(n)setTimeout(()=>toast(`🏦 Bông vừa tự ghi ${n} giao dịch từ ngân hàng`),400);return n}
function bankSheet(){const ok=cfg&&cfg.mode==='sheet';const B={url:ok&&!GAS?cfg.url:'',ver:LS.get('ct_srvver',''),res:''};
  const link=()=>B.url?`${B.url}?action=bank&key=${encodeURIComponent(cfg.key)}&app=`:'';
  const json=()=>JSON.stringify({key:ok?cfg.key:'SECRET_KEY',action:'bank',app:'TÊN APP',text:'NỘI DUNG THÔNG BÁO'});
  openSheet({title:'Tự ghi từ ngân hàng',B,html:()=>`<p class="note" style="margin-top:0">Khi app ngân hàng báo có giao dịch, điện thoại tự gửi nội dung thông báo về Google Sheets. Bông đọc số tiền, tiền vào hay ra, nội dung, rồi ghi vào sổ và tự đoán danh mục, ví. Giao dịch tự ghi có nhãn <b>🏦 tự ghi</b>, chạm vào để sửa nếu đoán sai.</p>
  ${!ok?`<p class="err">Cần kết nối Google Sheets trước (điện thoại gửi thông báo về Apps Script của cậu).</p><button class="btn" data-act="setConn">Kết nối Google Sheets</button>`:''}
  ${ok&&!verGE(B.ver,'2.1')?`<p class="err">Code.gs đang là bản cũ. Dán Code.gs v2.1 vào Apps Script rồi Triển khai › Quản lý › Phiên bản mới, sau đó bấm Đồng bộ ngay.</p>`:''}
  <div class="ct">1. Ví nhận giao dịch</div><div class="chips">${wals().map(w=>`<button class="${bankWal('')===w.id?'on':''}" data-act="bkWal" data-id="${esc(w.id)}">${esc(w.emoji+' '+w.name)}</button>`).join('')}</div>
  <p class="note">Nếu tên ví có tên ngân hàng (ví dụ ví “MB Bank”, “Vietcombank”) thì giao dịch của ngân hàng đó tự vào đúng ví.</p>
  ${ok?`<div class="ct">2. Thông tin cài vào điện thoại</div>
  ${B.url?`<label class="f">Cách A · Link gửi (thân yêu cầu là nguyên văn thông báo)</label><div class="cpy"><code>${esc(link())}</code><button class="btn ghost sm" data-act="bkCopy" data-k="link">Chép</button></div>`:`<p class="note">Link /exec: mở Apps Script › Triển khai › Quản lý triển khai › chép “URL ứng dụng web”. Thêm vào cuối: <code>?action=bank&key=MÃ_BÍ_MẬT&app=</code></p>`}
  <label class="f">Cách B · Gửi JSON (cho Phím tắt iPhone)</label><div class="cpy"><code>${esc(json())}</code><button class="btn ghost sm" data-act="bkCopy" data-k="json">Chép</button></div>
  <p class="note">⚠️ Link và JSON có mã bí mật của cậu, đừng gửi cho ai.</p>
  <div class="ct">3. Cài trên điện thoại</div>
  <details class="bkg"><summary>🤖 Android · MacroDroid (dễ nhất)</summary><ol>
   <li>Cài <b>MacroDroid</b> từ CH Play, cho phép <b>Truy cập thông báo</b> và tắt tối ưu pin cho app.</li>
   <li>Thêm macro › <b>Trình kích hoạt</b>: Thông báo › <b>Thông báo nhận được</b> › chọn app ngân hàng (có thể lọc chữ “VND”).</li>
   <li><b>Hành động</b>: Kết nối › <b>Yêu cầu HTTP</b> › phương thức <b>POST</b> › URL dán <b>link Cách A</b>, thêm tên ngân hàng vào cuối (ví dụ <code>…&app=MB</code>).</li>
   <li>Phần nội dung (Body): kiểu <b>text/plain</b>, bấm “Văn bản ma thuật” chèn <code>[not_title]</code> và <code>[notification]</code>.</li>
   <li>Lưu macro, bật lên. Thử chuyển 1.000đ để xem có nhảy vào app không.</li></ol>
   <p class="note">Dùng Tasker cũng được: sự kiện Notification › hành động HTTP Request POST với %evtprm2 %evtprm3.</p></details>
  <details class="bkg"><summary>🍎 iPhone · Phím tắt (iOS 27 trở lên)</summary><ol>
   <li>Mở <b>Phím tắt</b> › <b>Tự động hoá</b> › <b>+</b> › chọn <b>Thông báo</b> › chọn app ngân hàng.</li>
   <li>Chọn <b>Chạy ngay lập tức</b>, tắt “Thông báo khi chạy”.</li>
   <li>Thêm tác vụ <b>Lấy nội dung của URL</b>: URL là link /exec (không có phần ?action…), Phương thức <b>POST</b>, Nội dung yêu cầu <b>JSON</b>.</li>
   <li>Thêm 4 trường theo JSON Cách B: <code>key</code>, <code>action</code> = bank, <code>app</code> = tên ngân hàng, <code>text</code> = biến nội dung thông báo.</li>
   <li>Lưu lại và thử một giao dịch nhỏ.</li></ol>
   <p class="note">Lưu ý: iOS đôi khi bỏ sót vài thông báo khi máy đang khoá lâu, nên thỉnh thoảng nhìn lại số dư nhé.</p></details>
  <details class="bkg"><summary>💬 iPhone đời cũ · tin nhắn SMS ngân hàng</summary><ol>
   <li>Phím tắt › Tự động hoá › <b>Tin nhắn</b> › Người gửi: tên ngân hàng (ví dụ “Vietcombank”).</li>
   <li>Tác vụ giống trên, trường <code>text</code> = <b>Nội dung tin nhắn</b>.</li></ol></details>`:''}
  <div class="ct">${ok?'4':'2'}. Thử đọc một thông báo</div>
  <textarea class="inp" id="bkT" rows="3" placeholder="Dán một thông báo ngân hàng, ví dụ: TK 0123|GD: -45,000VND 02/12 12:10|SD: 5,430,000VND|ND: TRA SUA"></textarea>
  <div id="bkR">${B.res}</div>
  <button class="btn" data-act="bkTest">Đọc thử</button>${ok&&verGE(B.ver,'2.1')?`<button class="btn ghost" data-act="bkSend">Gửi thử như điện thoại (ghi thật vào sổ)</button>`:''}`,
  bind:()=>{if(ok&&(GAS||!B.ver))api({action:'version'}).then(r=>{if(r&&r.ok){let ch=false;if(r.version&&r.version!==B.ver){B.ver=r.version;LS.set('ct_srvver',r.version);ch=true}if(GAS&&r.url&&!B.url){B.url=r.url;ch=true}if(ch)refreshSheet()}}).catch(()=>{})}});
  window.__bk={link,json}}
function bkResult(p){if(!p)return `<p class="err">Không thấy số tiền giao dịch trong nội dung này (có thể là OTP hoặc quảng cáo, Bông sẽ bỏ qua).</p>`;
  const c=cat(bankGuess(p.note,p.type)),w=wal(bankWal(p.bank));
  return `<div class="qprev on"><span>${catIco(c,1)}${esc(c.name)}</span><b class="num ${p.type==='income'?'i':''}">${p.type==='income'?'+':'−'}${fmt(p.amount)}</b><span>${esc(w.emoji+' '+w.name)}</span>${p.note?`<span>“${esc(vnFix(p.note))}”</span>`:''}${p.date?`<span>${dayLabel(p.date)}</span>`:''}${p.bank?`<span>🏦 ${esc(p.bank)}</span>`:''}</div>`}
const top=()=>stack[stack.length-1];
$('#rcpt').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';pickReceipt(f)};
Object.assign(A,{
  bunny:chatSheet,
  chatSend(){if(aiBusy){stopChat();return}const i=$('#chatIn');if(!i)return;const v=i.value;if(!v.trim())return;pbFly(v);i.value='';pbGrow();sendChat(v)},
  pbSug(el){pbSugOn=!pbSugOn;el.setAttribute('aria-pressed',String(pbSugOn));const r=$('#sugRow');if(r)r.hidden=!pbSugOn&&chat.length>0},
  pbModel(el){pbModel=pbModel==='flash'?'lite':'flash';LS.set('ct_model',pbModel);const mv=el.querySelector('.u52-mv'),old=mv.querySelector('b:not(.is-out)'),nb=document.createElement('b');nb.textContent=PBM[pbModel];nb.className='is-in';mv.appendChild(nb);pbFitModel(nb);void nb.offsetWidth;nb.className='';
    if(old){old.className='is-out';setTimeout(()=>old.remove(),RM()?0:500)}el.setAttribute('aria-label','Model: '+PBM[pbModel])},
  chatSug(el){sendChat(el.textContent)},
  actOk(el){const m=chat[+el.dataset.m],a=m&&m.actions[+el.dataset.a];if(!a||a.st)return;try{const t=runAction(a);a.st='ok';saveChat();drawChat();toast(t+' ✓');render()}catch(e){toast(e.message)}},
  actNo(el){const a=chat[+el.dataset.m].actions[+el.dataset.a];a.st='no';saveChat();drawChat()},
  actEdit(el){const a=chat[+el.dataset.m].actions[+el.dataset.a];a.st='no';saveChat();drawChat();
    if(a.kind==='add_tx'){const ty=a.type==='income'?'income':'expense';txSheet(null,{type:ty,amt:String(Math.round(a.amount||0)),cat:matchCat(a.category,ty).id,wal:matchWal(a.wallet).id,date:a.date||today(),note:a.note||''})}
    else debtEdit(null,{person:a.person||'',dir:a.dir==='out'?'out':'in',kind:KIND[a.debtKind]?a.debtKind:'vay',amount:a.amount||0,due:a.due||'',note:a.note||''})},
  dtab(el){ui.dtab=el.dataset.t;render()},
  dfilter(el){ui.dfilter=el.dataset.t;render()},
  debtView(el){debtView(el.dataset.id)},
  debtEdit(el){debtEdit(el.dataset.id?S.debts.find(x=>x.id===el.dataset.id):null)},
  deDir(el){const s=top();s.sync();s.x.dir=el.dataset.t;showSheet()},
  deKind(el){const s=top();s.sync();s.x.kind=el.dataset.k;showSheet()},
  deSave(){const s=top();s.sync();const x=s.x;if(!x.person)return toast('Nhập tên người');if(!(x.amount>0))return toast('Số tiền chưa đúng, thử dạng 200k');if(isNaN(x.interest))return toast('Tiền lãi chưa đúng, thử 50k hoặc 5%');
    put('debts',{...x,id:x.id||uid(),createdAt:x.createdAt||Date.now()});popSheet();render();toast('Đã lưu vào sổ nợ 📒')},
  payAdd(el){payAdd(el.dataset.id)},
  paSave(el){const d=S.debts.find(x=>x.id===el.dataset.id),a=parseMoney($('#paA').value);if(!d)return;if(!(a>0))return toast('Số tiền chưa đúng');
    const done=addPay(d,a,$('#paD').value,$('#paN').value.trim());popSheet();render();toast(done?'Đã trả hết, xong nợ 🎉':'Đã ghi lần trả ✓')},
  payDel(el){const p=S.pays.find(x=>x.id===el.dataset.id);if(!p)return;ask(`Xoá lần trả ${fmt(p.amount)}?`,'Xoá',()=>{drop('pays',p.id);const d=S.debts.find(x=>x.id===p.debtId);if(d&&d.closed&&remainOf(d)>0)put('debts',{...d,closed:false});popSheet();render()})},
  debtToggle(el){const d=S.debts.find(x=>x.id===el.dataset.id);if(!d)return;put('debts',{...d,closed:!d.closed});refreshSheet();render();toast(d.closed?'Đã mở lại':'Đã đánh dấu xong ✓')},
  debtDel(el){const id=el.dataset.id;ask('Xoá khoản nợ này và toàn bộ lịch sử trả?','Xoá',()=>{S.pays.filter(p=>p.debtId===id).forEach(p=>drop('pays',p.id));drop('debts',id);closeSheet();render();toast('Đã xoá')})},
  groupView(el){groupView(el.dataset.id)},
  groupEdit(el){groupEdit(el.dataset.id?S.groups.find(x=>x.id===el.dataset.id):null)},
  geAdd(){const s=top();s.sync();const i=$('#geM'),v=i.value.trim();if(!v)return;if(/^(tôi|tớ|mình)$/i.test(v)||s.x.members.some(n=>n.toLowerCase()===v.toLowerCase()))return toast('Tên này có rồi');s.x.members.push(v.slice(0,30));showSheet();setTimeout(()=>{const n=$('#geM');n&&n.focus()},60)},
  geRm(el){const s=top();s.sync();s.x.members.splice(+el.dataset.i,1);showSheet()},
  geSave(){const s=top();s.sync();const x=s.x;if(!x.name)return toast('Đặt tên nhóm');if(x.members.length<2)return toast('Thêm ít nhất 1 người bạn nữa');
    put('groups',{...x,id:x.id||uid(),createdAt:x.createdAt||Date.now()});popSheet();render();toast('Đã lưu nhóm 🍕')},
  groupDel(el){const id=el.dataset.id;ask('Xoá nhóm và toàn bộ hoá đơn của nhóm?<br><small>Các khoản chi đã ghi vào chi tiêu vẫn giữ nguyên.</small>','Xoá',()=>{S.bills.filter(b=>b.groupId===id).forEach(b=>drop('bills',b.id));drop('groups',id);closeSheet();render();toast('Đã xoá nhóm')})},
  settle(el){const g=el.dataset.g,n=el.dataset.n;S.bills.filter(b=>b.groupId===g).forEach(b=>{const p=[...(b.paid||[])];let ch=false;
    billOwes(b).forEach(o=>{if(((o.from===n&&o.to===ME)||(o.from===ME&&o.to===n))&&!o.paid){p.push(PAIRK(o.from,o.to));ch=true}});if(ch)put('bills',{...b,paid:p})});refreshSheet();render();toast('Đã thanh toán xong với '+n+' ✓')},
  billEdit(el){billEdit(el.dataset.g,el.dataset.id?S.bills.find(x=>x.id===el.dataset.id):null)},
  billView(el){billView(el.dataset.id)},
  beMode(el){const s=top();s.sync();const x=s.x;if(el.dataset.t==='custom'&&x.mode==='equal'&&x.total>0&&x.parts.length)x.shares=equalShares(x.total,x.parts,x.payer);x.mode=el.dataset.t;showSheet()},
  bePart(el){const s=top();s.sync();const n=el.dataset.n,p=s.x.parts;const i=p.indexOf(n);i>=0?p.splice(i,1):p.push(n);showSheet()},
  bePM(el){const s=top();s.sync();const x=s.x;x.pmode=el.dataset.t;if(x.pmode==='many'&&!Object.keys(x.payers||{}).length)x.payers={[x.payer]:x.total};if(x.pmode==='one')x.payer=mainPayer(x.payers)||x.payer;showSheet()},
  beMine(el){const s=top();s.sync();s.x.mine=!s.x.mine;showSheet()},
  beSave(){const s=top();s.sync();const x=s.x;if(!x.title)return toast('Đặt tên hoá đơn');if(!(x.total>0))return toast('Nhập tổng tiền');
    if(x.mode==='equal'){if(!x.parts.length)return toast('Chọn người tham gia');x.shares=equalShares(x.total,x.parts,x.payer)}
    else{const sh={};let sum=0;for(const[n,v]of Object.entries(x.shares))if(v>0){sh[n]=v;sum+=v}if(sum!==x.total)return toast(`Tổng các phần (${fmtS(sum)}) chưa bằng tổng tiền (${fmtS(x.total)})`);x.shares=sh}
    if(x.pmode==='many'){const ps=Object.values(x.payers).reduce((a,v)=>a+v,0);if(!ps)return toast('Nhập số tiền mỗi người đã trả');if(ps!==x.total)return toast(`Tổng tiền đã trả (${fmtS(ps)}) chưa bằng tổng hoá đơn (${fmtS(x.total)})`)}
    saveBill(x);popSheet();render();toast('Đã lưu hoá đơn 🧾')},
  bPaid(el){const b=S.bills.find(x=>x.id===el.dataset.id);if(!b)return;const f=el.dataset.f,t=el.dataset.t,k=PAIRK(f,t);let p=[...(b.paid||[])];
    if(isPaid(b,f,t)){if(p.includes(f)){p=p.filter(x=>x!==f);billOwes(b).forEach(o=>{if(o.from===f&&o.to!==t)p.push(PAIRK(o.from,o.to))})}p=p.filter(x=>x!==k)}else p.push(k);
    put('bills',{...b,paid:[...new Set(p)]});refreshSheet();render()},
  billDel(el){const b=S.bills.find(x=>x.id===el.dataset.id);if(!b)return;const own=b.txId&&!b.txId.startsWith('bill_')&&S.transactions.find(t=>t.id===b.txId);   // v7: khoản của cậu đem ra chia thì bỏ chia là trở lại đủ số tiền cũ
    ask('Xoá hoá đơn <b>'+esc(b.title)+'</b>?'+(own?`<br><small>Khoản chi trong sổ trở lại đủ ${fmt(b.total)}.</small>`:b.txId?'<br><small>Khoản chi phần của cậu cũng sẽ bị xoá.</small>':''),'Xoá',()=>{if(own)put('transactions',{...own,amount:b.total,note:b.title});else if(b.txId)drop('transactions',b.txId);drop('bills',b.id);stack.splice(-2,2);showSheet();render()})},
  themeOpen:themeSheet,
  profile:profileSheet,help:helpSheet,palette:paletteSheet,
  prE(el){const s=top();s.pick(el.dataset.e);showSheet()},
  prSave(){const s=top();PROF={name:$('#prN').value.trim()||'Cậu',emoji:s.pick()};LS.set('ct_profile',PROF);popSheet();render();toast('Đã lưu hồ sơ')},
  palCopy(el){const i=+el.dataset.i,hex=palDraft[i],tt=document.querySelector('.u66-tt');try{navigator.clipboard&&navigator.clipboard.writeText(hex).catch(()=>{})}catch(e){}tt.textContent='Đã chép '+hex;tt.classList.remove('is-on');void tt.offsetWidth;tt.classList.add('is-on');clearTimeout(tt._t);tt._t=setTimeout(()=>tt.classList.remove('is-on'),1400)},
  palLock(el){const i=+el.dataset.i;palLock[i]=!palLock[i];palPaint(i)},
  palShuffle:palShuffle,
  palPre(el){const p=PALPRE[+el.dataset.i][1];p.forEach((c,i)=>{palDraft[i]=c.toUpperCase();palPaint(i)});$$('.palpre button').forEach(b=>b.classList.toggle('on',b===el));const one=$('#palOne');if(one)one.value=palDraft[2].toLowerCase()},
  palApply(){PAL=palDraft.slice();LS.set('ct_pal',PAL);applyPalette(PAL);closeSheet();render();toast('Đã đổi bảng màu app 🎨')},
  palReset(){PAL=null;LS.del('ct_pal');applyPalette(null);palLock=[false,false,false,false,false];closeSheet();render();toast('Đã về màu mặc định')},
  railTg(){rail=!rail;LS.set('ct_rail',rail);const r=document.querySelector('.u17'),tg=document.querySelector('.u17-tg');document.body.style.setProperty('--sw',rail?'64px':'224px');if(r)r.classList.toggle('is-rail',rail);if(tg){tg.setAttribute('aria-expanded',String(!rail));tg.setAttribute('aria-label',rail?'Mở rộng thanh bên':'Thu gọn thanh bên')}},
  layout(){layTab=ui.tab==='stats'?'stats':'home';layoutSheet()},
  layTab(el){layTab=el.dataset.t;showSheet()},
  layMv(el){const ord=lay(layTab,true),k=el.dataset.k,i=ord.indexOf(k),j=i+(+el.dataset.d);if(j<0||j>=ord.length)return;[ord[i],ord[j]]=[ord[j],ord[i]];LAYC[layTab]={...(LAYC[layTab]||{}),order:ord};saveLay();showSheet()},
  layHide(el){const c=LAYC[layTab]={...(LAYC[layTab]||{})},h=new Set(c.hide||[]),k=el.dataset.k;h.has(k)?h.delete(k):h.add(k);c.hide=[...h];saveLay();showSheet()},
  layOpt(el){const k=el.dataset.k;LAYC[k]=!layOpt(k);saveLay();showSheet()},
  layReset(){LAYC={};saveLay();showSheet();toast('Đã khôi phục giao diện mặc định')},
  theme(el){themePref=el.dataset.k;LS.set('ct_theme',themePref);applySeason();updateBunny();refreshSheet();render()},
  chatClear(){ask('Xoá toàn bộ lịch sử chat với Bông?','Xoá',()=>{chat=[];saveChat();closeSheet();toast('Đã xoá lịch sử chat')})},
  rcPick(){$('#rcpt').click()},
  rcView(el){viewReceipt(el.dataset.id)},
  rcRemove(){F.receipt='';rcRender()},
});

function wrapBanner(){const pm=addMonth(ymOf(today()),-1);if(!spent(pm)||LS.get('ct_wrapseen','')===pm)return '';return `<button class="wrapcta" data-act="wrap" data-m="${pm}"><i>🎁</i><div><b>Wrapped tháng ${Number(pm.slice(5))}</b><span>Xem lại tháng trước của cậu</span></div></button>`}
Object.assign(A,{
  goalTab(el,e){e&&e.preventDefault();closeSheet();ui.tab='debt';ui.dtab='goal';render();scrollTo({top:0})},
  goalView(el){goalView(el.dataset.id)},
  goalEdit(el){goalEdit(el.dataset.id?S.goals.find(x=>x.id===el.dataset.id):null)},
  goC(el){u41SetColor(+el.dataset.i,true)},
  goPin(el){const s=top();if(!s||!s.x)return;s.x.pinned=!s.x.pinned;el.setAttribute('aria-pressed',String(s.x.pinned));el.classList.remove('is-burst');if(s.x.pinned&&!RM()){void el.offsetWidth;el.classList.add('is-burst')}},
  goSave(){const s=top();s.sync();const x=s.x;if(!x.name)return toast('Đặt tên cho hũ');if(!(x.target>0))return toast('Nhập số tiền mục tiêu, ví dụ 5tr');
    const btn=document.querySelector('.u41-add');if(btn){if(btn.classList.contains('is-ok'))return;btn.classList.add('is-ok')}
    setTimeout(()=>{put('goals',{...x,id:x.id||uid(),createdAt:x.createdAt||Date.now()});popSheet();render();toast(x.pinned?'Đã lưu, hũ được ghim lên trang chủ':'Đã lưu hũ 🫙')},RM()?250:700)},
  goalDel(el){const id=el.dataset.id;ask('Xoá hũ này và toàn bộ lịch sử bỏ tiền?','Xoá',()=>{S.saves.filter(x=>x.goalId===id).forEach(x=>drop('saves',x.id));drop('goals',id);closeSheet();render();toast('Đã xoá hũ')})},
  saveQuick(el){const g=S.goals.find(x=>x.id===el.dataset.id);if(!g)return;const v=+el.dataset.v,wid=saveWal(),wn=(S.wallets.find(x=>x.id===wid)||{}).name,done=addSave(g,v,'',wid);refreshSheet();render();if(!done)toast('Đã bỏ '+fmtS(v)+' vào hũ 🫙'+(wn?' · lấy từ '+wn:''))},
  saveAdd(el){saveAddSheet(el.dataset.id,el.dataset.w==='1')},
  svSave(el){const g=S.goals.find(x=>x.id===el.dataset.id),a=parseMoney($('#svA').value),w=el.dataset.w==='1';if(!g)return;if(!(a>0))return toast('Số tiền chưa đúng');
    if(w&&a>savedOf(g))return toast('Trong hũ chỉ còn '+fmt(savedOf(g)));
    LS.set('ct_savewal',$('#svW').value);const done=addSave(g,w?-a:a,$('#svN').value.trim(),$('#svW').value);popSheet();render();if(!done)toast(w?'Đã rút '+fmtS(a):'Đã bỏ '+fmtS(a)+' vào hũ 🫙')},
  saveDel(el){const x=S.saves.find(s=>s.id===el.dataset.id);if(!x)return;ask(`Xoá lần ${x.amount<0?'rút':'bỏ'} ${fmt(Math.abs(x.amount))}?`,'Xoá',()=>{drop('saves',x.id);popSheet();render()})},
  wrap(el){openWrap(el.dataset.m||ui.month)},
  wrapGo(el){if(!WR)return;if(el.dataset.i!=null)WR.i=+el.dataset.i;else WR.i=Math.max(0,Math.min(WR.slides.length-1,WR.i+(+el.dataset.d)));drawWrap()},
  wrapClose(){if(WR)clearTimeout(WR.t);WR=null;const o=$('#wrap');if(o){o.className='';o.innerHTML=''}if(ui.tab==='home')render()},
  async wrapShare(){if(!WR)return;clearTimeout(WR.t);const o=$('#wrap'),s=o.querySelector('.wslide');s.innerHTML='<p>⏳ Đang vẽ ảnh…</p>';
    try{const url=await wrapImage();WR.img=url;const canShare=!!(navigator.canShare&&window.File);
      s.innerHTML=`<img class="wimg" src="${url}" alt="Wrapped"><p class="wsub" style="margin-top:12px">Nhấn giữ ảnh → Lưu vào Ảnh</p><div class="wbtn">${canShare?'<button data-act="wrapNative">📤 Chia sẻ</button>':''}<button data-act="wrapDl">⬇️ Tải về</button><button data-act="wrapGo" data-i="0">Xem lại</button></div>`}
    catch(e){s.innerHTML='<p>Không vẽ được ảnh: '+esc(e.message||e)+'</p>'}},
  async wrapNative(){try{const b=await (await fetch(WR.img)).blob(),f=new File([b],'wrapped-'+WR.d.m+'.png',{type:'image/png'});if(navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Wrapped của tui'});else A.wrapDl()}catch(e){if(e&&e.name!=='AbortError')A.wrapDl()}},
  wrapDl(){try{const a=document.createElement('a');a.href=WR.img;a.download='wrapped-'+WR.d.m+'.png';document.body.appendChild(a);a.click();a.remove()}catch(e){toast('Nhấn giữ ảnh để lưu')}},
  units:unitsSheet,
  unAdd(){const s=top();s.sync();s.L.push({e:'💰',n:'',p:0});showSheet()},
  unDel(el){const s=top();s.sync();s.L.splice(+el.dataset.i,1);showSheet()},
  unSave(){const s=top();s.sync();UNITS=s.L.filter(u=>u.n&&u.p>0);LS.set('ct_units',UNITS);popSheet();render();toast('Đã lưu đơn vị quy đổi')},
  unReset(){UNITS=UNITDEF.map(u=>({...u}));LS.set('ct_units',UNITS);popSheet();render();toast('Đã dùng đơn vị mặc định')},
});

Object.assign(A,{
  walQuick(el){walQuick(el.dataset.id)},
  wmDel(el){const m=S.moves.find(x=>x.id===el.dataset.id);if(!m)return;ask('Xoá dòng này? Số dư ví sẽ quay lại như trước khi ghi.','Xoá',()=>{drop('moves',m.id);snd('del');popSheet();render()})},
  wqMode(el){const s=top();s.q.mode=el.dataset.m;s.q.rec=false;showSheet()},
  wqRec(el){const s=top(),v=$('#wqA').value;s.q.rec=!s.q.rec;showSheet();$('#wqA').value=v;$('#wqA').dispatchEvent(new Event('input'))},
  wqSave(el){const s=top(),q=s.q,w=S.wallets.find(x=>x.id===el.dataset.id);if(!w)return;const a=parseMoney($('#wqA').value);
    if(isNaN(a)||(q.mode!=='set'&&!(a>0)))return toast('Số tiền chưa đúng, thử 500k hoặc 1,5tr');
    if(q.mode==='in'||q.mode==='out'){if(q.rec){const row={id:uid(),date:today(),type:q.mode==='in'?'income':'expense',amount:a,categoryId:$('#wqC').value,walletId:w.id,note:q.mode==='in'?'Nạp tiền vào ví':'Rút tiền khỏi ví',recurringId:'',receipt:'',createdAt:Date.now()};put('transactions',row);if(row.type==='expense')setTimeout(()=>checkBudget(row),1500)}
      else put('moves',{id:uid(),date:today(),kind:q.mode,fromId:q.mode==='out'?w.id:'',toId:q.mode==='in'?w.id:'',amount:a,note:'',createdAt:Date.now()});toast((q.mode==='in'?'Đã nạp ':'Đã rút ')+fmt(a)+(q.mode==='in'?' vào ':' khỏi ')+w.name)}
    else if(q.mode==='move'){const to=S.wallets.find(x=>x.id===$('#wqTo').value);if(!to)return toast('Chưa có ví nào khác để chuyển');put('moves',{id:uid(),date:today(),kind:'move',fromId:w.id,toId:to.id,amount:a,note:'',createdAt:Date.now()});toast('Đã chuyển '+fmt(a)+' sang '+to.name)}
    else{const diff=a-balance(w);if(!diff){closeSheet();return toast('Số dư đã đúng rồi')}put('moves',{id:uid(),date:today(),kind:'adjust',fromId:'',toId:w.id,amount:diff,note:'',createdAt:Date.now()});toast('Đã chỉnh số dư '+w.name+' thành '+fmt(a))}
    closeSheet();render()},
  modeTg(){setMode(isDark()?'light':'dark')},
  modeAuto(el,e){e&&e.stopPropagation();setMode('auto')},
  modeMenu(){setMode(isDark()?'light':'dark');setTimeout(render,320)},
  edDone(){EDIT=null;render();toast('Đã lưu bố cục ✓')},
  edHide(el){const tab=el.closest('.secs').dataset.tab,c=LAYC[tab]={...(LAYC[tab]||{})},h=new Set(c.hide||[]);h.add(el.dataset.k);c.hide=[...h];c.order=[...document.querySelectorAll('.secs .sec')].map(s=>s.dataset.sec);LS.set('ct_layout',LAYC);render()},
  edShow(el){const tab=el.closest('.secs').dataset.tab,c=LAYC[tab]={...(LAYC[tab]||{})};c.hide=(c.hide||[]).filter(k=>k!==el.dataset.k);c.order=[...document.querySelectorAll('.secs .sec')].map(s=>s.dataset.sec);LS.set('ct_layout',LAYC);render()},
  ceK(el){window.cePick=el.dataset.k;$$('.kwpick button').forEach(b=>b.classList.toggle('on',b===el));const e=$('#ceE');if(e)e.value=''},
  cuteTg(){cuteIco=!cuteIco;LS.set('ct_cute',cuteIco);render();toast(cuteIco?'Đã bật icon dễ thương':'Đã chuyển về emoji')},
  kwfxTg(){kwFx=!kwFx;LS.set('ct_kwfx',kwFx);kwApply();render();toast(kwFx?'Đã bật hiệu ứng icon':'Đã tắt hiệu ứng icon')},
  noicoTg(){noico=!noico;LS.set('ct_noico',noico);document.body.classList.toggle('noico',noico);render();toast(noico?'Đã ẩn icon trước chữ':'Đã hiện icon trước chữ')},
});

/* ===== 20-streak.js ===== */
/* ---------- chuỗi lửa đổi màu theo mốc ---------- */
const FTIER=[[0,'Chưa có lửa','#d4d4e0','#a6a6ba'],[1,'Lửa cam','#ffc15a','#ff5f2e'],[30,'Lửa hồng','#ffa3d1','#ff3d7f'],[100,'Lửa tím','#d3b0ff','#7b4dff'],[200,'Lửa xanh','#9fdcff','#2f7bff'],[300,'Lửa ngọc','#9af7dc','#0fa596'],[365,'Lửa vàng','#fff3a0','#ff9d00'],[500,'Lửa cầu vồng','rb','rb']];
const ftier=n=>{let k=0;FTIER.forEach((x,i)=>{if(n>=x[0])k=i});return k};
function flameSVG(n,sz=44){const k=ftier(n),t=FTIER[k],id='fl'+uid(),rb=t[2]==='rb';
  const st=rb?'<stop offset="0" stop-color="#3ee0b0"/><stop offset=".35" stop-color="#7b8bff"/><stop offset=".7" stop-color="#ff6fb1"/><stop offset="1" stop-color="#ffe14d"/>':`<stop offset="0" stop-color="${t[3]}"/><stop offset="1" stop-color="${t[2]}"/>`;
  return `<svg class="flame t${k} ${n?'on':''}" viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true" style="--fc:${rb?'#ff6fb1':t[3]}"><defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0">${st}</linearGradient></defs><g class="fl-o"><path d="M32 3c4 10 17 16 17 33a17 17 0 0 1-34 0c0-8 4-14 8-18 0 6 3 10 6 10-2-10 0-18 3-25z" fill="url(#${id})"/></g><g class="fl-i"><path d="M32 30c3 5 9 8 9 15a9 9 0 0 1-18 0c0-4 2-7 4-9 0 3 1.6 4.6 3.2 4.6-1-4 0-7.6 1.8-10.6z" fill="#fff" opacity=".78"/></g></svg>`}
/* 7 chấm: tuần gần đây ngày nào có vào app */
const flameWeek=st=>`<span class="fwk" aria-hidden="true">${st.wk.map(([d,on])=>`<i class="${on?'on':''} ${d===today()?'td':''}"><u></u>${WD[new Date(d+'T00:00:00').getDay()]}</i>`).join('')}</span>`;
function flameRow(n){return `<div class="frow">${FTIER.slice(1).map(t=>`<div class="${n>=t[0]?'got':''}">${flameSVG(n>=t[0]?t[0]:0,30)}<small>${t[0]}</small></div>`).join('')}</div>`}
function streakMini(){const st=streakInfo(),act=S.challenges.filter(c=>chInfo(c).st==='active');
  return `<button class="card streak" style="display:block;width:100%;text-align:left" data-act="chTab"><div class="sk"><span class="sk1">${flameSVG(st.cur,46)}</span><div><b class="num">Chuỗi ${st.cur} ngày</b>${flameWeek(st)}${act.length?`<span>${act.length} thử thách đang chạy</span>`:''}</div><small>Huy hiệu<br><b class="num">${earned().length}/${BADGES.length}</b></small></div></button>`}
Object.assign(A,{
  chTab(){closeSheet();ui.tab='debt';ui.dtab='ch';EDIT=null;render();scrollTo({top:0})},
  chNew(el){chNewSheet(+el.dataset.i)},
  chCustom(){const cid=$('#chC').value,kw=$('#chK').value.trim(),d=+$('#chD').value,c=cat(cid);put('challenges',{id:uid(),type:'nospend',start:today(),days:d,catId:cid,keyword:cid?'':kw,title:`${d} ngày không ${cid?c.name.toLowerCase():kw?'"'+kw+'"':'tiêu gì'}`,emoji:cid?catEmo(c):'🎯',status:'active',createdAt:Date.now()});closeSheet();render();toast('Bắt đầu thử thách 💪')},
  w52Go(el){const u=+el.dataset.v,g={id:uid(),name:'52 tuần tiết kiệm',emoji:'📅',target:u*W52,deadline:addDays(today(),52*7),color:3,pinned:false,createdAt:Date.now()};put('goals',g);put('challenges',{id:uid(),type:'w52',title:'52 tuần · '+fmtS(u)+'/tuần',emoji:'📅',start:today(),unit:u,goalId:g.id,status:'active',createdAt:Date.now()});closeSheet();render();toast('Đã tạo hũ "52 tuần tiết kiệm" 📅')},
  chPay(el){const c=S.challenges.find(x=>x.id===el.dataset.id);if(!c)return;const f=chInfo(c);if(!f.goal)return;const v=f.behind>0?Math.min(f.behind,f.thisWeek):f.thisWeek;addSave(f.goal,v,'Thử thách 52 tuần · tuần '+f.week,saveWal());render();toast('Đã bỏ '+fmtS(v)+' vào hũ 📅')},
  chRestart(el){const c=S.challenges.find(x=>x.id===el.dataset.id);if(!c)return;put('challenges',{...c,start:today()});render();toast('Làm lại từ hôm nay, cố lên! 💪')},
  chDel(el){const c=S.challenges.find(x=>x.id===el.dataset.id);if(!c)return;ask('Bỏ thử thách <b>'+esc(c.title)+'</b>?'+(c.type==='w52'?'<br><small>Hũ và tiền đã bỏ vào vẫn giữ nguyên.</small>':''),'Bỏ',()=>{drop('challenges',c.id);closeSheet();render()})},
  wardrobe:wardrobeSheet,
  wear(el){WEAR=el.dataset.k;LS.set('ct_wear',WEAR);lastMood='';updateBunny();refreshSheet();render();toast(WEAR?'Bông đang mặc '+OUTFITS.find(o=>o[0]===WEAR)[2]:'Bông mặc đồ theo mùa')},
  wearLock(el){const o=OUTFITS.find(x=>x[0]===el.dataset.k),b=BADGES.find(x=>x[0]===o[3]);toast('🔒 Mở khoá khi đạt huy hiệu "'+b[2]+'": '+b[3])},
  hcell(el){const i=$('#hinfo');if(i)i.textContent=el.dataset.v},
  worthSel(el){drawWorth(+el.dataset.i)},
  remind:remindSheet,
  rmTg(el){const s=top();s.R.on=!s.R.on;el.classList.toggle('on',s.R.on)},
  async rmSave(el){const s=top(),R=s.R;el.disabled=true;el.textContent='Đang lưu…';try{const r=await api({action:'remind',op:'set',on:R.on,hour:+$('#rmH').value,appUrl:GAS?'':location.href.split('#')[0]});if(!r.ok)throw new Error(r.error);closeSheet();toast(R.on?'Bông sẽ nhắc lúc '+$('#rmH')?.value+':00 nếu hôm đó chưa ghi 📧':'Đã tắt nhắc nhở')}catch(e){el.disabled=false;el.textContent='Lưu';toast(errText(e.message))}},
  async rmTest(el){el.disabled=true;el.textContent='Đang gửi…';try{const r=await api({action:'remind',op:'test',appUrl:GAS?'':location.href.split('#')[0]});if(!r.ok)throw new Error(r.error);toast('Đã gửi email thử tới '+(r.email||'cậu')+' 📬')}catch(e){toast(errText(e.message))}el.disabled=false;el.textContent='Gửi thử email ngay'},
});

document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const f=A[el.dataset.act];if(f)f(el,e)});
document.addEventListener('keydown',e=>{if(document.body.classList.contains('gated')&&['unlock','new','confirm','old'].includes(G.step)){if(/^[0-9]$/.test(e.key))pinKey(e.key);else if(e.key==='Backspace')pinKey('del');else if(e.key==='Enter')pinOk()}if(e.key==='Escape'&&stack.length)popSheet()});

/* ===== 21-sync-scene.js ===== */
/* ---------- v3.1: cảnh Bông khi đồng bộ (thay cho icon xoay) ---------- */
const SKCLOUD='<svg viewBox="0 0 120 60"><path d="M28 54h66a22 22 0 0 0 1-44 28 28 0 0 0-52-4 20 20 0 0 0-15 48z" fill="#fff"/></svg>';
const SKSHEET='<svg viewBox="0 0 40 46"><rect x="3" y="3" width="34" height="40" rx="6" fill="#fff" stroke="#9fc0ff" stroke-width="3"/><rect x="3" y="3" width="34" height="11" rx="6" fill="#b5cdff"/><path d="M9 21h22M9 28h22M9 35h22M18 16v24" stroke="#c9dbff" stroke-width="2.4"/></svg>';
const SKMAIL='<svg viewBox="0 0 30 22"><rect x="1.5" y="1.5" width="27" height="19" rx="4" fill="#fff" stroke="#ff9db8" stroke-width="2.4"/><path d="M3 4l12 9 12-9" stroke="#ff9db8" stroke-width="2.4" fill="none" stroke-linejoin="round"/><circle cx="15" cy="14" r="3" fill="#ffc94d"/></svg>';
const SKHEART='<svg viewBox="-10 -10 20 20"><path d="M0 7C-9 1 -8 -7 -2.6 -7C-1 -7 0 -6 0 -4.5C0 -6 1 -7 2.6 -7C8 -7 9 1 0 7Z" fill="#ff8fb1"/></svg>';
const SKUMB='<svg viewBox="0 0 100 70"><path d="M8 40a42 34 0 0 1 84 0q-7-6-14 0q-7-6-14 0q-7-6-14 0q-7-6-14 0q-7-6-14 0q-7-6-14 0z" fill="#ffb3c7" stroke="#ff8fb1" stroke-width="2"/><path d="M50 6v4" stroke="#ff8fb1" stroke-width="3" stroke-linecap="round"/><path d="M50 40v22q0 6-6 6" stroke="#8a6a7a" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>';
const SKRAIN='<svg viewBox="0 0 120 60"><path d="M28 50h66a20 20 0 0 0 1-40 26 26 0 0 0-49-4 18 18 0 0 0-18 44z" fill="#c3c9e6"/></svg>';
const SKPHONE='<svg viewBox="0 0 30 46"><rect x="2" y="2" width="26" height="42" rx="7" fill="#c9b5ff" stroke="#9f86e8" stroke-width="2.4"/><rect x="6" y="8" width="18" height="26" rx="3" fill="#fff"/><path d="M11 21l3 3 6-7" stroke="#4fcf95" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SKCLOCK='<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12.5" fill="#fff" stroke="#ffc94d" stroke-width="3"/><path class="sk-hand" d="M15 15V7" stroke="#5a3b30" stroke-width="2.6" stroke-linecap="round"/><path d="M15 15l5 3" stroke="#5a3b30" stroke-width="2.6" stroke-linecap="round"/></svg>';
const SKCHECK='<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#4fcf95"/><path d="M9 15.5l4 4 8-9" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function syncText(st){const n=qWait();return({idle:['Chưa kết nối Google lần này',n?n+' thay đổi đang chờ. Chạm Đồng bộ để gửi lên và lấy bản mới nhất':'Dữ liệu trên máy đã sẵn sàng. Chạm Đồng bộ để lấy bản mới nhất từ Google'],busy:['Đang đồng bộ','Bông đang mang dữ liệu lên mây'],ok:['Đã đồng bộ','Mọi thứ đã nằm gọn trên Google Sheets'],pending:['Đang chờ gửi',n+' thay đổi sẽ được gửi ngay'],err:['Chưa đồng bộ được','Bông gặp chút trục trặc, xem cách xử lý bên dưới'],off:['Đang mất mạng','Cứ ghi bình thường, có mạng Bông gửi lên sau'],local:['Chỉ lưu trên máy','Dữ liệu nằm trên máy này']}[st]||['Đồng bộ',''])}
function syncScene(st,compact){const ss=season(),mood={idle:'normal',busy:'happy',ok:'happy',pending:'normal',err:'worried',off:'happy',local:'normal'}[st]||'normal',t=syncText(st);
  const papers=st==='busy'?[0,1,2].map(i=>`<i class="sk-fly" style="animation-delay:${i*.55}s">${SKMAIL}</i>`).join(''):'';
  const hearts=st==='ok'?[0,1,2].map(i=>`<i class="sk-heart" style="left:${30+i*9}%;animation-delay:${i*.8}s">${SKHEART}</i>`).join(''):'';
  const drops=st==='err'?Array.from({length:9},(_,i)=>`<i class="sk-drop" style="left:${16+i*3.6}%;animation-delay:${(i*.17).toFixed(2)}s"></i>`).join(''):'';
  const stars=st==='off'?Array.from({length:8},(_,i)=>`<i class="sk-star" style="left:${8+i*11}%;top:${10+(i*37)%40}%;animation-delay:${(i*.3).toFixed(1)}s"></i>`).join('')+'<i class="sk-moon"></i>':'';
  const prop={busy:`<i class="sk-p sk-mail">${SKMAIL}</i>`,pending:`<i class="sk-p sk-stack">${SKMAIL}${SKMAIL}${SKMAIL}</i><i class="sk-clock">${SKCLOCK}</i>`,err:`<i class="sk-umb">${SKUMB}</i>`,off:'<i class="sk-z">z</i><i class="sk-z">z</i><i class="sk-z">Z</i>',local:`<i class="sk-p sk-phone">${SKPHONE}</i>`,idle:`<i class="sk-p sk-phone">${SKPHONE}</i>`}[st]||'';
  const target=st==='busy'||st==='ok'||st==='pending'?`<div class="sk-tg">${SKCLOUD}<i class="sk-sheet">${SKSHEET}</i>${st==='ok'?`<i class="sk-ok">${SKCHECK}</i>`:''}</div>`:'';
  return `<div class="sysc s-${st} ${compact?'sm':''}" id="sysc" role="img" aria-label="${esc(t[0]+'. '+t[1])}"><div class="sk-sky">
    <i class="sk-cl c1">${SKCLOUD}</i><i class="sk-cl c2">${SKCLOUD}</i><i class="sk-cl c3">${SKCLOUD}</i>${stars}${target}${papers}${hearts}
    ${st==='err'?`<i class="sk-rain">${SKRAIN}</i>${drops}`:''}
    <div class="sk-bun">${bunnySVG(mood,ss)}${prop}</div><i class="sk-ground"></i></div>
    ${compact?'':`<div class="sk-txt"><b>${t[0]}</b><span>${esc(t[1])}</span></div>`}</div>`}
function syncSceneUpdate(){const e=$('#sysc');if(!e)return;const st=e.classList.contains('s-'+status);if(st)return;const tmp=document.createElement('div');tmp.innerHTML=syncScene(status,e.classList.contains('sm'));e.replaceWith(tmp.firstElementChild)}

/* ===== 22-season-art.js ===== */
/* ---------- v3.1: phong cảnh theo mùa (cuối trang, hai góc, thẻ tổng chi) ----------
 * Mọi hình vẽ đều là SVG, gốc toạ độ (x,y) là chân đồ vật, k là tỉ lệ.
 * Đặt ở chỗ không che nội dung: dải cuối mỗi trang và hai góc dưới (nằm sau các thẻ).
 */
const G_=(x,y,k,body,cls='')=>`<g transform="translate(${x} ${y}) scale(${k})"${cls?` class="${cls}"`:''}>${body}</g>`;
const SA={
  pine:(x,y,k,o={})=>{const g=o.dark?'#2f7d58':'#3e9d6f',g2=o.dark?'#276b4b':'#348a61',snow=o.snow!==false;
    const tier=(w,ty,h)=>`<path d="M${-w} ${ty}L0 ${ty-h}L${w} ${ty}Z" fill="${g}"/><path d="M0 ${ty-h}L${w} ${ty}H${w*.2}Z" fill="${g2}"/>${snow?`<path d="M${-w*.62} ${ty-h*.38}Q${-w*.3} ${ty-h*.28} 0 ${ty-h*.42}Q${w*.3} ${ty-h*.28} ${w*.62} ${ty-h*.38}L${w*.35} ${ty-h*.62}L0 ${ty-h*.98}L${-w*.35} ${ty-h*.62}Z" fill="#fff" opacity=".92"/>`:''}`;
    const orn=o.orn?[[-9,-20,'#ff6b8a'],[8,-27,'#ffd24a'],[-5,-36,'#7fb0ff'],[11,-14,'#ffd24a'],[-13,-11,'#7fb0ff'],[3,-46,'#ff6b8a']].map(([a,b,c],i)=>`<circle cx="${a}" cy="${b}" r="2.6" fill="${c}"/>`).join(''):'';
    const star=o.star?`<path d="M0 -66l2.4 5 5.4.6-4 3.7 1.1 5.3L0 -54l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z" fill="#ffd24a"/>`:'';
    return G_(x,y,k,`<rect x="-3.5" y="-8" width="7" height="9" rx="1.5" fill="#8a5a3c"/>${tier(20,-6,22)}${tier(16,-20,22)}${tier(11,-34,22)}${orn}${star}`)},
  snowman:(x,y,k)=>G_(x,y,k,`<ellipse cx="0" cy="-1" rx="20" ry="3" fill="rgba(90,110,170,.15)"/><circle cy="-17" r="17" fill="#fff" stroke="#dbe5ff" stroke-width="1.6"/><circle cy="-42" r="12.5" fill="#fff" stroke="#dbe5ff" stroke-width="1.6"/><circle cy="-62" r="10" fill="#fff" stroke="#dbe5ff" stroke-width="1.6"/>
    <path d="M-12 -51q12 6 24 0v4q-12 6-24 0z" fill="#ff6b8a"/><path d="M6 -48l4 12 5-2-3-11z" fill="#ff6b8a"/>
    <g><path d="M11 -44l15-12M22 -53l4-5M22 -53l6-1" stroke="#8a5a3c" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><path d="M-11 -44l-14-6M-20 -48l-3-5" stroke="#8a5a3c" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <circle cx="-3.5" cy="-64" r="1.6" fill="#3a3f6b"/><circle cx="3.5" cy="-64" r="1.6" fill="#3a3f6b"/><path d="M0 -61l9 2-9 1.6z" fill="#ff9a3d"/><path d="M-3 -57q3 2 6 0" stroke="#3a3f6b" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <circle cy="-40" r="1.5" fill="#3a3f6b"/><circle cy="-33" r="1.5" fill="#3a3f6b"/>
    <path d="M-11 -70h22l-2-3h-18z" fill="#3a3f6b"/><rect x="-7" y="-84" width="14" height="13" rx="2" fill="#3a3f6b"/><rect x="-7" y="-75" width="14" height="3" fill="#ff6b8a"/>`),
  gift:(x,y,w,h,c,r)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${-w/2-1.5}" y="${-h-4}" width="${w+3}" height="6" rx="1.5" fill="${c}" opacity=".85"/><rect x="-2.2" y="${-h-4}" width="4.4" height="${h+4}" fill="${r}"/><path d="M0 ${-h-4}c-5-7-12-5-9 0zM0 ${-h-4}c5-7 12-5 9 0z" fill="${r}"/></g>`,
  cabin:(x,y,k)=>G_(x,y,k,`<rect x="13" y="-62" width="8" height="18" fill="#a0675a"/><g><circle cx="17" cy="-68" r="4" fill="#fff" opacity=".8"/><circle cx="20" cy="-76" r="5" fill="#fff" opacity=".6"/><circle cx="16" cy="-86" r="6" fill="#fff" opacity=".4"/></g>
    <rect x="-26" y="-34" width="52" height="34" rx="2" fill="#c98b5e"/><path d="M-26 -27h52M-26 -20h52M-26 -13h52M-26 -6h52" stroke="#b07548" stroke-width="1.2"/>
    <path d="M-33 -32L0 -56L33 -32Z" fill="#9b5f4b"/><path d="M-35 -31Q-20 -37 0 -57Q20 -37 35 -31Q30 -26 24 -30Q16 -25 8 -30Q0 -25 -8 -30Q-16 -25 -24 -30Q-30 -26 -35 -31Z" fill="#fff"/>
    <rect x="-18" y="-25" width="12" height="11" rx="1.5" fill="#ffe08a"/><path d="M-12 -25v11M-18 -19.5h12" stroke="#c98b5e" stroke-width="1.4"/>
    <rect x="5" y="-22" width="12" height="22" rx="1.5" fill="#8a5a3c"/><circle cx="14" cy="-11" r="1.2" fill="#ffd24a"/><circle cx="11" cy="-30" r="4" fill="none" stroke="#3e9d6f" stroke-width="2.6"/><circle cx="11" cy="-26" r="1.4" fill="#ff6b8a"/>`),
  cane:(x,y,k)=>G_(x,y,k,`<path d="M0 0V-30a7 7 0 0 1 14 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 0V-30a7 7 0 0 1 14 0" stroke="#ff5d7a" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="4 5"/>`),
  sled:(x,y,k)=>G_(x,y,k,`<path d="M-24 -2h40q8 0 8-8" stroke="#8a5a3c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-16 -2v-6M8 -2v-6" stroke="#8a5a3c" stroke-width="2.4"/><rect x="-22" y="-14" width="34" height="6" rx="2" fill="#ff6b8a"/>`),
  stocking:(x,y,k,c)=>G_(x,y,k,`<path d="M0 0v6" stroke="#c9a46a" stroke-width="1.4"/><path d="M-6 6h12v16q0 4 4 6l6 3q4 3 0 8q-3 3-8 1l-12-6q-4-2-4-7z" fill="${c}"/><rect x="-7" y="5" width="14" height="6" rx="2.5" fill="#fff"/><path d="M-3 18l2 2M2 24l2 2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`),
  bell:(x,y,k)=>G_(x,y,k,`<path d="M0 0v4" stroke="#c9a46a" stroke-width="1.4"/><path d="M-8 18q0-12 8-14q8 2 8 14l2 3h-20z" fill="#ffd24a" stroke="#e0a72e" stroke-width="1.2"/><circle cy="22.5" r="2.4" fill="#e0a72e"/><path d="M-5 4q-5-4-1-6q3 0 6 4q3-4 6-4q4 2-1 6z" fill="#e94b5f"/>`),
  holly:(x,y,k)=>G_(x,y,k,`<path d="M0 0q-10-2-14-9q6 1 8-3q2 6 6 12z" fill="#3e9d6f"/><path d="M0 0q10-2 14-9q-6 1-8-3q-2 6-6 12z" fill="#348a61"/><circle cx="-2" cy="-1" r="2.6" fill="#e94b5f"/><circle cx="2.5" cy="0" r="2.6" fill="#ff6b8a"/>`),
  lantern:(x,y,k,len=18)=>G_(x,y,k,`<path d="M0 0v${len}" stroke="#c9a46a" stroke-width="1.4"/><rect x="-5" y="${len-2}" width="10" height="4" rx="1.5" fill="#ffd24a"/><ellipse cy="${len+13}" rx="12" ry="12" fill="#ef4a5f"/><path d="M0 ${len+1}v24M-6 ${len+4}q6 9 0 18M6 ${len+4}q-6 9 0 18" stroke="#ff8a8a" stroke-width="1.2" fill="none"/><rect x="-5" y="${len+24}" width="10" height="4" rx="1.5" fill="#ffd24a"/><path d="M0 ${len+28}v9M-2 ${len+28}l-2 8M2 ${len+28}l2 8" stroke="#ffd24a" stroke-width="1.4"/>`),
  potTree:(x,y,k,c,m)=>G_(x,y,k,`<path d="M-14 0h28l3-16h-34z" fill="#c9683f"/><rect x="-18" y="-19" width="36" height="5" rx="2" fill="#e07a4a"/><path d="M0 -18V-46M0 -32Q-12 -40 -22 -50M0 -38Q10 -46 20 -58M0 -46Q-4 -56 -2 -66M-12 -42q-4-8 0-14M10 -50q6-6 4-12" stroke="#7a4a33" stroke-width="2.6" fill="none" stroke-linecap="round"/>${[[-22,-50],[20,-58],[-2,-66],[-12,-56],[14,-62],[8,-44],[-8,-38],[-16,-46],[4,-56],[16,-48],[-24,-40],[0,-50]].map(([a,b],i)=>`<g transform="translate(${a} ${b}) scale(.42)">${[0,72,144,216,288].map(r=>`<ellipse rx="5" ry="7.5" transform="rotate(${r}) translate(0 -6.5)" fill="${c}"/>`).join('')}<circle r="3" fill="${m}"/></g>`).join('')}<path d="M-6 -10h12" stroke="#ffd24a" stroke-width="2"/>`),
  firecracker:(x,y,k)=>G_(x,y,k,`<path d="M0 0v6" stroke="#c9a46a" stroke-width="1.2"/>${[0,1,2,3,4].map(i=>`<rect x="${i%2?-1:-7}" y="${8+i*8}" width="8" height="7" rx="1.5" fill="#ef4a5f"/><rect x="${i%2?-1:-7}" y="${8+i*8}" width="8" height="2" fill="#ffd24a"/>`).join('')}`),
  banhchung:(x,y,k)=>G_(x,y,k,`<rect x="-14" y="-22" width="28" height="22" rx="3" fill="#5f9e4f"/><path d="M-14 -11h28M0 -22v22" stroke="#ef4a5f" stroke-width="2.4"/><path d="M-14 -22l28 22M14 -22l-28 22" stroke="#4d8a3f" stroke-width=".8" opacity=".6"/>`),
  lixi:(x,y,k,r=0)=>G_(x,y,k,`<g transform="rotate(${r})"><rect x="-7" y="-20" width="14" height="20" rx="2" fill="#ef4a5f"/><path d="M-7 -16l7 4 7-4" stroke="#c9283e" stroke-width="1.2" fill="none"/><circle cy="-9" r="3" fill="#ffd24a"/></g>`),
  moon:(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r+10}" fill="#fff6c9" opacity=".25"/><circle r="${r}" fill="#fff3b8"/><circle cx="${-r*.3}" cy="${-r*.2}" r="${r*.16}" fill="#f2e08f" opacity=".7"/><circle cx="${r*.35}" cy="${r*.3}" r="${r*.12}" fill="#f2e08f" opacity=".7"/><path d="M${-r*.15} ${r*.5}q${r*.1}-${r*.35} ${r*.3}-${r*.3}q-${r*.05}-${r*.35} ${r*.08}-${r*.5}q${r*.05} ${r*.2}-${r*.02} ${r*.48}q${r*.18}-${r*.08} ${r*.22} ${r*.12}q${r*.08} ${r*.3}-${r*.2} ${r*.3}z" fill="#e6cf7a" opacity=".8"/></g>`,
  starLantern:(x,y,k,c='#ffd24a')=>G_(x,y,k,`<path d="M0 0V-34" stroke="#8a5a3c" stroke-width="2"/><g transform="translate(0 -46)"><circle r="16" fill="${c}" opacity=".25"/><path d="M0 -14l4 8.6 9.4 1-7 6.4 2 9.4L0 6.6l-8.4 4.8 2-9.4-7-6.4 9.4-1z" fill="${c}" stroke="#ef4a5f" stroke-width="1.4"/><path d="M0 12v8M-2 12l-2 8M2 12l2 8" stroke="#ef4a5f" stroke-width="1.2"/></g>`),
  mooncake:(x,y,k)=>G_(x,y,k,`<ellipse cy="-1" rx="16" ry="3" fill="rgba(120,80,30,.15)"/><path d="M-15 -4v-10a15 6 0 0 1 30 0v10a15 6 0 0 1-30 0z" fill="#d9954a"/><ellipse cy="-14" rx="15" ry="6" fill="#efb565"/><path d="M-6 -14l6-3 6 3-6 3z" fill="none" stroke="#c97f36" stroke-width="1.2"/><circle cy="-14" r="1.6" fill="#c97f36"/>`),
  rabbit:(x,y,k)=>G_(x,y,k,`<ellipse cx="0" cy="-8" rx="10" ry="8" fill="#fff"/><circle cx="6" cy="-17" r="6" fill="#fff"/><ellipse cx="4" cy="-28" rx="2" ry="7" fill="#fff"/><ellipse cx="8" cy="-27" rx="2" ry="6.5" fill="#fff"/><circle cx="8" cy="-18" r="1" fill="#3a3f6b"/><circle cx="-9" cy="-7" r="3" fill="#fff"/>`),
  pumpkin:(x,y,k,face=1)=>G_(x,y,k,`<ellipse cy="-13" rx="17" ry="13" fill="#ff8a3d"/><ellipse cy="-13" rx="7" ry="13" fill="#ff9d55"/><path d="M0 -26q2-7 6-8" stroke="#4f7a3a" stroke-width="3" fill="none" stroke-linecap="round"/>${face?`<path d="M-9 -16l4-4 2 4zM9 -16l-4-4-2 4zM-8 -8q8 6 16 0l-3 1-2-2-3 2-3-2-2 2z" fill="#ffe08a"/>`:''}`),
  ghost:(x,y,k)=>G_(x,y,k,`<path d="M-12 0v-20a12 12 0 0 1 24 0v20l-4-3-4 3-4-3-4 3-4-3z" fill="#fff" opacity=".95"/><circle cx="-4" cy="-19" r="2" fill="#4a3b6b"/><circle cx="4" cy="-19" r="2" fill="#4a3b6b"/><ellipse cy="-13" rx="2.2" ry="2.8" fill="#4a3b6b"/>`),
  haunted:(x,y,k)=>G_(x,y,k,`<path d="M-30 0v-34l-6 0 16-18v-12h6v6l14-14 26 28h-6v44z" fill="#5a4a7e"/><path d="M8 -46l6-14 6 14z" fill="#4a3b6b"/><rect x="-20" y="-30" width="9" height="9" fill="#ffd36e"/><rect x="2" y="-30" width="9" height="9" fill="#ffd36e"/><rect x="-6" y="-16" width="11" height="16" rx="5" fill="#3a2d58"/>`),
  candy:(x,y,k,c)=>G_(x,y,k,`<path d="M-10 -4l-5-4v8zM10 -4l5-4v8z" fill="${c}"/><ellipse cy="-4" rx="9" ry="6" fill="${c}"/><path d="M-4 -9q4 5 0 10M2 -9q4 5 0 10" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>`),
  balloon:(x,y,k,c)=>G_(x,y,k,`<path d="M0 0q-4-14 0-30" stroke="#b9a7c9" stroke-width="1" fill="none"/><g transform="translate(0 -42)"><path d="M0 12C-15 3 -14 -10 -6 -11C-3 -11 0 -9 0 -6C0 -9 3 -11 6 -11C14 -10 15 3 0 12Z" fill="${c}"/><ellipse cx="-5" cy="-6" rx="2.6" ry="1.6" fill="#fff" opacity=".6"/></g>`),
  rose:(x,y,k,c)=>G_(x,y,k,`<path d="M0 0v-26" stroke="#4f9a5a" stroke-width="2"/><path d="M0 -12q-7-4-10 0q5 3 10 0z" fill="#5fb06a"/><circle cy="-30" r="6.5" fill="${c}"/><path d="M-4 -31q4-5 8 0q-4 3-8 0z" fill="rgba(255,255,255,.35)"/>`),
  tulip:(x,y,k,c)=>G_(x,y,k,`<path d="M0 0v-22" stroke="#4f9a5a" stroke-width="2"/><path d="M0 -10q8-6 10-2q-6 4-10 2z" fill="#5fb06a"/><path d="M-6 -30q0-8 3-10l3 5 3-5q3 2 3 10q0 6-6 6t-6-6z" fill="${c}"/>`),
  bouquet:(x,y,k)=>G_(x,y,k,`${[[-8,-40,'#ff6f91'],[0,-46,'#ffb3c7'],[8,-40,'#ff8fb6'],[-3,-34,'#ffd24a'],[5,-33,'#ff6f91']].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="6" fill="${c}"/>`).join('')}<path d="M-14 -34l14 34 14-34z" fill="#fff4f8" stroke="#ffc2d6" stroke-width="1.4"/><path d="M-6 -14q6 4 12 0l-2 6h-8z" fill="#ff8fb6"/>`),
  butterfly:(x,y,k,c)=>G_(x,y,k,`<g><ellipse cx="-5" cy="-3" rx="5" ry="6" fill="${c}"/><ellipse cx="5" cy="-3" rx="5" ry="6" fill="${c}"/><ellipse cx="-4" cy="5" rx="3.5" ry="4" fill="${c}" opacity=".8"/><ellipse cx="4" cy="5" rx="3.5" ry="4" fill="${c}" opacity=".8"/></g><rect x="-1" y="-6" width="2" height="14" rx="1" fill="#5a3b30"/>`),
  sakuraTree:(x,y,k)=>G_(x,y,k,`<path d="M-3 0h6l-1-26q10-6 18-16M2 -26q-8-8-20-12M0 -30v-16" stroke="#7b5a63" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-20,-44,13],[0,-52,15],[18,-46,13],[-8,-36,10],[10,-34,10]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#ffc1d6"/><circle cx="${a-3}" cy="${b-3}" r="${r*.5}" fill="#ffd6e4"/>`).join('')}`),
  sun:(x,y,r)=>`<g transform="translate(${x} ${y})"><g>${Array.from({length:12},(_,i)=>`<path d="M0 ${-r-4}v-7" stroke="#ffc94d" stroke-width="3" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}</g><circle r="${r}" fill="#ffd86b"/><circle cx="-4" cy="-2" r="1.6" fill="#5a3b30"/><circle cx="4" cy="-2" r="1.6" fill="#5a3b30"/><path d="M-3 3q3 3 6 0" stroke="#5a3b30" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`,
  palm:(x,y,k)=>G_(x,y,k,`<path d="M0 0q-4-30 4-56" stroke="#a07040" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 -10q-2 0-2 0M-1 -20h3M0 -30h3M1 -40h3" stroke="#8a5a30" stroke-width="1"/><g transform="translate(4 -56)">${[-160,-120,-60,-20,20].map(a=>`<path d="M0 0q18 -8 30 6q-16 -2 -30 -6z" fill="#3e9d6f" transform="rotate(${a})"/>`).join('')}<circle cx="-3" cy="4" r="3.4" fill="#8a5a30"/><circle cx="3" cy="5" r="3.4" fill="#8a5a30"/></g>`),
  umbrella:(x,y,k)=>G_(x,y,k,`<path d="M0 0V-40" stroke="#8a6a7a" stroke-width="2.4"/><path d="M-26 -36a26 16 0 0 1 52 0z" fill="#ff8fb1"/><path d="M-26 -36a26 16 0 0 1 52 0" fill="none" stroke="#fff" stroke-width="0" /><path d="M-9 -36q0-14 9-16q9 2 9 16z" fill="#fff"/>`),
  castle:(x,y,k)=>G_(x,y,k,`<path d="M-16 0v-16h-4v-6h4v3h4v-3h4v3h4v-3h4v3h4v-3h4v6h-4v16z" fill="#f2d39a"/><rect x="-4" y="-10" width="8" height="10" rx="4" fill="#d9b06a"/><path d="M0 -22v-10l7 3-7 3" stroke="#a07040" stroke-width="1.2" fill="#ff6b8a"/>`),
  ball:(x,y,k)=>G_(x,y,k,`<circle cy="-9" r="9" fill="#fff"/><path d="M0 -18a9 9 0 0 1 9 9h-9z" fill="#ff6b8a"/><path d="M0 0a9 9 0 0 1-9-9h9z" fill="#7fb0ff"/><path d="M-9 -9a9 9 0 0 1 9-9v9z" fill="#ffd24a"/>`),
  icecream:(x,y,k)=>G_(x,y,k,`<path d="M-7 -14l7 14 7-14z" fill="#e8b46a"/><circle cy="-18" r="7" fill="#ffb3c7"/><circle cx="-4" cy="-24" r="6" fill="#bfe8d4"/><circle cx="4" cy="-24" r="6" fill="#fff3b0"/>`),
  maple:(x,y,k)=>G_(x,y,k,`<path d="M-3 0h6l-1-24q8-8 14-10M1 -24q-6-6-14-8" stroke="#8a5a3c" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-16,-34,13,'#ff8a3d'],[2,-44,16,'#e8573a'],[18,-34,12,'#ffb347'],[-4,-30,10,'#f2a541'],[10,-26,9,'#d9472b']].map(([a,b,r,c])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join('')}`),
  mushroom:(x,y,k)=>G_(x,y,k,`<rect x="-4" y="-12" width="8" height="12" rx="3" fill="#fff6ea"/><path d="M-13 -11a13 11 0 0 1 26 0z" fill="#e94b5f"/><circle cx="-5" cy="-16" r="2" fill="#fff"/><circle cx="4" cy="-18" r="2.4" fill="#fff"/>`),
  leafPile:(x,y,k)=>G_(x,y,k,`<path d="M-26 0q4-12 14-10q4-8 14-4q10-6 16 4q8 0 8 10z" fill="#f2a541"/><path d="M-18 -4q6-6 10-2M2 -8q6-4 10 0" stroke="#d9572b" stroke-width="2" fill="none"/>${[[-14,-8,'#e8573a'],[8,-12,'#ff8a3d'],[18,-4,'#d9472b']].map(([a,b,c])=>`<path d="M${a} ${b}l3-4 3 4-3 3z" fill="${c}"/>`).join('')}`),
  acorn:(x,y,k)=>G_(x,y,k,`<ellipse cy="-5" rx="4.5" ry="5.5" fill="#c98b5e"/><path d="M-5.5 -9a5.5 3.5 0 0 1 11 0z" fill="#8a5a3c"/><path d="M0 -12v-3" stroke="#8a5a3c" stroke-width="1.4"/>`),
  bunny:(x,y,k)=>{FOOTB=[x,y,k];return ''},   // Bông là một ảnh riêng để nhún được, ở đây chỉ ghi lại chỗ đứng
  flakes:(n,c='#fff')=>Array.from({length:n},(_,i)=>`<circle cx="${(i*53)%400}" cy="${(i*29)%80}" r="${1.4+(i%3)*.6}" fill="${c}"/>`).join('')};
const SGROUND={snow:`<path d="M0 104Q60 90 130 100T260 96T400 92V130H0Z" fill="#fff"/><path d="M0 114Q90 104 190 112T400 106V130H0Z" fill="#e8f0ff"/>`,
  grass:c=>`<path d="M0 106Q70 94 150 104T300 100T400 98V130H0Z" fill="${c||'#bfe8b0'}"/><path d="M0 116Q100 108 210 116T400 112V130H0Z" fill="#a8dc98"/>`,
  sand:`<path d="M0 108Q80 98 170 106T400 102V130H0Z" fill="#f6dfa8"/>`,
  dusk:`<path d="M0 104Q70 92 150 102T300 98T400 96V130H0Z" fill="#7a63a8"/><path d="M0 116Q100 108 210 116T400 112V130H0Z" fill="#5f4a8e"/>`,
  autumn:`<path d="M0 106Q70 94 150 104T300 100T400 98V130H0Z" fill="#f2c27a"/><path d="M0 116Q100 108 210 116T400 112V130H0Z" fill="#e8a65a"/>`,
  pink:`<path d="M0 106Q70 94 150 104T300 100T400 98V130H0Z" fill="#ffd6e4"/><path d="M0 116Q100 108 210 116T400 112V130H0Z" fill="#ffc2d6"/>`,
  red:`<path d="M0 106Q70 96 150 104T300 100T400 98V130H0Z" fill="#ffd9a8"/><path d="M0 116Q100 108 210 116T400 112V130H0Z" fill="#ffc98a"/>`};
let FOOTB=null;
/* hình cuối trang: chỉ trả về nét vẽ, việc đóng thành ảnh nằm ở 32d */
function footArt(s){FOOTB=null;const A=SA;let b='';
  if(s==='noel')b=`${A.flakes(14)}${SGROUND.snow}${A.pine(30,108,1.25,{orn:1,star:1})}${A.pine(66,104,.8,{orn:1})}${A.snowman(112,110,.92)}${A.gift(150,108,16,14,'#ff6b8a','#ffd24a')}${A.gift(166,110,12,10,'#7fb0ff','#fff')}${A.gift(158,96,10,9,'#6fd3a8','#ff6b8a')}${A.bunny(205,110,.62)}${A.cabin(270,104,1)}${A.cane(318,110,.9)}${A.sled(344,112,.8)}${A.pine(380,106,1.05,{orn:1,star:1})}`;
  else if(s==='dong')b=`${A.flakes(16)}${SGROUND.snow}${A.pine(26,108,1.1,{dark:1})}${A.pine(58,102,.75,{dark:1})}${A.snowman(110,110,.92)}${A.bunny(190,110,.6)}${A.sled(240,112,.9)}${A.pine(300,104,.9,{dark:1})}${A.pine(334,108,1.2,{dark:1})}${A.pine(372,104,.8,{dark:1})}`;
  else if(s==='tet')b=`${SGROUND.red}${A.lantern(40,0,.9,10)}${A.lantern(110,0,.75,24)}${A.lantern(290,0,.75,24)}${A.lantern(360,0,.9,10)}${A.firecracker(200,0,.9)}${A.potTree(48,112,1,'#ffd24a','#ff8a3d')}${A.banhchung(110,112,.9)}${A.lixi(140,112,.9,-12)}${A.lixi(154,113,.9,10)}${A.bunny(205,112,.62)}${A.banhchung(272,112,.8)}${A.potTree(350,112,1,'#ffb3c7','#ff7aa2')}`;
  else if(s==='trungthu')b=`<linearGradient id="fnt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3278" stop-opacity="0"/><stop offset="1" stop-color="#3c3278" stop-opacity=".26"/></linearGradient><rect y="-20" width="400" height="150" fill="url(#fnt)"/>${A.moon(330,34,22)}${A.flakes(10,'#fff6c9')}${SGROUND.dusk}${A.starLantern(34,110,1,'#ffd24a')}${A.starLantern(80,112,.8,'#ff8fb1')}${A.rabbit(128,112,1)}${A.mooncake(170,112,1)}${A.bunny(220,112,.6)}${A.lantern(270,40,.7,0)}${A.mooncake(300,114,.8)}${A.starLantern(370,110,1,'#9fe7ff')}`;
  else if(s==='halloween')b=`${A.moon(60,30,16)}${SGROUND.dusk}${A.haunted(330,104,1.05)}${A.pumpkin(36,112,1.1)}${A.pumpkin(72,112,.7,0)}${A.candy(110,112,1,'#ff8fb1')}${A.ghost(150,70,1)}${A.bunny(205,112,.6)}${A.pumpkin(260,112,.9)}${A.candy(286,114,.9,'#9fe7ff')}${A.ghost(380,60,.8)}`;
  else if(s==='valentine')b=`${SGROUND.pink}${A.balloon(30,108,1,'#ff5d8f')}${A.balloon(48,108,.8,'#ffb3c7')}${A.rose(84,110,1,'#ff5d8f')}${A.rose(98,112,.8,'#ff8fb6')}${A.gift(140,110,18,15,'#ff8fb6','#fff')}${A.bunny(205,110,.62)}${A.bouquet(272,112,1)}${A.rose(320,110,.9,'#ff6f91')}${A.balloon(356,108,.9,'#ff8fb6')}${A.balloon(376,108,1.05,'#ff5d8f')}`;
  else if(s==='phunu')b=`${SGROUND.grass('#c9efc0')}${['#ff6f91','#ffb3c7','#ffd24a','#c9b5ff','#ff8fb6'].map((c,i)=>A.tulip(14+i*16,112-(i%2)*3,.9,c)).join('')}${A.bouquet(130,112,1)}${A.bunny(205,110,.62)}${A.bouquet(270,112,.9)}${['#ff8fb6','#ffd24a','#ff6f91','#c9b5ff','#ffb3c7'].map((c,i)=>A.rose(310+i*18,112-(i%2)*3,.85,c)).join('')}`;
  else if(s==='xuan')b=`${SGROUND.grass()}${A.sakuraTree(44,108,1.2)}${A.butterfly(100,60,1,'#ffb3c7')}${A.butterfly(300,48,.8,'#bfe0ff')}${['#ff8fb6','#ffd24a','#c9b5ff'].map((c,i)=>A.tulip(110+i*14,112,.85,c)).join('')}${A.bunny(205,110,.62)}${['#ffd24a','#ff8fb6','#9fd3ff'].map((c,i)=>A.tulip(250+i*14,112,.85,c)).join('')}${A.sakuraTree(352,108,1.1)}`;
  else if(s==='he')b=`${A.sun(350,30,13)}<g><path d="M0 92Q25 86 50 92T100 92T150 92T200 92T250 92T300 92T350 92T400 92T450 92T500 92V104H0Z" fill="#9fdcff"/></g>${SGROUND.sand}${A.palm(30,110,1.1)}${A.umbrella(96,112,1)}${A.castle(140,114,1)}${A.bunny(205,112,.6)}${A.ball(262,114,1)}${A.icecream(300,114,1)}${A.palm(372,110,.95)}`;
  else if(s==='thu')b=`${SGROUND.autumn}${A.maple(40,108,1.25)}${A.leafPile(100,112,1)}${A.mushroom(140,112,1)}${A.mushroom(154,113,.7)}${A.bunny(205,110,.62)}${A.pumpkin(262,112,.85,0)}${A.acorn(290,112,1.2)}${A.acorn(302,113,1)}${A.leafPile(330,112,.8)}${A.maple(372,108,1)}`;
  return b}
function seasonProps(s){const A=SA,P={noel:[A.pine(40,96,1.3,{orn:1,star:1}),A.snowman(40,98,1.05)],dong:[A.pine(40,96,1.3,{dark:1}),A.snowman(40,98,1.05)],tet:[A.potTree(40,98,1.2,'#ffd24a','#ff8a3d'),A.potTree(40,98,1.2,'#ffb3c7','#ff7aa2')],
  trungthu:[A.starLantern(40,98,1.2),A.mooncake(40,98,1.6)],halloween:[A.pumpkin(40,98,1.6),A.ghost(40,80,1.6)],valentine:[A.balloon(40,98,1.4,'#ff5d8f'),A.bouquet(40,98,1.3)],phunu:[A.bouquet(40,98,1.3),A.tulip(40,98,1.8,'#ff6f91')],
  xuan:[A.sakuraTree(40,98,1.1),A.tulip(40,98,1.8,'#ffb3c7')],he:[A.palm(40,98,1.3),A.ball(40,98,1.8)],thu:[A.maple(40,98,1.2),A.mushroom(40,98,1.8)]}[s];
  if(!P)return '';return `<div class="sprop l"><svg viewBox="0 0 80 100">${P[0]}</svg></div><div class="sprop r"><svg viewBox="0 0 80 100">${P[1]}</svg></div>`}

/* ===== 23-sound.js ===== */
/* ---------- v3.2: âm thanh "Kẹo ngọt" + giọng Bông ----------
 * Tạo bằng Web Audio, không cần file. Trên iPhone đặt audioSession = ambient để
 * tôn trọng nút gạt im lặng và không ngắt nhạc đang phát.
 */
let sndOn=LS.get('ct_snd',true),sndVol=LS.get('ct_sndvol',.5),AC=null;
function actx(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}AC=new C()}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}
addEventListener('pointerdown',function un(){if(sndOn)actx();removeEventListener('pointerdown',un)},{once:true,capture:true});
function tone(f,t0,d,o={}){const a=actx();if(!a)return;const t=a.currentTime+t0,os=a.createOscillator(),g=a.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t+d*(o.bend||1));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((o.g||.3)*sndVol,t+(o.att||.005));g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g).connect(a.destination);os.start(t);os.stop(t+d+.05)}
function hiss(t0,d,g=.2,f0=800){const a=actx();if(!a)return;const t=a.currentTime+t0,b=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),v=a.createGain();fl.type='bandpass';fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(Math.max(40,f0/4),t+d);v.gain.value=g*sndVol;s.buffer=b;s.connect(fl).connect(v).connect(a.destination);s.start(t)}
const SND={
  tap:()=>tone(900,0,.05,{g:.13,f2:600}),
  save:()=>{tone(1320,0,.18,{g:.25});tone(1760,.07,.28,{g:.2})},
  income:()=>{[988,1319,1568,2093].forEach((f,i)=>tone(f,i*.07,.25,{g:.2}));hiss(.25,.25,.08,6000)},
  del:()=>{tone(600,0,.22,{g:.22,f2:140,type:'triangle'});hiss(0,.2,.07,1500)},
  err:()=>{tone(220,0,.12,{g:.28,type:'triangle'});tone(180,.1,.16,{g:.22,type:'triangle'})},
  sync:()=>{tone(1568,0,.35,{g:.12});tone(2093,.1,.45,{g:.1})},
  win:()=>{[784,988,1175,1568,1319,1568,2093].forEach((f,i)=>tone(f,i*.09,.3,{g:.2}));hiss(.55,.4,.06,7000)},
  unlock:()=>{tone(1047,0,.14,{g:.18});tone(1568,.08,.3,{g:.16})},
  bong:()=>{tone(1300,0,.08,{g:.2,f2:2000,type:'triangle'});tone(1700,.1,.1,{g:.18,f2:2500,type:'triangle'})},
  bongReply:()=>{tone(1500,0,.09,{g:.15,f2:1100,type:'triangle'});tone(1250,.09,.12,{g:.14,f2:1800,type:'triangle'})},
  pop:()=>tone(700,0,.08,{g:.15,f2:1200})};
const BUZZ={save:12,income:[12,40,12],err:[30,40,30],win:[15,30,15,30,40],del:18};
function snd(k){if(!sndOn)return;try{SND[k]&&SND[k]();if(BUZZ[k]&&navigator.vibrate)navigator.vibrate(BUZZ[k])}catch(e){}}
function soundSheet(){openSheet({title:'Âm thanh',html:()=>`<div class="card sndc"><div class="sndh"><b>Âm thanh trong app</b><button class="tg2 ${sndOn?'on':''}" data-act="sndTg" role="switch" aria-checked="${sndOn}"><i></i></button></div>
  <div class="sndv ${sndOn?'':'off'}"><span>Âm lượng</span><input type="range" min="0" max="100" step="5" value="${Math.round(sndVol*100)}" id="sndVol" aria-label="Âm lượng"><b id="sndVo">${Math.round(sndVol*100)}%</b></div></div>
  <div class="ct">Nghe thử</div><div class="sndg">${[['save','Lưu khoản chi'],['income','Có tiền vào'],['del','Xoá'],['err','Lỗi'],['sync','Đồng bộ xong'],['win','Ăn mừng'],['bong','Bông'],['tap','Bấm phím']].map(([k,t])=>`<button data-act="sndTry" data-k="${k}">${t}</button>`).join('')}</div>
  <p class="note">Trên iPhone, gạt nút im lặng là app không phát tiếng. Android có thêm rung nhẹ khi lưu.</p>`,
  bind:()=>{const r=$('#sndVol');if(r)r.oninput=()=>{sndVol=r.value/100;LS.set('ct_sndvol',sndVol);$('#sndVo').textContent=r.value+'%'};if(r)r.onchange=()=>snd('save')}})}
Object.assign(A,{
  soundOpen:soundSheet,
  sndTg(){sndOn=!sndOn;LS.set('ct_snd',sndOn);if(sndOn){actx();snd('pop')}refreshSheet()},
  sndTry(el){const was=sndOn;sndOn=true;snd(el.dataset.k);sndOn=was}});
// gắn tiếng vào các hành động sẵn có
(()=>{const wrap=(k,fn)=>{const o=A[k];if(typeof o!=='function')return;A[k]=function(el){fn(el);return o.apply(this,arguments)}};
  wrap('kp',()=>snd('tap'));wrap('bunny',()=>snd('bong'));wrap('fType',()=>snd('pop'));
  const oc=confetti;confetti=function(){snd('win');return oc.apply(this,arguments)};
  const ot=toast;toast=function(m){if(/^Đã xoá/.test(String(m)))snd('del');return ot.apply(this,arguments)}})();
/* ---------- v3.2: icon nét đen trắng cho các dòng Cài đặt ---------- */
const LI={profile:'<circle cx="12" cy="8" r="4"/><path d="M4 20c.8-4 4-6 8-6s7.2 2 8 6"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-1.5-1.3-1.7-1.3-3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="10.5" cy="6.8" r="1"/><circle cx="15" cy="7.3" r="1"/>',
  setCats:'<path d="M3.5 12.5V5a1.5 1.5 0 0 1 1.5-1.5h7.5l8 8-9 9z"/><circle cx="8" cy="8" r="1.6"/>',
  setWals:'<path d="M4 7.5V7a3 3 0 0 1 3-3h9.5"/><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M16 13.5h2"/>',
  budget:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  setRec:'<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/>',
  layout:'<rect x="3.5" y="3.5" width="7" height="9" rx="2"/><rect x="13.5" y="3.5" width="7" height="5" rx="2"/><rect x="13.5" y="11.5" width="7" height="9" rx="2"/><rect x="3.5" y="15.5" width="7" height="5" rx="2"/>',
  units:'<path d="M5 8h14l-3.5-3.5M19 16H5l3.5 3.5"/>',
  bunny:'<path d="M9 10V5.5a1.8 1.8 0 0 1 3.6 0V10M12.6 10V5a1.8 1.8 0 0 1 3.6 0v5.5"/><ellipse cx="12" cy="15" rx="6.5" ry="5.5"/><path d="M10 15h.01M14 15h.01"/>',
  remind:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  bankOpen:'<path d="M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  wardrobe:'<path d="M12 7.5a2 2 0 1 1 2-2M12 7.5v1.5L3.5 15a1.5 1.5 0 0 0 .9 2.7h15.2a1.5 1.5 0 0 0 .9-2.7L12 9"/>',
  themeOpen:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
  chatClear:'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M9.5 10l5 4M14.5 10l-5 4"/>',
  setConn:'<path d="M7 18h10.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.6-1.6A4.8 4.8 0 0 0 7 18z"/>',
  stat:'<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  backup:'<path d="M5 4.5h11l3 3v12H5z"/><path d="M8 4.5v5h7v-5M8 19.5v-5h8v5"/>',csv:'<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z"/><path d="M14 3.5v5h5M12 11.5v6M9.5 15l2.5 2.5 2.5-2.5"/>',
  setPin:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>',
  lockNow:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2"/>',
  reset:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4.5h6V7"/>',
  whatsNew:'<path d="M12 3l2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L12 15.3l-5 2.8 1.2-5.5L4 8.8l5.6-.6z"/>',
  noicoTg:'<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
  cuteTg:'<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.5 14.5q3.5 3 7 0"/>',
  kwfxTg:'<path d="M11 3.5l1.6 4.4 4.4 1.6-4.4 1.6L11 15.5l-1.6-4.4L5 9.5l4.4-1.6zM18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8z"/>',
  soundOpen:'<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.5M12 16.8v.1"/>',
  exitDemo:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
  lang:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',
  dot:'<circle cx="12" cy="12" r="3"/>'};
const liSvg=k=>`<svg class="lis" viewBox="0 0 24 24" aria-hidden="true">${LI[k]||LI.dot}</svg>`;

/* ===== 24-backup.js ===== */
/* ===== v3.4: Sao lưu & phục hồi toàn bộ dữ liệu bằng file JSON ===== */
/* Không lưu: kết nối (link Apps Script, mã bí mật), mã PIN, token Google, hàng chờ đồng bộ, lịch sử chat. */
const BK_SKIP=new Set(['ct_cfg','ct_pin','ct_state','ct_queue','ct_snap','ct_conflicts','ct_lastsync','ct_gtok','ct_gstate','ct_gbounce','ct_gtap','ct_gafter','ct_gsess','ct_srvver','ct_srvtables','ct_chat','ct_seenver','ct_account','ct_uri','ct_rev','ct_vault','ct_gtabs','ct_fxslow','ct_introday']);
function bkData(){const set={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^ct_/.test(k)&&!BK_SKIP.has(k)&&!/^ct_greet_/.test(k))set[k]=localStorage.getItem(k)}}catch(e){}
  const data={};for(const k of TABLES)data[k]=S[k]||[];
  return{app:'sochitieu',kind:'backup',v:APPV.v,at:new Date().toISOString(),data,settings:set}}
const bkCount=d=>TABLES.reduce((n,k)=>n+((d&&d[k])||[]).length,0);
let bkPending=null;
function backupSheet(){openSheet({title:'Sao lưu & phục hồi',html:()=>`<div class="card bkc"><b>Sao lưu</b><p class="note">Một file chứa toàn bộ: giao dịch, ví, chuyển ví, danh mục, ngân sách, khoản định kỳ, sổ nợ, chia bill, chuyến đi, sổ mừng, hũ, thử thách và cài đặt giao diện. Không chứa mã PIN, link Apps Script hay đăng nhập Google.</p>
    <p class="note">Hiện có ${S.transactions.length} giao dịch, ${bkCount(S)} dòng dữ liệu.</p>
    <button class="btn" data-act="bkDl">Tải file sao lưu</button>${navigator.canShare?`<button class="btn ghost" data-act="bkShare">Gửi file qua…</button>`:''}</div>
  <div class="card bkc"><b>Phục hồi</b><p class="note">Chọn file sao lưu (.json). Dữ liệu hiện có trên máy${cloud()?' và trên Google Sheets':''} sẽ được <b>thay hoàn toàn</b> bằng nội dung trong file.</p>
    <label class="btn ghost bkpick">Chọn file sao lưu…<input type="file" id="bkFile" accept=".json,application/json" hidden></label><div class="err" id="bkErr"></div></div>
  <div class="card bkc"><b>Bản dự phòng trên máy này</b><p class="note">Mỗi ngày app tự cất một bản, giữ 10 ngày gần nhất. Lỡ tay xoá nhầm thì quay lại từ đây. Các bản này chỉ nằm trên máy.</p><div id="bkV"><p class="note">Đang tìm…</p></div></div>`,
  bind:()=>{bkVault();const f=$('#bkFile');if(f)f.onchange=()=>bkRead(f.files&&f.files[0])}})}
/* danh sách bản dự phòng hằng ngày */
let bkV={};
async function bkVault(){const box=()=>$('#bkV');let L=[];try{const ks=(await vaultKeys()||[]).filter(k=>k==='last'||String(k).startsWith('day:'));for(const k of ks){const v=await vaultGet(k);if(v&&v.data)L.push([k,v])}}catch(e){}
  L.sort((a,b)=>b[1].at-a[1].at);bkV=Object.fromEntries(L);const e=box();if(!e)return;
  e.innerHTML=L.length?L.map(([k,v])=>{const d=new Date(v.at);return `<div class="bkr"><span><b>${k==='last'?'Mới nhất':dayLabel(k.slice(4))}</b><small>${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}/${pad(d.getMonth()+1)} · ${v.n} giao dịch</small></span><button type="button" data-act="bkRes" data-k="${esc(k)}">Phục hồi</button></div>`}).join(''):'<p class="note">Chưa có bản nào. Ghi khoản đầu tiên là app bắt đầu cất.</p>'}
/* mở app mà sổ trên máy trống bất thường (trình duyệt lỗi, hết chỗ) → lấy lại từ kho dự phòng */
async function vaultRescue(){if(!cfg||cfg.mode==='demo')return;const full=LS.get('ct_vault',0),empty=!LS.get('ct_state',null)||!S.transactions.length;if(!full&&!empty)return;
  try{const v=await vaultGet('last');if(!v||!v.data||!v.n)return;if(!full&&S.transactions.length)return;const j=JSON.parse(v.data),s=normalize(j.S);if(full&&s.transactions.length<S.transactions.length)return;S=s;Q=(j.Q||[]).map(o=>o.k?o:{...o,k:uid()});LS.del('ct_vault');save();if(!document.body.classList.contains('gated'))render();toast('Đã lấy lại '+s.transactions.length+' giao dịch từ bản dự phòng ✓')}catch(e){}}
const bkName=()=>'so-chi-tieu-'+today()+'.json',bkBlob=()=>new Blob([JSON.stringify(bkData())],{type:'application/json'});
function bkRead(file){const er=$('#bkErr');if(!file)return;if(file.size>30*1024*1024){er.textContent='File quá lớn, không giống file sao lưu của app.';return}
  const rd=new FileReader();rd.onload=()=>{let j;try{j=JSON.parse(rd.result)}catch(e){er.textContent='File này không đọc được. Chọn đúng file .json do app tạo nhé.';snd('err');return}
    if(!j||j.app!=='sochitieu'||!j.data||typeof j.data!=='object'){er.textContent='Đây không phải file sao lưu của Sổ chi tiêu.';snd('err');return}
    bkPending=j;const d=normalize(j.data),at=j.at?new Date(j.at):null;
    ask(`Phục hồi bản sao lưu${at&&!isNaN(at)?' ngày '+at.toLocaleDateString('vi-VN'):''}?<br><small>${d.transactions.length} giao dịch, ${d.wallets.length} ví, ${d.goals.length} hũ, ${d.debts.length} khoản nợ. Toàn bộ dữ liệu hiện có${cloud()?' (cả trên Google Sheets)':''} sẽ bị thay thế, không hoàn tác được.</small>`,'Phục hồi',bkApply)};
  rd.onerror=()=>{er.textContent='Không mở được file.'};rd.readAsText(file)}
function bkApply(){const j=bkPending;bkPending=null;if(!j)return;const d=normalize(j.data);
  // Tính thay đổi so với hiện tại để đẩy lên Google một lượt (xoá dòng không còn, ghi đè/thêm dòng trong file)
  const ops=[];for(const k of TABLES){if(!(k in j.data))continue;const keep=new Set(d[k].map(r=>r.id));for(const r of S[k]||[])if(!keep.has(r.id))ops.push({op:'delete',table:k,id:r.id});for(const r of d[k])ops.push({op:'upsert',table:k,row:r})}
  for(const o of ops){applyOp(S,o);if(cloud())Q.push(o)}
  if(j.settings&&typeof j.settings==='object')for(const[k,v]of Object.entries(j.settings))if(/^ct_/.test(k)&&!BK_SKIP.has(k)&&typeof v==='string')try{localStorage.setItem(k,v)}catch(e){}
  seed();save();closeSheet();snd('win');toast('Đã phục hồi '+d.transactions.length+' giao dịch ✓');setTimeout(()=>location.reload(),900)}
Object.assign(A,{
  backup:backupSheet,
  bkRes(el){const v=bkV[el.dataset.k];if(!v)return;let j;try{j=JSON.parse(v.data)}catch(e){return toast('Bản này bị hỏng, chọn bản khác nhé')}const d=normalize(j.S);bkPending={data:j.S};ask(`Quay lại bản lúc ${esc(new Date(v.at).toLocaleString('vi-VN'))}?<br><small>${d.transactions.length} giao dịch. Những gì ghi sau lúc đó${cloud()?' (cả trên Google Sheets)':''} sẽ mất.</small>`,'Phục hồi',bkApply)},
  bkDl(){try{const a=document.createElement('a');a.href=URL.createObjectURL(bkBlob());a.download=bkName();document.body.appendChild(a);a.click();a.remove();LS.set('ct_lastbk',Date.now());toast('Đang tải file sao lưu…')}catch(e){toast('Không tải được, thử Gửi file qua…')}},
  async bkShare(){try{const f=new File([bkBlob()],bkName(),{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Sao lưu Sổ chi tiêu'});LS.set('ct_lastbk',Date.now())}else toast('Máy này chưa gửi file được, dùng Tải file nhé')}catch(e){if(e&&e.name!=='AbortError')toast('Chưa gửi được file')}}
});

/* ===== 25-en-more.js ===== */
/* ===== v3.4: bổ sung bản tiếng Anh cho các màn mới (đồng bộ, âm thanh, Wrapped, sao lưu, ví, tiện ích, giao diện…) ===== */
Object.assign(EN,{
  // trang chủ, cảnh báo, ví
  'Cậu':'You','Tủ đồ của Bông':"Bông's wardrobe",'👗 Tủ đồ của Bông':"👗 Bông's wardrobe",'Xem lại tháng trước của cậu':'Look back at last month','Dự kiến':'Forecast','Tháng trước':'Previous month','Tháng sau':'Next month','Em vui quá, cứ đà này nha!':"I'm so happy, keep it up!",
  'Lịch sử ví':'Wallet history','Nạp thêm':'Top up','Rút bớt':'Withdraw','Chuyển ví':'Move','Chỉnh số dư':'Fix balance','Số dư hiện tại':'Current balance','Số dư thực tế':'Actual balance','Chuyển sang':'Move to','Tính là thu nhập':'Count as income','Tính là chi tiêu':'Count as spending','Sửa tên, biểu tượng ví':'Edit wallet name and icon','Hiện 30 dòng gần nhất':'Showing the latest 30',
  'Chỉ cộng vào số dư ví, không tính là thu nhập (ví dụ rút tiền ATM bỏ vào ví).':"Only adds to the wallet balance, not counted as income (e.g. cash from an ATM).",'Chỉ trừ số dư ví, không tính là chi tiêu.':"Only reduces the wallet balance, not counted as spending.",'Ghi thành một khoản thu nhập, có tính vào thống kê.':'Logged as income and counted in stats.','Ghi thành một khoản chi tiêu, có tính vào thống kê.':'Logged as spending and counted in stats.','Chuyển giữa hai ví, không ảnh hưởng thống kê thu chi.':"Moves money between wallets; doesn't affect income or spending stats.",'Nhập số tiền thật đang có, app tự điều chỉnh cho khớp.':'Enter the money you really have; the app adjusts to match.',
  'Nạp thêm ':'Top up','Rút bớt ':'Withdraw','Thêm .000':'Add .000','Thêm k':'Add k','Thêm tr':'Add tr','Bật/tắt':'Toggle','Xoá':'Delete',
  'Xoá dòng này? Số dư ví sẽ quay lại như trước khi ghi.':'Delete this entry? The wallet balance goes back to what it was.',
  '☁️':'☁️',
  // thống kê
  'Xem lại tháng này, lưu ảnh để chia sẻ':'Review this month and save an image to share','So với tháng trước':'Compared with last month','Thanh đỏ sang phải là tiêu nhiều hơn, xanh sang trái là tiêu ít hơn.':'Red bars to the right mean you spent more, green to the left means less.','Giờ hay tiêu tiền':'When you spend','Chạm vào ô để xem chi tiết · tính theo giờ cậu ghi giao dịch':'Tap a cell for details · based on when you logged each entry','Tổng tài sản':'Net worth','Tiền trong ví':'In wallets','Trong các hũ':'In jars','Khoảng thời gian':'Period','Biểu đồ chi tiêu':'Spending chart','Danh mục chi tiêu':'Spending by category','Lịch chi tiêu':'Spending calendar','Chỉ số tháng':'Month at a glance','Theo danh mục':'By category',
  // tiện ích
  'Chị Hà':'Chị Hà','Không đặt hạn':'No deadline','🎉 Đầy hũ rồi!':'🎉 Jar full!','0 ngày':'0 days','Chưa có thử thách nào. Chọn một thử thách bên dưới.':'No challenges yet. Pick one below.','52 tuần tiết kiệm':'52-week savings','Tự đặt thử thách':'Custom challenge','Chọn danh mục và số ngày':'Pick a category and number of days','Không có khoản chi nào':'No spending at all',
  'Khởi đầu':'First step','Ghi giao dịch đầu tiên':'Log your first entry','Ghi chép 3 ngày liên tiếp':'Log 3 days in a row','Tuần chăm chỉ':'Busy week','Ghi chép 7 ngày liên tiếp':'Log 7 days in a row','Tháng kỷ luật':'Disciplined month','Ghi chép 30 ngày liên tiếp':'Log 30 days in a row','100 ngày':'100 days','Ghi chép 100 ngày liên tiếp':'Log 100 days in a row','Sổ dày':'Thick book','Ghi đủ 100 giao dịch':'Log 100 entries','Cai được rồi':'Kicked it','Hoàn thành 1 thử thách nhịn':'Finish 1 no-spend challenge','Ý chí thép':'Iron will','Hoàn thành 3 thử thách nhịn':'Finish 3 no-spend challenges','10 tuần bền bỉ':'10 steady weeks','Đi được 10 tuần thử thách 52 tuần':'Reach week 10 of the 52-week challenge','52 tuần':'52 weeks','Hoàn thành thử thách 52 tuần':'Finish the 52-week challenge','Hũ đầu tiên':'First jar','Làm đầy một hũ tiết kiệm':'Fill a savings jar','Tháng thanh đạm':'Frugal month','5 ngày không tiêu đồng nào trong 1 tháng':'5 no-spend days in a month','Tháng chuẩn chỉnh':'On-budget month','Một tháng chi dưới ngân sách tổng':'Stay under your total budget for a month','Sòng phẳng':'All square','Có nợ và đã trả/đòi xong hết':'Have debts and settle them all','Đã kết thúc':'Ended','Hoàn thành rồi! 🎉':'Completed! 🎉','Làm lại':'Restart','Đang thử thách':'Active challenges','Công nợ với cậu':'Balances with you',
  // cài đặt
  'Tiếng Việt':'Vietnamese','Âm thanh':'Sounds','Mặc định':'Default','Nhắc ghi chép qua email':'Email reminders','Nhắc ghi chép':'Reminders','Chỉ trên máy':'This device only','Sao lưu & phục hồi':'Backup & restore','Chưa sao lưu':'Never backed up','Chạm để đồng bộ':'Tap to sync',
  // đồng bộ
  'Dữ liệu nằm trên máy này':'Data is on this device','Gần nhất':'Last','Chưa có':'Never','Đang chờ':'Pending','Đăng nhập để lưu lên Google':'Sign in to save to Google','Đóng':'Close','Chỉ lưu trên máy':'Saved on this device only','Nơi lưu':'Stored in','Đồng bộ ngay':'Sync now','Đồng bộ với Google':'Sync with Google','Chưa kết nối Google lần này':'Not connected to Google yet','Đang đồng bộ':'Syncing','Bông đang mang dữ liệu lên mây':'Bông is carrying your data up to the cloud','Đã đồng bộ':'Synced','Mọi thứ đã nằm gọn trên Google Sheets':'Everything is safe in Google Sheets','Đang chờ gửi':'Waiting to send','Chưa đồng bộ được':"Couldn't sync",'Bông gặp chút trục trặc, xem cách xử lý bên dưới':'Bông hit a snag, see how to fix it below','Đang mất mạng':'Offline','Cứ ghi bình thường, có mạng Bông gửi lên sau':"Keep logging, Bông will send it when you're back online",'Dữ liệu trên máy đã sẵn sàng. Chạm Đồng bộ để lấy bản mới nhất từ Google':"Your data on this device is ready. Tap Sync to get the latest from Google",'Sửa trùng với máy khác':'Edited on another device too','App đã giữ bản của máy này.':"The app kept this device's version.",'Đã xem':'Got it','Tình trạng đồng bộ':'Sync status',
  // âm thanh
  'Âm thanh trong app':'App sounds','Âm lượng':'Volume','Nghe thử':'Preview','Lưu khoản chi':'Save expense','Có tiền vào':'Money in','Đồng bộ xong':'Sync done','Ăn mừng':'Celebrate','Bông':'Bông','Bấm phím':'Key tap','Xoá khoản':'Delete','Lỗi':'Error','Trên iPhone, gạt nút im lặng là app không phát tiếng. Android có thêm rung nhẹ khi lưu.':"On iPhone, the silent switch mutes the app. Android also gives a light buzz when saving.",
  // sao lưu
  'Sao lưu':'Backup','Phục hồi':'Restore','Tải file sao lưu':'Download backup file','Gửi file qua…':'Send file via…','Chọn file sao lưu…':'Choose backup file…','thay hoàn toàn':'completely replaced','bằng nội dung trong file.':"with the file's contents.",
  'Một file chứa toàn bộ: giao dịch, ví, chuyển ví, danh mục, ngân sách, khoản định kỳ, sổ nợ, chia bill, hũ, thử thách và cài đặt giao diện. Không chứa mã PIN, link Apps Script hay đăng nhập Google.':"One file with everything: transactions, wallets, wallet moves, categories, budgets, recurring items, debts, split bills, jars, challenges and look settings. It doesn't include your PIN, Apps Script link or Google sign-in.",
  'Chọn file sao lưu (.json). Dữ liệu hiện có trên máy sẽ được':'Choose a backup file (.json). The data on this device will be','Chọn file sao lưu (.json). Dữ liệu hiện có trên máy và trên Google Sheets sẽ được':'Choose a backup file (.json). The data on this device and in Google Sheets will be','Phục hồi':'Restore',
  'File này không đọc được. Chọn đúng file .json do app tạo nhé.':"Can't read this file. Pick the .json file the app made.",'Đây không phải file sao lưu của Sổ chi tiêu.':"This isn't a Sổ chi tiêu backup file.",
  // kết nối, ngân hàng
  'Mã bí mật':'Secret key','Kết nối':'Connect','Kết nối Google Sheets':'Connect Google Sheets','🏦 tự ghi':'🏦 auto','1. Ví nhận giao dịch':'1. Wallet for bank entries','2. Thử đọc một thông báo':'2. Try reading a notification','Cần kết nối Google Sheets trước (điện thoại gửi thông báo về Apps Script của cậu).':'Connect Google Sheets first (your phone sends notifications to your Apps Script).','Nếu tên ví có tên ngân hàng (ví dụ ví “MB Bank”, “Vietcombank”) thì giao dịch của ngân hàng đó tự vào đúng ví.':'If a wallet name contains a bank name (e.g. “MB Bank”, “Vietcombank”), that bank’s entries go to that wallet.',', chạm vào để sửa nếu đoán sai.':', tap to fix if the guess is wrong.',
  // giao diện theo mùa
  'Tự động: chỉ dịp lễ':'Auto: holidays only','Tết, Valentine, 8/3, Trung thu, 20/10, Halloween, Giáng sinh':'Tết, Valentine, 8/3, Mid-Autumn, 20/10, Halloween, Christmas','Tự động: dịp lễ + bốn mùa':'Auto: holidays + seasons','Ngoài dịp lễ thì theo xuân, hạ, thu, đông':'Outside holidays, follows spring, summer, autumn, winter','Tết':'Tết','Ngày Phụ nữ':"Women's Day",'Mùa xuân':'Spring','Mùa hè':'Summer','Mùa thu':'Autumn','Giáng sinh':'Christmas','Mùa đông':'Winter','Luôn mặc định':'Always default','Giáng sinh · tự động':'Christmas · auto',
  // bố cục
  'Trang chủ':'Home','Bấm ↑ ↓ để đổi thứ tự, gạt công tắc để ẩn/hiện.':'Use ↑ ↓ to reorder, the switch to show or hide.','Cảnh báo (vượt ngân sách, hạn nợ)':'Alerts (over budget, debts due)','Thẻ tổng chi tháng':'Monthly total card','Chuỗi ngày ghi chép':'Logging streak','Giao dịch gần đây':'Recent transactions','Linh vật Bông':'Bông mascot','Hiện Bông ở góc màn hình':'Show Bông in the corner','Bông chào mỗi ngày':'Daily hello from Bông','Ẩn Bông thì vẫn chat được trong Cài đặt → Trò chuyện với Bông.':'Hidden Bông can still chat in Settings → Chat with Bông.','Khôi phục mặc định':'Reset to default','Lên':'Up','Xuống':'Down','Ẩn/hiện':'Show/hide',
  // đơn vị, bảng màu, hồ sơ, PIN, email
  'Mỗi khoản tiền sẽ được quy ra mấy món này. Sửa giá cho đúng với cậu (ví dụ lương làm thêm 1 giờ).':'Amounts are converted into these items. Set prices that fit you (e.g. one hour of part-time pay).','+ Thêm đơn vị':'+ Add unit','Dùng mặc định':'Use defaults','tên':'name','giá':'price',
  'Bấm Xáo màu để ra bảng màu mới. Khoá 🔒 màu ưng ý rồi xáo tiếp. Chạm vào dải màu để sao chép mã.':'Tap Shuffle for a new palette. Lock 🔒 colours you like and shuffle again. Tap a swatch to copy its code.','Spent · xem trước':'Spent · preview','−45k trà sữa':'−45k milk tea','Đào cam':'Peach','Bạc hà':'Mint','Oải hương':'Lavender','Biển xanh':'Ocean','Chanh vàng':'Lemon','Hoàng hôn':'Sunset','Kẹo bông':'Cotton candy','Cà phê sữa':'Milk coffee','Dâu tây':'Strawberry','Tối giản':'Minimal','Chạm vào ô màu để chọn bất kỳ màu nào. Màu đã chọn sẽ tự khoá khi xáo.':'Tap a swatch to pick any colour. Picked colours stay locked when you shuffle.',
  'Bông sẽ gọi cậu bằng tên này trong lời chào.':'Bông will greet you by this name.','VD: Thư':'e.g. Thư','4 đến 6 số, dùng mỗi khi mở app':'4 to 6 digits, used each time you open the app','Mã PIN 6 số':'6-digit PIN','Tính năng gửi email cần kết nối Google Sheets (Apps Script sẽ gửi email từ chính tài khoản Google của cậu).':'Email reminders need Google Sheets (Apps Script sends them from your own Google account).',
  // tủ đồ
  'Đạt huy hiệu để mở khoá đồ mới cho Bông':'Earn badges to unlock new outfits for Bông','Theo mùa':'Seasonal','Nơ xanh':'Blue bow','Đã mở':'Unlocked','Mũ len':'Beanie','Kính tròn':'Round glasses','Áo hoodie':'Hoodie','Vương miện':'Crown','Khăn quàng':'Scarf','Mũ đầu bếp':'Chef hat','Huy chương':'Medal','Cánh thiên thần':'Angel wings','Áo choàng':'Cape',
  // Wrapped
  'Sổ chi tiêu · Wrapped':'Sổ chi tiêu · Wrapped','của cậu':'for you','Cùng xem lại tháng vừa rồi.':"Let's look back at last month.",'Chạm để xem tiếp · giữ để dừng':'Tap to continue · hold to pause','Tiền đi đâu nhiều nhất':'Where the money went','Nhịp tiêu trong tuần':'Your weekly rhythm','trung bình':'average','Ba khoản lớn nhất':'Top three expenses','Ngày không tiêu đồng nào':'No-spend days','ngày':'days','Tháng sau thử thêm vài ngày nghỉ tiêu.':'Try a few more no-spend days next month.','Bậc thầy tiết kiệm':'Savings master','📸 Lưu ảnh':'📸 Save image',
  'Chỉ lưu trên máy. Dữ liệu nằm trên máy này':'Saved on this device only. Data is on this device','Hiện dữ liệu chỉ lưu trên máy này. Kết nối Google Sheets để không sợ mất và xem được trên máy tính. Dữ liệu đang có sẽ được đẩy lên Sheets.':"Right now your data is only on this device. Connect Google Sheets so you don't lose it and can see it on a computer. Existing data will be uploaded to Sheets.",
  'Khi app ngân hàng báo có giao dịch, điện thoại tự gửi nội dung thông báo về Google Sheets. Bông đọc số tiền, tiền vào hay ra, nội dung, rồi ghi vào sổ và tự đoán danh mục, ví. Giao dịch tự ghi có nhãn':'When your bank app sends a notification, your phone forwards it to Google Sheets. Bông reads the amount, whether money came in or out and the note, logs it and guesses the category and wallet. Auto-logged entries have the tag',
  'Dán một thông báo ngân hàng, ví dụ: TK 0123|GD: -45,000VND 02/12 12:10|SD: 5,430,000VND|ND: TRA SUA':'Paste a bank notification, e.g. TK 0123|GD: -45,000VND 02/12 12:10|SD: 5,430,000VND|ND: TRA SUA','Hoàn thành rồi! 🎉':'Completed! 🎉',
  // trợ giúp
  'Chính sách quyền riêng tư':'Privacy policy','Điều khoản sử dụng':'Terms of use','Chạm vào từng mục để xem cách dùng.':'Tap a topic to see how it works.'
});
const ENDAY={'Thứ Hai':'Monday','Thứ Ba':'Tuesday','Thứ Tư':'Wednesday','Thứ Năm':'Thursday','Thứ Sáu':'Friday','Thứ Bảy':'Saturday','Chủ nhật':'Sunday','thứ hai':'Monday','thứ ba':'Tuesday','thứ tư':'Wednesday','thứ năm':'Thursday','thứ sáu':'Friday','thứ bảy':'Saturday','chủ nhật':'Sunday'};
const ENPART={'sáng sớm':'early morning','buổi sáng':'morning','buổi chiều':'afternoon','chiều tối':'early evening','buổi tối':'evening'};
const ENFLAME={'lửa cam':'orange flame','lửa hồng':'pink flame','lửa tím':'purple flame','lửa xanh':'blue flame','lửa ngọc':'teal flame','lửa vàng':'gold flame','lửa cầu vồng':'rainbow flame'};
const ENKIND={'Cho vay':'Lent','Đi vay':'Borrowed','Cho mượn':'Lent','Mượn':'Borrowed','Ứng trước cho':'Advanced to','Được ứng trước':'Got an advance'};
const ENNO={'trà sữa':'milk tea','mua sắm':'shopping','tiêu gì':'spending','giải trí':'entertainment','cafe':'coffee'};
const ENC={'Nền':'Background','Màu nhạt':'Light','Màu chính':'Main','Màu nhấn':'Accent','Nhấn nhạt':'Light accent'};
const DAYRX='(Thứ Hai|Thứ Ba|Thứ Tư|Thứ Năm|Thứ Sáu|Thứ Bảy|Chủ nhật)';
ENRX.push(
  [new RegExp('^'+DAYRX+' (\\d+–\\d+h): (.+?)( · (\\d+) khoản)?$'),(m,d,h,v,x,n)=>`${ENDAY[d]} ${h}: ${v==='chưa chi'?'nothing spent':v}${n?' · '+n+' entries':''}`],
  [new RegExp('^'+DAYRX+' (sáng sớm|buổi sáng|buổi chiều|chiều tối|buổi tối) (\\d+–\\d+h)$'),(m,d,p,h)=>`${ENDAY[d]} ${ENPART[p]} ${h}`],
  [/^là lúc cậu chi nhiều nhất \((.+) trong (\d+) ngày, (\d+) khoản\)\.$/,'is when you spend the most ($1 in $2 days, $3 entries).'],
  [/^(.+) (\S+ ₫), đang tính$/,'$1 $2, included'],
  [/^So cùng kỳ \((.+?)\) (.+): tổng (.+)$/,'Same days ($1) of $2: total $3'],
  [/^(▲|▼) (.+) so với tháng trước$/,'$1 $2 vs last month'],
  [/^· giảm (.+)$/,'· down $1'],[/^· tăng (.+)$/,'· up $1'],
  [/^khoảng (.+)$/,'about $1'],[/^dư khoảng (.+)$/,'about $1 left'],[/^Đã chi (.+)$/,'Spent $1'],[/^Ngân sách (.+)$/,'Budget $1'],
  [/^Để vừa ngân sách, (\d+) ngày còn lại mỗi ngày tiêu tối đa$/,'To stay on budget, for the remaining $1 days spend at most'],
  [/^\. Đã tính cả (.+) khoản định kỳ sắp tới\.(?: Mới đầu tháng nên em dựa thêm vào mức chi các tháng trước \(~(.+)\/ngày)?/,(m,a,b)=>`. Includes ${a} of upcoming recurring items.`+(b?` It's early in the month, so I also used your previous months (~${b}/day`:'')],
  [/^Mới đầu tháng nên em dựa thêm vào mức chi các tháng trước \(~(.+)\/ngày\)\.?$/,"It's early in the month, so I also used your previous months (~$1/day)."],
  [/^Ghi một khoản (hôm nay để giữ lửa|để nhóm lửa) · (?:còn (\d+) ngày tới (lửa [^·]+?)|mốc cao nhất rồi)((?: · .*)?)$/,(m,a,n,f,rest)=>(a.startsWith('hôm')?'Log something today to keep the flame':'Log something to light the flame')+' · '+(n?`${n} day${n>1?'s':''} to ${ENFLAME[f]||f}`:'top milestone reached')+rest.replace(/ · (\d+) thử thách/,' · $1 challenges')],
  [/^(\d+)% · (.+)\/ngày$/,'$1% · $2/day'],[/^Còn (\d+) ngày · (.+)\/ngày$/,'$1 days left · $2/day'],
  [/^(.+): nạp, rút, chuyển tiền$/,'$1: top up, withdraw, move'],
  [/^(.*(?:Cậu trả |trả cậu ).*)$/,(m,x)=>x.replace(/Cậu trả /g,'You owe ').replace(/ trả cậu /g,' owes you ').replace(/\(quá hạn\)/g,'(overdue)')],
  [/^Quá hạn (\d+) ngày$/,'Overdue by $1 days'],[/^Hạn (.+)$/,'Due $1'],[/^còn lại \/ (.+)$/,'left / $1'],
  [/^(Cho vay|Đi vay|Cho mượn|Mượn|Ứng trước cho|Được ứng trước)( · (.+))?$/,(m,k,x,r)=>ENKIND[k]+(r?' · '+r.replace(/^lãi /,'interest '):'')],
  [/^(\d+) hoá đơn · (\d+) người$/,'$1 bills · $2 people'],[/^Được trả lại (.+)$/,'You get back $1'],[/^Phải trả thêm (.+)$/,'You still owe $1'],
  [/^(🧋 )?(\d+) ngày không (trà sữa|mua sắm|tiêu gì|giải trí|cafe)$/,(m,e,n,w)=>`${e||''}${n} days without ${ENNO[w]}`],
  [/^Không chi danh mục (.+)$/,'No spending on $1'],
  [/^Tuần 1 bỏ 10k, tuần 2 bỏ 20k… cuối năm có (.+)$/,'Week 1 save 10k, week 2 save 20k… $1 by year end'],
  [/^Bật · (\d+)%$/,'On · $1%'],[/^Sổ chi tiêu · (\d+) giao dịch$/,'Sổ chi tiêu · $1 transactions'],
  [/^Hiện có (\d+) giao dịch, (\d+) dòng dữ liệu\.$/,'Currently $1 transactions, $2 rows of data.'],
  [/^(Nền|Màu nhạt|Màu chính|Màu nhấn|Nhấn nhạt) (#\w+) — (sao chép|khoá)$/,(m,a,c,x)=>`${ENC[a]} ${c} — ${x==='khoá'?'lock':'copy'}`],
  [/^(.+) \(chưa mở khoá\)$/,(m,x)=>(EN[x]||x)+' (locked)'],
  [/^Tổng chi tháng (\d+)$/,'Total spent in month $1'],[/^Tháng (\d+)$/,'Month $1'],[/^(\d+) khoản chi$/,'$1 expenses'],[/^~(.+)\/ngày$/,'~$1/day'],
  [new RegExp('^'+DAYRX+' là ngày tốn nhất$'),(m,d)=>`${ENDAY[d]} is your priciest day`],[/^mỗi (thứ \S+|chủ nhật)$/,(m,d)=>'every '+(ENDAY[d]||d)],
  [/^Còn dư (.+) so với ngân sách$/,'$1 under budget'],[/^Vượt (.+) so với ngân sách$/,'$1 over budget'],[/^Danh hiệu tháng (\d+)$/,'Title for month $1'],
  [/^(.+) đã chi$/,'$1 spent'],[/^(\d+) khoản$/,'$1 entries'],[/^(\d+) ngày nghỉ tiêu$/,'$1 no-spend days'],[/^(\d+) ngày có ghi$/,'$1 days logged'],
  [/^(\d+) thay đổi chưa lên Google\. Chạm để đồng bộ\.$/,'$1 changes not on Google yet. Tap to sync.'],
  [/^(\d+) thay đổi đang chờ\. Chạm Đồng bộ để gửi lên và lấy bản mới nhất$/,'$1 changes pending. Tap Sync to send them and get the latest'],
  [/^(\d+) thay đổi sẽ được gửi ngay$/,'$1 changes will be sent shortly'],
  [/^Nhận từ (.+)$/,'From $1'],[/^Chuyển sang (.+)$/,'Moved to $1'],[/^Đã chuyển (.+) sang (.+)$/,'Moved $1 to $2'],[/^Đã nạp (.+) vào (.+)$/,'Added $1 to $2'],[/^Đã rút (.+) khỏi (.+)$/,'Withdrew $1 from $2'],[/^Đã chỉnh số dư (.+) thành (.+)$/,'Set $1 balance to $2'],
  [/^Đã bỏ (.+) vào hũ 🫙( · lấy từ (.+))?$/,(m,a,x,w)=>`Added ${a} to the jar 🫙${w?' · from '+w:''}`],
  [/^Đã phục hồi (\d+) giao dịch ✓$/,'Restored $1 transactions ✓']
);
Object.assign(EN,{'Nhạc':'Music','Trung tâm nhạc':'Music center','Tìm bài, album theo mùa, nghe khi ghi chép':'Search songs, seasonal albums, listen while logging','Đang phát':'Playing','Tạm dừng':'Paused','Chưa phát bài nào':'Nothing playing','Thêm bài hoặc chọn trong Nghe nhanh':'Add songs or pick from Quick picks','Tìm bài, nghệ sĩ, dán link YouTube':'Search songs, artists, paste a YouTube link','＋ Thêm file nhạc':'＋ Add music files','Nghe nhanh':'Quick picks','Thư viện':'Library','Album mùa':'Seasonal albums','Hàng đợi':'Queue','Trong thư viện':'In your library','Link YouTube':'YouTube link','Thêm và phát bài từ link này':'Add and play this link','Thêm API key để tìm trên YouTube':'Add an API key to search YouTube','Hoặc dán link YouTube vào ô tìm':'Or paste a YouTube link in the search box','Đang tìm…':'Searching…','Không thấy bài nào':'No songs found','Không thấy bài nào trên YouTube':'Nothing found on YouTube','Tìm trên YouTube':'Search YouTube','Đã có API key':'API key added','Cần YouTube API key':'Needs a YouTube API key','Xoá hàng đợi':'Clear queue','Phát tiếp theo':'Play next','Thêm vào album mùa':'Add to seasonal album','Mở trên YouTube':'Open on YouTube','Xoá khỏi thư viện':'Remove from library','▶ Phát tất cả':'▶ Play all','Phát ngẫu nhiên':'Shuffle','＋ Thêm bài từ thư viện':'＋ Add from library','Chọn bài':'Choose songs','Lưu album':'Save album','Đã thêm':'Added','✓ Đã thêm':'✓ Added','Thêm':'Add','Sẽ phát tiếp theo':'Playing next','Đã thêm vào thư viện':'Added to library','Lưu':'Save','Xoá key':'Remove key','Thư viện còn trống. Thêm file nhạc trên máy hoặc tìm bài trên YouTube ở ô phía trên.':'Your library is empty. Add music files from this device or search YouTube above.','Hàng đợi trống. Bấm phát một bài hoặc một album để bắt đầu.':'The queue is empty. Play a song or an album to start.','Album còn trống. Bấm “Thêm bài” để chọn từ thư viện.':'This album is empty. Tap “Add” to pick from your library.','Đồng bộ':'Sync','Dữ liệu trên máy':'Data on this device','Bài trước':'Previous','Bài tiếp':'Next','Phát':'Play','Âm lượng':'Volume'});
ENRX.push([/^Phát nhạc (.+)$/,'Play $1 music'],[/^(\d+) bài$/,'$1 songs'],[/^(\d+) bài · đang mùa$/,'$1 songs · this season'],[/^Đã thêm (\d+) bài vào thư viện$/,'Added $1 songs to the library'],[/^Lần gần nhất: (.+)$/,'Last: $1']);
Object.assign(EN,{'Tự phát khi mở app':'Autoplay when opening the app','Nhạc mùa hoặc Nghe nhanh, ưu tiên file nhạc trên máy':'Seasonal music or Quick picks, music files first','Trình duyệt chỉ cho phát tiếng sau lần chạm đầu tiên, nên nhạc bắt đầu khi cậu chạm vào app. Trên iPhone, âm lượng theo nút bấm của máy.':'Browsers only allow sound after your first tap, so music starts when you touch the app. On iPhone, volume follows the device buttons.','Dán link YouTube vào ô tìm để thêm bài':'Paste a YouTube link in the search box to add a song'});

/* ===== 27-music.js ===== */
/* ===== v4.1: Âm nhạc — thư viện chung (file nhạc của cậu + bài YouTube), hàng đợi, album theo mùa =====
   File nhạc nằm trong IndexedDB trên máy (không đồng bộ lên Sheets). Bài YouTube phát bằng trình phát chính thức
   của YouTube, khung video luôn hiện trên màn hình (tối thiểu 200×200) theo điều khoản của YouTube. */
const MSEAS=[['tet','Tết','🧧'],['valentine','Valentine','💝'],['phunu','8/3 · 20/10','🌹'],['xuan','Mùa xuân','🌸'],['he','Mùa hè','🏖️'],['trungthu','Trung thu','🏮'],['thu','Mùa thu','🍁'],['halloween','Halloween','🎃'],['noel','Giáng sinh','🎄'],['dong','Mùa đông','❄️']];
const MUDEF=()=>({tracks:[],albums:{},q:[],qi:-1,sh:false,rp:'all',vol:.8,recent:[],ytKey:''});
let MU=Object.assign(MUDEF(),LS.get('ct_music',{}));
const muSave=()=>LS.set('ct_music',MU);
const muT=id=>MU.tracks.find(t=>t.id===id);
const muNorm=s=>bankNorm(s).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const mfmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)};
const cfgYtKey=()=>String((window.SO_CONFIG&&window.SO_CONFIG.youtubeKey)||'').trim();   // key có sẵn trong config.js: ai dùng app cũng tìm được
const ytKey=()=>String(MU.ytKey||cfgYtKey()).trim();
const ytErr=c=>({quota:'Hết lượt tìm YouTube hôm nay. Mai thử lại, hoặc dán link bài hát.',ref:'Key đang chặn trang này. Trong Google Cloud › Credentials › key › Website restrictions, thêm: '+location.origin+location.pathname.replace(/[^/]*$/,'')+'*',off:'Dự án Google Cloud chưa bật YouTube Data API v3.',key:'API key không đúng hoặc đã bị xoá.'}[c]||'Chưa tìm được trên YouTube, kiểm tra mạng nhé.');
const muSeason=()=>season()||autoSeason(true);
/* ---- lưu file nhạc trong IndexedDB ---- */
let idbP=null;
function idb(){return idbP||(idbP=new Promise((ok,no)=>{try{const r=indexedDB.open('sochitieu-music',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}))}
const idbDo=(mode,f)=>idb().then(db=>new Promise((ok,no)=>{const tx=db.transaction('files',mode),st=tx.objectStore('files'),r=f(st);tx.oncomplete=()=>ok(r&&r.result);tx.onerror=()=>no(tx.error)}));
const idbPut=(k,v)=>idbDo('readwrite',s=>s.put(v,k)),idbGet=k=>idbDo('readonly',s=>s.get(k)),idbDel=k=>idbDo('readwrite',s=>s.delete(k));
/* ---- nhận link YouTube ---- */
function ytIdFrom(s){s=String(s||'').trim();const m=s.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|music\.youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(s)?s:'')}
const ytThumb=id=>`https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
/* ---- ảnh bìa cho file nhạc: hoàng hôn kiểu khung #474, đổi màu theo bài ---- */
function muHue(id){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))%360;return h}
function muArt(t,cls=''){if(t&&t.src==='bgm')return `<span class="mu-emo ${cls}">${esc(t.icon||'🎵')}</span>`;if(t&&t.src==='yt')return `<img class="${cls}" src="${ytThumb(t.ytId)}" alt="" loading="lazy" referrerpolicy="no-referrer">`;
  const h=t?muHue(t.id):0,u='a'+(t?t.id:'x').replace(/\W/g,'').slice(-8);
  return `<svg class="${cls}" viewBox="0 0 64 64" style="filter:hue-rotate(${h}deg)"><defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3FC8"/><stop offset=".45" stop-color="#E9508A"/><stop offset=".8" stop-color="#FF9A5C"/></linearGradient><linearGradient id="${u}u" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset="1" stop-color="#FFB25E"/></linearGradient><linearGradient id="${u}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2A8F"/><stop offset="1" stop-color="#1D1550"/></linearGradient><clipPath id="${u}c"><rect x="0" y="0" width="64" height="27"/><rect x="0" y="29" width="64" height="2.6"/><rect x="0" y="33.4" width="64" height="2"/><rect x="0" y="37" width="64" height="1.4"/></clipPath></defs><rect width="64" height="64" fill="url(#${u}s)"/><circle cx="10" cy="11" r=".8" fill="#fff" opacity=".8"/><circle cx="50" cy="8" r=".6" fill="#fff" opacity=".7"/><circle cx="32" cy="39" r="15" fill="url(#${u}u)" clip-path="url(#${u}c)"/><path d="M0 40h64v24H0Z" fill="url(#${u}e)"/><path d="M18 43.5h28M22 47h20M26 50.5h12M29 54h6" stroke="#FFB774" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></svg>`}
/* ---- trình phát: một <audio> cho file, một trình phát YouTube cho bài YouTube ---- */
const MP={cur:null,playing:false,t:0,dur:0,url:'',yt:null,ytReady:false,ytWant:null,poll:0};
const MA=new Audio();MA.preload='metadata';
/* v7: nhạc nền có trình phát riêng (BA). iPhone khoá cứng audio.volume, muốn chỉnh to nhỏ phải cho tiếng đi qua Web Audio, mà đã đi qua đó thì ẩn app là tắt tiếng:
   hợp với nhạc nền (vốn tự dừng khi ẩn app), không hợp với bài cậu tự chọn (vẫn phát khi khoá màn hình). */
const BA=new Audio();BA.preload='auto';
const mEl=()=>MP.cur&&MP.cur.src==='bgm'?BA:MA;
MA.addEventListener('timeupdate',()=>{if(MP.cur&&MP.cur.src==='file'){MP.t=MA.currentTime;MP.dur=MA.duration||MP.cur.dur||0;muTick()}});
BA.addEventListener('timeupdate',()=>{if(MP.cur&&MP.cur.src==='bgm'){MP.t=BA.currentTime;MP.dur=BA.duration||MP.cur.dur||0;muTick()}});
MA.addEventListener('loadedmetadata',()=>{const t=MP.cur;if(t&&t.src==='file'&&MA.duration&&isFinite(MA.duration)&&!t.dur){t.dur=Math.round(MA.duration);muSave()}});
MA.addEventListener('ended',()=>{if(MP.cur&&MP.cur.src==='file')muEnded()});BA.addEventListener('ended',()=>{if(MP.cur&&MP.cur.src==='bgm')muEnded()});
MA.addEventListener('play',()=>{if(!MA.src.startsWith('data:'))muState(true)});MA.addEventListener('pause',()=>{if(MP.cur&&MP.cur.src==='file')muState(false)});
BA.addEventListener('play',()=>{if(!BA.src.startsWith('data:'))muState(true)});BA.addEventListener('pause',()=>{if(MP.cur&&MP.cur.src==='bgm')muState(false)});
MA.addEventListener('error',()=>{if(MP.cur&&MP.cur.src==='file'&&MA.src&&!MA.src.startsWith('data:')){toast('Không phát được file này');muState(false)}});
function muState(on){MP.playing=on;try{navigator.audioSession&&(navigator.audioSession.type=on?'playback':'ambient')}catch(e){}
  if('mediaSession' in navigator)navigator.mediaSession.playbackState=on?'playing':'paused';muPaint();if(typeof diSync==='function')diSync()}
function muTick(){muPaintTime();if(typeof diTime==='function')diTime()}
/* YouTube IFrame API — tải khi cần lần đầu */
let ytApiP=null;
function ytApi(){return ytApiP||(ytApiP=new Promise((ok,no)=>{if(window.YT&&window.YT.Player)return ok();const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();ok()};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ytApiP=null;no(new Error('ytload'))};document.head.appendChild(s)}))}
function ytHost(){let h=$('#ytHost');if(!h){h=document.createElement('div');h.id='ytHost';h.className='ythost';h.innerHTML=`<div class="ythost-bar"><span>▶ YouTube</span><button class="ythost-x" data-act="ytFloatX" aria-label="Dừng và đóng video">✕</button></div><div class="ythost-v"><div id="ytFrame"></div></div>`;document.body.appendChild(h);ytDrag(h)}return h}
async function ytEnsure(){if(MP.yt&&MP.ytReady)return MP.yt;await ytApi();ytHost();return new Promise(ok=>{MP.yt=new YT.Player('ytFrame',{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,modestbranding:1,origin:location.origin},events:{
    onReady:()=>{MP.ytReady=true;try{MP.yt.setVolume(Math.round(MU.vol*100))}catch(e){}ok(MP.yt)},
    onStateChange:e=>{const S=YT.PlayerState;if(e.data===S.PLAYING){muState(true);ytPoll(true);const c=MP.cur;if(c&&c.src==='yt'){const d=MP.yt.getVideoData&&MP.yt.getVideoData();let ch=false;if(d&&d.title&&(!c.title||c.title==='Video YouTube')){c.title=d.title;c.artist=d.author||c.artist;ch=true}const du=Math.round(MP.yt.getDuration()||0);if(du&&!c.dur){c.dur=du;ch=true}if(ch){muSave();muPaint()}}}
      else if(e.data===S.PAUSED){muState(false);ytPoll(false)}else if(e.data===S.ENDED){ytPoll(false);muEnded()}ytPlace()},
    onError:()=>{toast('Video này không cho phát trong app khác, thử bài khác nhé');muState(false)}}})})}
function ytPoll(on){clearInterval(MP.poll);if(on)MP.poll=setInterval(()=>{if(!MP.yt||!MP.cur||MP.cur.src!=='yt')return;try{MP.t=MP.yt.getCurrentTime()||0;MP.dur=MP.yt.getDuration()||MP.cur.dur||0}catch(e){}muTick()},500)}
/* khung video: nằm đúng chỗ trong Trung tâm nhạc, hoặc nổi ở góc khi đang ở trang khác (luôn ≥ 200×200) */
let ytRaf=0;
function ytPlace(){const h=$('#ytHost');if(!h)return;const isYt=MP.cur&&MP.cur.src==='yt',stage=document.querySelector('#sheetBody .mu-stage');
  cancelAnimationFrame(ytRaf);
  if(!isYt){h.className='ythost';return}
  if(stage&&document.body.classList.contains('sh')){h.className='ythost is-stage';const f=()=>{const st=document.querySelector('#sheetBody .mu-stage');if(!st||!document.body.classList.contains('sh')){ytPlace();return}const r=st.getBoundingClientRect(),sb=$('#sheetBody').getBoundingClientRect();
      h.style.left=r.left+'px';h.style.top=r.top+'px';h.style.width=r.width+'px';h.style.height=r.height+'px';h.style.clipPath=`inset(${Math.max(0,sb.top-r.top)}px 0 ${Math.max(0,r.bottom-sb.bottom)}px 0)`;ytRaf=requestAnimationFrame(f)};f();return}
  h.style.clipPath='';if(!MP.playing&&!h.classList.contains('is-float')){h.className='ythost';return}
  if(!h.classList.contains('is-float')){h.className='ythost is-float';h.style.width='';h.style.height='';const p=LS.get('ct_ytpos',null);h.style.left=(p?Math.min(innerWidth-212,Math.max(4,p[0])):innerWidth-216)+'px';h.style.top=(p?Math.min(innerHeight-260,Math.max(4,p[1])):innerHeight-360)+'px'}}
function ytDrag(h){let d=null;const bar=h.querySelector('.ythost-bar');bar.addEventListener('pointerdown',e=>{if(!h.classList.contains('is-float')||e.target.closest('button'))return;d={x:e.clientX-h.offsetLeft,y:e.clientY-h.offsetTop};bar.setPointerCapture(e.pointerId)});
  bar.addEventListener('pointermove',e=>{if(!d)return;h.style.left=Math.min(innerWidth-212,Math.max(4,e.clientX-d.x))+'px';h.style.top=Math.min(innerHeight-250,Math.max(4,e.clientY-d.y))+'px'});
  bar.addEventListener('pointerup',()=>{if(d)LS.set('ct_ytpos',[h.offsetLeft,h.offsetTop]);d=null})}
/* ---- điều khiển chung ---- */
/* iPhone chỉ cho phát tiếng ngay trong cú chạm: phát một đoạn im lặng ngay lúc chạm để "mở khoá" <audio> */
let maUnlocked=false;const MSIL='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
function maUnlock(){if(maUnlocked)return;maUnlocked=true;try{MA.src=MSIL;const p=MA.play();p&&p.catch(()=>{maUnlocked=false})}catch(e){maUnlocked=false}}
async function muPlayId(id,opts={}){const t=muT(id);if(!t)return;if(t.src==='file')maUnlock();
  if(opts.queue){MU.q=opts.queue.slice();MU.qi=MU.q.indexOf(id)}else if(!MU.q.includes(id)){MU.q.splice(MU.qi+1,0,id);MU.qi=MU.qi+1}else MU.qi=MU.q.indexOf(id);
  MU.recent=[id,...MU.recent.filter(x=>x!==id)].slice(0,30);t.plays=(t.plays||0)+1;t.last=Date.now();muSave();
  const prev=MP.cur;MP.cur=t;MP.t=0;MP.dur=t.dur||0;
  if(prev&&prev.src!==t.src){if(prev.src==='bgm')BA.pause();else if(prev.src==='file')MA.pause();else if(MP.yt)try{MP.yt.pauseVideo()}catch(e){}}MA.loop=false;
  muMeta(t);muPaint();if(typeof diSync==='function')diSync(true);
  if(t.src==='file'){const blob=await idbGet(t.id).catch(()=>null);if(!blob){toast('Không thấy file trên máy này. Thêm lại file nhé');return}
    if(MP.url)URL.revokeObjectURL(MP.url);MP.url=URL.createObjectURL(blob);MA.src=MP.url;MA.volume=volG(MU.vol);MA.play().catch(()=>muState(false));ytPlace()}
  else{try{const p=await ytEnsure();p.loadVideoById(t.ytId);ytPlace()}catch(e){toast('Chưa tải được YouTube, kiểm tra mạng nhé')}}}
function muToggle(){const t=MP.cur;if(!t){const first=muPicks()[0];if(first)muPlayId(first);else if(typeof bgmPlay==='function')bgmPlay();return}
  if(t.src==='bgm'){if(BA.paused)bgmResume();else BA.pause();return}
  if(t.src==='file'){if(MA.paused){if(!MA.src)return muPlayId(t.id);MA.play().catch(()=>{})}else MA.pause()}
  else if(MP.yt){try{MP.playing?MP.yt.pauseVideo():MP.yt.playVideo()}catch(e){}}else muPlayId(t.id)}
function muOrder(){return MU.q.filter(id=>muT(id))}
function muNext(auto){if(MP.cur&&MP.cur.src==='bgm')return bgmStep(1);const q=muOrder();if(!q.length)return;let i=q.indexOf(MP.cur&&MP.cur.id);
  if(MU.sh&&q.length>1){let j;do j=Math.floor(Math.random()*q.length);while(j===i);i=j}else{i++;if(i>=q.length){if(auto&&MU.rp==='off'){muState(false);return}i=0}}
  muPlayId(q[i])}
function muPrev(){if(MP.t>4){muSeek(0);return}if(MP.cur&&MP.cur.src==='bgm')return bgmStep(-1);const q=muOrder();if(!q.length)return;let i=q.indexOf(MP.cur&&MP.cur.id)-1;if(i<0)i=q.length-1;muPlayId(q[i])}
function muEnded(){if(MU.rp==='one'&&MP.cur){muSeek(0);MP.cur.src==='file'?MA.play():MP.yt&&MP.yt.playVideo();return}muNext(true)}
function muSeek(s){const t=MP.cur;if(!t)return;MP.t=s;if(t.src!=='yt'){try{mEl().currentTime=s}catch(e){}}else if(MP.yt)try{MP.yt.seekTo(s,true)}catch(e){}muTick()}
function muVol(v){v=Math.max(0,Math.min(1,v));if(MP.cur&&MP.cur.src==='bgm'){BG.vol=v;bgmSave();bgmVol();return}MU.vol=v;MA.volume=volG(MU.vol);if(MP.yt)try{MP.yt.setVolume(Math.round(MU.vol*100))}catch(e){}muSave()}
function muMeta(t){if(!('mediaSession' in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:t.title||'Bài hát',artist:t.artist||'',album:'Sổ chi tiêu',artwork:t.src==='yt'?[{src:ytThumb(t.ytId),sizes:'320x180',type:'image/jpeg'}]:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});
  [['play',()=>muToggle()],['pause',()=>muToggle()],['nexttrack',()=>muNext()],['previoustrack',()=>muPrev()],['seekto',d=>muSeek(d.seekTime)]].forEach(([a,f])=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}})}catch(e){}}
function muFav(id){const t=muT(id);if(!t)return;t.fav=!t.fav;muSave();snd(t.fav?'pop':'tap')}
function muRemove(id){const t=muT(id);if(!t)return;if(MP.cur&&MP.cur.id===id){MA.pause();MA.removeAttribute('src');if(MP.yt)try{MP.yt.stopVideo()}catch(e){}MP.cur=null;muState(false);ytPlace()}
  MU.tracks=MU.tracks.filter(x=>x.id!==id);MU.q=MU.q.filter(x=>x!==id);MU.recent=MU.recent.filter(x=>x!==id);for(const k in MU.albums)MU.albums[k]=MU.albums[k].filter(x=>x!==id);
  if(t.src==='file')idbDel(id).catch(()=>{});muSave()}
/* Quick Picks: nhạc mùa (nếu có) → yêu thích → nghe gần đây → nghe nhiều */
function muPicks(){const s=muSeason(),al=(MU.albums[s]||[]).filter(muT),fav=MU.tracks.filter(t=>t.fav).map(t=>t.id),rec=MU.recent.filter(muT),most=[...MU.tracks].sort((a,b)=>(b.plays||0)-(a.plays||0)).map(t=>t.id);
  return [...new Set([...al,...rec,...fav,...most])]}
/* ---- thêm bài ---- */
async function muAddFiles(files){let n=0;for(const f of files){if(!/^audio\//.test(f.type)&&!/\.(mp3|m4a|aac|wav|ogg|flac|opus)$/i.test(f.name))continue;
  const id='f'+uid(),base=f.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').trim(),m=base.match(/^(.+?)\s+-\s+(.+)$/);
  try{await idbPut(id,f)}catch(e){toast('Máy hết chỗ hoặc trình duyệt chặn lưu file');break}
  MU.tracks.push({id,src:'file',title:m?m[2]:base,artist:m?m[1]:'',dur:0,size:f.size,added:Date.now(),fav:false,plays:0});n++}
  muSave();return n}
function muAddYt(ytId,title,artist){let t=MU.tracks.find(x=>x.src==='yt'&&x.ytId===ytId);if(t)return t;
  t={id:'y'+ytId,src:'yt',ytId,title:title||'Video YouTube',artist:artist||'YouTube',dur:0,added:Date.now(),fav:false,plays:0};MU.tracks.push(t);muSave();return t}
/* ---- tìm kiếm: thư viện lọc ngay, YouTube sau 400ms (có lưu tạm để đỡ tốn lượt) ---- */
function muLocal(q){const n=muNorm(q);if(!n)return [];const w=n.split(' ');return MU.tracks.filter(t=>{const s=muNorm(t.title+' '+t.artist);return w.every(x=>s.includes(x))}).slice(0,8)}
const ytCache=new Map();
async function muYtSearch(q){const k=muNorm(q);if(ytCache.has(k))return ytCache.get(k);const key=ytKey();if(!key)return null;
  const u=`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&videoEmbeddable=true&q=${encodeURIComponent(q)}&key=${encodeURIComponent(key)}`;
  const r=await fetch(u,{referrerPolicy:'no-referrer-when-downgrade'}),j=await r.json().catch(()=>({}));
  if(!r.ok){const e=j.error||{},all=JSON.stringify(e);throw new Error(/quota/i.test(all)?'quota':/REFERRER|referer/i.test(all)?'ref':/SERVICE_DISABLED|has not been used|is disabled/i.test(all)?'off':/key|forbidden|denied|invalid/i.test(all)?'key':'yt')}
  const tx=document.createElement('textarea'),dec=s=>{tx.innerHTML=s;return tx.value};
  const out=(j.items||[]).filter(i=>i.id&&i.id.videoId).map(i=>({ytId:i.id.videoId,title:dec(i.snippet.title),artist:dec(i.snippet.channelTitle)}));
  ytCache.set(k,out);if(ytCache.size>40)ytCache.delete(ytCache.keys().next().value);return out}

/* ===== 28-music-ui.js ===== */
/* ===== v4.1: Trung tâm nhạc ===== */
ui.mtab=ui.mtab||'lib';ui.mq='';
const MI={shuf:'<svg viewBox="0 0 24 24"><path d="M16 4h4v4M20 4l-6.5 6.5M4 20l6-6M16 20h4v-4M20 20 4 4"/></svg>',prev:'<svg viewBox="0 0 24 24"><path class="f" d="M6 5h2.4v14H6zM19 5.8v12.4c0 .7-.8 1.1-1.3.7L9.6 12.7a.9.9 0 0 1 0-1.4l8.1-6.2c.5-.4 1.3 0 1.3.7Z"/></svg>',next:'<svg viewBox="0 0 24 24"><path class="f" d="M15.6 5H18v14h-2.4zM5 5.8v12.4c0 .7.8 1.1 1.3.7l8.1-6.2a.9.9 0 0 0 0-1.4L6.3 5.1C5.8 4.7 5 5.1 5 5.8Z"/></svg>',
  rep:'<svg viewBox="0 0 24 24"><path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/></svg>',heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-8.6-9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.6 11C19 15.6 12 20 12 20Z"/></svg>',vol:'<svg viewBox="0 0 24 24"><path class="f" d="M4 9h3.5L12 5v14l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',more:'<svg viewBox="0 0 24 24"><circle class="f" cx="5" cy="12" r="1.8"/><circle class="f" cx="12" cy="12" r="1.8"/><circle class="f" cx="19" cy="12" r="1.8"/></svg>',
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',yt:'<svg viewBox="0 0 24 24"><rect class="f" x="2" y="5" width="20" height="14" rx="4" fill="#ff3b30"/><path class="f" d="M10 9v6l5-3z" fill="#fff"/></svg>'};
const EQ='<span class="u474-eq" aria-hidden="true"><i></i><i></i><i></i></span>';
function muRow(t,ctx=''){const on=MP.cur&&MP.cur.id===t.id;
  return `<div class="mu-row ${on?'is-on':''}" data-id="${esc(t.id)}"><button class="mu-rp" data-act="muPlay" data-id="${esc(t.id)}" data-ctx="${ctx}"><span class="mu-ra">${muArt(t)}</span><span class="mu-rt"><b>${esc(t.title)}</b><small>${t.src==='yt'?'<i class="mu-yt">YouTube</i> ':''}${esc(t.artist||'')}${t.dur?' · '+mfmt(t.dur):''}</small></span>${on&&MP.playing?`<span class="mu-req">${EQ}</span>`:''}</button>
  <button class="mu-ib ${t.fav?'is-fav':''}" data-act="muFav" data-id="${esc(t.id)}" aria-label="${t.fav?'Bỏ yêu thích':'Yêu thích'}" aria-pressed="${!!t.fav}">${MI.heart}</button><button class="mu-ib" data-act="muMore" data-id="${esc(t.id)}" aria-label="Thêm tuỳ chọn">${MI.more}</button></div>`}
function muGlass(){const t=MP.cur,p=MP.dur?MP.t/MP.dur:0;
  return `<!-- Lucian UX/UI Prompt #474 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#474 -->
<div class="ux u474 ${MP.playing?'is-play':''}" id="muGl"><i class="u474-gl" aria-hidden="true"></i><section class="u474-c" aria-labelledby="u474-t">
  <div class="u474-top"><div class="u474-art" aria-hidden="true">${muArt(t)}</div>
    <div class="u474-tx"><h3 class="u474-tt" id="u474-t"><span id="muTt">${esc(t?t.title:'Chưa phát bài nào')}</span>${EQ}</h3><p class="u474-ar" id="muAr">${esc(t?(t.artist||(t.src==='yt'?'YouTube':'')):'Thêm bài hoặc chọn trong Nghe nhanh')}</p></div>
    <button type="button" class="u474-pl" data-act="muToggle" aria-label="${MP.playing?'Tạm dừng':'Phát'}"><span class="u474-ic" aria-hidden="true"><i></i><i></i></span></button></div>
  <div class="u474-sk" id="muSk" role="slider" tabindex="0" aria-label="Vị trí phát" aria-valuemin="0" aria-valuemax="${Math.round(MP.dur)}" aria-valuenow="${Math.round(MP.t)}" style="--u474-p:${p.toFixed(4)}"><div class="u474-tr"><i class="u474-fi"></i></div><i class="u474-th"></i></div>
  <div class="u474-tm" aria-hidden="true"><span id="muEl">${mfmt(MP.t)}</span><span id="muRe">-${mfmt(MP.dur-MP.t)}</span></div>
  <div class="mu-ctl"><button class="mu-cb ${MU.sh?'is-on':''}" data-act="muShuf" aria-label="Phát ngẫu nhiên" aria-pressed="${MU.sh}">${MI.shuf}</button><button class="mu-cb" data-act="muPrev" aria-label="Bài trước">${MI.prev}</button><button class="mu-cb" data-act="muNext" aria-label="Bài tiếp">${MI.next}</button><button class="mu-cb ${MU.rp!=='off'?'is-on':''}" data-act="muRep" aria-label="Lặp lại: ${MU.rp==='one'?'một bài':MU.rp==='all'?'cả danh sách':'tắt'}">${MI.rep}${MU.rp==='one'?'<i class="mu-one">1</i>':''}</button><button class="mu-cb ${t&&t.fav?'is-fav':''}" data-act="muFavCur" aria-label="Yêu thích bài đang phát" ${t?'':'disabled'}>${MI.heart}</button></div>
  ${volOK||!t||t.src==='bgm'?`<label class="mu-vol"><span aria-hidden="true">${MI.vol}</span><input type="range" min="0" max="100" value="${Math.round((t&&t.src==='bgm'?BG.vol:MU.vol)*100)}" id="muVol" aria-label="Âm lượng"></label>`:`<p class="note mu-hw">Trên iPhone, bài này to nhỏ theo nút âm lượng bên hông máy.</p>`}
</section></div>`}
function musicSheet(){openSheet({title:'Nhạc',html:()=>{const s=muSeason(),sn=MSEAS.find(x=>x[0]===s),al=(MU.albums[s]||[]).filter(muT),picks=muPicks().slice(0,6).map(muT).filter(Boolean),isYt=MP.cur&&MP.cur.src==='yt';
  const tabs=`<div class="seg mu-seg">${[['lib','Thư viện'],['alb','Album mùa'],['q','Hàng đợi']].map(([k,l])=>`<button class="${ui.mtab===k?'on':''}" data-act="muTab" data-t="${k}">${l}</button>`).join('')}</div>`;
  let body='';
  if(ui.mtab==='lib')body=MU.tracks.length?[...MU.tracks].reverse().map(t=>muRow(t,'lib')).join(''):`<p class="note mu-empty">Thư viện còn trống. Thêm file nhạc trên máy hoặc tìm bài trên YouTube ở ô phía trên.</p>`;
  else if(ui.mtab==='alb')body=`<div class="mu-albs">${MSEAS.map(([k,n,e])=>{const c=(MU.albums[k]||[]).filter(muT).length;return `<button class="mu-alb ${k===s?'is-now':''}" data-act="muAlb" data-k="${k}"><span class="mu-ae">${e}</span><b>${n}</b><small>${c} bài${k===s?' · đang mùa':''}</small></button>`}).join('')}</div>`;
  else{const q=muOrder();body=q.length?q.map((id,i)=>{const t=muT(id);return `<div class="mu-qrow">${muRow(t,'q')}<button class="mu-ib mu-qx" data-act="muQx" data-i="${i}" aria-label="Bỏ khỏi hàng đợi">✕</button></div>`}).join('')+`<button class="btn ghost" data-act="muQclear">Xoá hàng đợi</button>`:`<p class="note mu-empty">Hàng đợi trống. Bấm phát một bài hoặc một album để bắt đầu.</p>`}
  return `<div class="mu">${muGlass()}${isYt?'<div class="mu-stage" aria-label="Khung video YouTube"></div>':''}
  <div class="mu-search"><span class="mu-si" aria-hidden="true">${MI.search}</span><input id="muQ" type="search" autocomplete="off" enterkeyhint="search" placeholder="Tìm bài, nghệ sĩ, dán link YouTube" value="${esc(ui.mq)}" aria-label="Tìm bài hát"><div id="muRes" class="mu-res" role="listbox"></div></div>
  <div class="mu-adds"><label class="btn ghost mu-addf">＋ Thêm file nhạc<input type="file" id="muFile" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac" multiple hidden></label></div>
  ${picks.length?`<div class="ct mu-h">Nghe nhanh</div>${al.length?`<button class="mu-seas" data-act="muPlayAlb" data-k="${s}"><span>${sn?sn[2]:'🎵'}</span><b>Phát nhạc ${esc(sn?sn[1]:'mùa này')}</b><small>${al.length} bài</small></button>`:''}<div class="mu-picks">${picks.map(t=>`<button class="mu-pk ${MP.cur&&MP.cur.id===t.id?'is-on':''}" data-act="muPlay" data-id="${esc(t.id)}" data-ctx="picks"><span class="mu-pa">${muArt(t)}</span><b>${esc(t.title)}</b></button>`).join('')}</div>`:''}
  ${tabs}<div class="mu-list">${body}</div>
  <div class="mu-foot"><button class="mu-keyrow" data-act="soundOpen"><span class="mu-ra mu-rk"><span class="mu-emo">🎶</span></span><span class="mu-rt"><b>Nhạc nền của app</b><small>${bgmOn()?esc((bgmCur()||{}).ten||"Đang bật"):"Đang tắt"} · chỉnh trong Âm thanh & nhạc nền</small></span><span class="mu-chev">›</span></button>
  <p class="note">Bài YouTube phát bằng trình phát của YouTube, khung video luôn hiện khi đang phát. Dùng tính năng YouTube nghĩa là cậu đồng ý với <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Điều khoản dịch vụ của YouTube</a> và <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Chính sách quyền riêng tư của Google</a>. File nhạc chỉ lưu trên máy này, không đồng bộ.</p></div></div>`},
  bind:()=>{muBind();ytPlace();const q=$('#muQ');if(q&&ui.mq)muSearchNow(ui.mq)}})}
/* vẽ lại phần đang phát mà không dựng lại cả màn (giữ chữ đang gõ trong ô tìm) */
function muPaint(){const g=$('#muGl');if(g){g.outerHTML=muGlass();muBindGlass()}
  document.querySelectorAll('.mu-row').forEach(r=>{const on=MP.cur&&MP.cur.id===r.dataset.id;r.classList.toggle('is-on',on);const e=r.querySelector('.mu-req');if(on&&MP.playing&&!e)r.querySelector('.mu-rp').insertAdjacentHTML('beforeend',`<span class="mu-req">${EQ}</span>`);else if((!on||!MP.playing)&&e)e.remove()});
  document.querySelectorAll('.mu-pk').forEach(b=>b.classList.toggle('is-on',!!(MP.cur&&MP.cur.id===b.dataset.id)));
  const needStage=MP.cur&&MP.cur.src==='yt',st=document.querySelector('#sheetBody .mu-stage');if(g&&needStage&&!st)$('#muGl').insertAdjacentHTML('afterend','<div class="mu-stage" aria-label="Khung video YouTube"></div>');if(st&&!needStage)st.remove();
  ytPlace();if(typeof muCard==='function')muCard()}
function muPaintTime(){const sk=$('#muSk');if(!sk||sk.classList.contains('is-drag'))return;const p=MP.dur?MP.t/MP.dur:0;sk.style.setProperty('--u474-p',Math.min(1,p).toFixed(4));sk.setAttribute('aria-valuenow',Math.round(MP.t));sk.setAttribute('aria-valuemax',Math.round(MP.dur));sk.setAttribute('aria-valuetext',mfmt(MP.t)+' / '+mfmt(MP.dur));$('#muEl').textContent=mfmt(MP.t);$('#muRe').textContent='-'+mfmt(MP.dur-MP.t)}
function muBindGlass(){const sk=$('#muSk'),v=$('#muVol');if(v)v.oninput=()=>muVol(v.value/100);if(!sk)return;let drag=false;
  const seek=x=>{const r=sk.getBoundingClientRect(),p=Math.max(0,Math.min(1,(x-r.left)/r.width));sk.style.setProperty('--u474-p',p.toFixed(4));$('#muEl').textContent=mfmt(p*MP.dur);$('#muRe').textContent='-'+mfmt(MP.dur-p*MP.dur);return p};
  sk.addEventListener('pointerdown',e=>{if(e.button!==0||!MP.cur||!MP.dur)return;drag=true;sk.classList.add('is-drag');try{sk.setPointerCapture(e.pointerId)}catch(er){}seek(e.clientX);e.preventDefault()});
  sk.addEventListener('pointermove',e=>{if(drag)seek(e.clientX)});
  const end=e=>{if(!drag)return;drag=false;sk.classList.remove('is-drag');const p=parseFloat(sk.style.getPropertyValue('--u474-p'))||0;muSeek(p*MP.dur)};
  sk.addEventListener('pointerup',end);sk.addEventListener('pointercancel',end);sk.addEventListener('lostpointercapture',end);
  sk.addEventListener('keydown',e=>{if(!MP.cur)return;const d={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,PageUp:30,PageDown:-30}[e.key];let t=MP.t;if(e.key==='Home')t=0;else if(e.key==='End')t=Math.max(0,MP.dur-1);else if(d)t=Math.max(0,Math.min(MP.dur-1,t+d));else return;e.preventDefault();muSeek(t)})}
let muQT=0;
function muBind(){muBindGlass();const q=$('#muQ'),f=$('#muFile');
  if(q)q.oninput=()=>{ui.mq=q.value;clearTimeout(muQT);muSearchNow(q.value,true)};
  if(f)f.onchange=async()=>{const n=await muAddFiles([...f.files]);f.value='';if(n){snd('save');toast('Đã thêm '+n+' bài vào thư viện');ui.mtab='lib';refreshSheet()}else toast('Không có file nhạc nào hợp lệ')}}
function muResRow(t,html){return html}
async function muSearchNow(v,typing){const box=$('#muRes');if(!box)return;v=String(v||'').trim();if(!v){box.innerHTML='';box.classList.remove('is-open');return}
  const yid=ytIdFrom(v),loc=muLocal(v);
  let h='';if(yid)h+=`<div class="mu-rh">Link YouTube</div><button class="mu-rr" data-act="muYtLink" data-y="${esc(yid)}"><span class="mu-ra"><img src="${ytThumb(yid)}" alt="" referrerpolicy="no-referrer"></span><span class="mu-rt"><b>Thêm và phát bài từ link này</b><small>${esc(yid)}</small></span></button>`;
  if(loc.length)h+=`<div class="mu-rh">Trong thư viện</div>`+loc.map(t=>`<button class="mu-rr" data-act="muPlay" data-id="${esc(t.id)}" data-ctx="lib"><span class="mu-ra">${muArt(t)}</span><span class="mu-rt"><b>${esc(t.title)}</b><small>${esc(t.artist||'')}</small></span></button>`).join('');
  const yth=!yid&&v.length>=2?(ytKey()?`<div class="mu-rh">YouTube</div><div id="muYt"><p class="note mu-rl">Đang tìm…</p></div>`:`<p class="note mu-rl">Dán link YouTube vào ô tìm để thêm bài</p>`):'';
  box.innerHTML=h+yth||'<p class="note mu-rl">Không thấy bài nào</p>';box.classList.add('is-open');
  if(!yid&&v.length>=2&&ytKey()){clearTimeout(muQT);muQT=setTimeout(async()=>{const el=$('#muYt');if(!el||ui.mq.trim()!==v)return;
    try{const r=await muYtSearch(v);if(!$('#muYt')||ui.mq.trim()!==v)return;
      $('#muYt').innerHTML=r&&r.length?r.map(x=>{const inLib=MU.tracks.some(t=>t.src==='yt'&&t.ytId===x.ytId);return `<div class="mu-rr2"><button class="mu-rr" data-act="muYtPlay" data-y="${esc(x.ytId)}" data-t="${esc(x.title)}" data-a="${esc(x.artist)}"><span class="mu-ra"><img src="${ytThumb(x.ytId)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span><span class="mu-rt"><b>${esc(x.title)}</b><small>${esc(x.artist)}</small></span></button><button class="mu-ib ${inLib?'is-fav':''}" data-act="muYtAdd" data-y="${esc(x.ytId)}" data-t="${esc(x.title)}" data-a="${esc(x.artist)}" aria-label="${inLib?'Đã có trong thư viện':'Thêm vào thư viện'}">${inLib?'✓':'＋'}</button></div>`}).join(''):'<p class="note mu-rl">Không thấy bài nào trên YouTube</p>'}
    catch(e){const m=ytErr(e.message);const el2=$('#muYt');if(el2)el2.innerHTML=`<p class="note mu-rl">${m}</p>`}},typing?400:0)}}
function muAlbSheet(k){const n=MSEAS.find(x=>x[0]===k)||[k,k,'🎵'];openSheet({title:n[2]+' '+n[1],html:()=>{const ids=(MU.albums[k]||[]).filter(muT);
  return `${ids.length?`<div class="mu-abtn"><button class="btn" data-act="muPlayAlb" data-k="${k}">▶ Phát tất cả</button><button class="btn ghost" data-act="muPlayAlb" data-k="${k}" data-sh="1">Phát ngẫu nhiên</button></div>`:''}
  <div class="mu-list">${ids.length?ids.map(id=>`<div class="mu-qrow">${muRow(muT(id),'alb:'+k)}<button class="mu-ib mu-qx" data-act="muAlbX" data-k="${k}" data-id="${esc(id)}" aria-label="Bỏ khỏi album">✕</button></div>`).join(''):`<p class="note mu-empty">Album còn trống. Bấm “Thêm bài” để chọn từ thư viện.</p>`}</div>
  <button class="btn ghost" data-act="muAlbPick" data-k="${k}">＋ Thêm bài từ thư viện</button>`},bind:muBind})}
function muAlbPick(k){const sel=new Set(MU.albums[k]||[]);openSheet({title:'Chọn bài',html:()=>MU.tracks.length?`<div class="mu-pick">${[...MU.tracks].reverse().map(t=>`<label class="mu-chk"><input type="checkbox" value="${esc(t.id)}" ${sel.has(t.id)?'checked':''}><span class="mu-ra">${muArt(t)}</span><span class="mu-rt"><b>${esc(t.title)}</b><small>${esc(t.artist||'')}</small></span></label>`).join('')}</div><button class="btn" data-act="muAlbSave" data-k="${k}">Lưu album</button>`:`<p class="note mu-empty">Thư viện còn trống, thêm bài trước nhé.</p>`})}
function muMoreSheet(id){const t=muT(id);if(!t)return;openSheet({title:t.title,html:()=>`<div class="list">
  <button class="row" data-act="muQadd" data-id="${esc(id)}"><span class="rt"><b>Phát tiếp theo</b></span></button>
  <div class="ct" style="margin:12px 2px 6px">Thêm vào album mùa</div><div class="mu-albs sm">${MSEAS.map(([k,n,e])=>{const on=(MU.albums[k]||[]).includes(id);return `<button class="mu-alb ${on?'is-in':''}" data-act="muToAlb" data-k="${k}" data-id="${esc(id)}"><span class="mu-ae">${e}</span><b>${n}</b><small>${on?'✓ Đã thêm':'Thêm'}</small></button>`}).join('')}</div>
  ${t.src==='yt'?`<a class="row" href="https://www.youtube.com/watch?v=${esc(t.ytId)}" target="_blank" rel="noopener"><span class="rt"><b>Mở trên YouTube</b></span></a>`:''}
  <button class="row" data-act="muDel" data-id="${esc(id)}" style="color:var(--danger)"><span class="rt"><b>Xoá khỏi thư viện</b></span></button></div>`})}
function muKeySheet(){openSheet({title:'Tìm trên YouTube',html:()=>`<p class="note">Dán YouTube API key để tìm bài ngay trong ô tìm kiếm. Key miễn phí, tạo trong Google Cloud (xem HUONG-DAN.md › Âm nhạc). Mỗi ngày tìm được khoảng 100 lần.</p>
  <input class="inp" id="ytK" placeholder="AIza…" value="${esc(MU.ytKey||'')}" autocomplete="off" spellcheck="false">${window.SO_CONFIG&&window.SO_CONFIG.youtubeKey?'<p class="note">Đang có key trong config.js. Key nhập ở đây sẽ được ưu tiên.</p>':''}
  <div class="err" id="ytKe"></div><button class="btn" data-act="muKeySave">Lưu</button>${MU.ytKey?'<button class="btn ghost" data-act="muKeyDel">Xoá key</button>':''}`})}
/* thẻ nhạc nhỏ ở đầu tab Tiện ích */
function muCardHtml(){const t=MP.cur;return `<button class="mu-card" data-act="musicOpen" id="muCard"><span class="mu-ca">${t?muArt(t):'<span class="mu-cn">🎵</span>'}</span><span class="mu-rt"><b>${t?esc(t.title):'Trung tâm nhạc'}</b><small>${t?(MP.playing?'Đang phát':'Tạm dừng')+(t.artist?' · '+esc(t.artist):''):'Tìm bài, album theo mùa, nghe khi ghi chép'}</small></span>${t&&MP.playing?`<span class="mu-req">${EQ}</span>`:'<span class="mu-chev">›</span>'}</button>`}
function muCard(){const c=$('#muCard');if(c)c.outerHTML=muCardHtml()}
Object.assign(A,{
  musicOpen:musicSheet,muToggle:()=>{snd('tap');muToggle()},muNext:()=>muNext(),muPrev:()=>muPrev(),
  muShuf(){MU.sh=!MU.sh;muSave();muPaint()},muRep(){MU.rp={off:'all',all:'one',one:'off'}[MU.rp];muSave();muPaint()},
  muFavCur(){if(MP.cur){muFav(MP.cur.id);muPaint();document.querySelectorAll(`.mu-row[data-id="${MP.cur.id}"] [data-act=muFav]`).forEach(b=>b.classList.toggle('is-fav',!!MP.cur.fav))}},
  muFav(el){muFav(el.dataset.id);const t=muT(el.dataset.id);el.classList.toggle('is-fav',!!t.fav);el.setAttribute('aria-pressed',!!t.fav);if(MP.cur&&MP.cur.id===t.id)muPaint()},
  muPlay(el){const id=el.dataset.id,c=el.dataset.ctx||'';const queue=c==='lib'?[...MU.tracks].reverse().map(t=>t.id):c==='picks'?muPicks():c.startsWith('alb:')?(MU.albums[c.slice(4)]||[]).filter(muT):null;muPlayId(id,queue?{queue}:{})},
  muTab(el){ui.mtab=el.dataset.t;refreshSheet()},muMore(el){muMoreSheet(el.dataset.id)},
  muQx(el){const q=muOrder(),id=q[+el.dataset.i];MU.q=q.filter((x,i)=>i!==+el.dataset.i);MU.qi=MU.q.indexOf(MP.cur&&MP.cur.id);muSave();refreshSheet();if(!id)return},
  muQclear(){MU.q=MP.cur?[MP.cur.id]:[];MU.qi=MP.cur?0:-1;muSave();refreshSheet()},
  muQadd(el){const id=el.dataset.id;MU.q=MU.q.filter(x=>x!==id);const i=MU.q.indexOf(MP.cur&&MP.cur.id);MU.q.splice(i+1,0,id);MU.qi=MU.q.indexOf(MP.cur&&MP.cur.id);muSave();popSheet();toast('Sẽ phát tiếp theo')},
  muToAlb(el){const k=el.dataset.k,id=el.dataset.id,a=MU.albums[k]=MU.albums[k]||[];const i=a.indexOf(id);i>=0?a.splice(i,1):a.push(id);muSave();snd('tap');refreshSheet()},
  muDel(el){const id=el.dataset.id;ask('Xoá bài này khỏi thư viện?'+(muT(id)&&muT(id).src==='file'?'<br><small>File nhạc trên máy cũng bị xoá.</small>':''),'Xoá',()=>{muRemove(id);snd('del');popSheet();popSheet();refreshSheet()})},
  muAlb(el){muAlbSheet(el.dataset.k)},muAlbPick(el){muAlbPick(el.dataset.k)},
  muAlbSave(el){const k=el.dataset.k;MU.albums[k]=[...document.querySelectorAll('.mu-pick input:checked')].map(i=>i.value);muSave();snd('save');popSheet()},
  muAlbX(el){const k=el.dataset.k;MU.albums[k]=(MU.albums[k]||[]).filter(x=>x!==el.dataset.id);muSave();refreshSheet()},
  muPlayAlb(el){const k=el.dataset.k,ids=(MU.albums[k]||[]).filter(muT);if(!ids.length)return toast('Album còn trống');if(el.dataset.sh){MU.sh=true;muSave()}const first=el.dataset.sh?ids[Math.floor(Math.random()*ids.length)]:ids[0];muPlayId(first,{queue:ids})},
  muYtLink(el){const t=muAddYt(el.dataset.y);ui.mq='';muPlayId(t.id);refreshSheet()},
  muYtPlay(el){const t=muAddYt(el.dataset.y,el.dataset.t,el.dataset.a);muPlayId(t.id);muPaint()},
  muYtAdd(el){if(MU.tracks.some(t=>t.src==='yt'&&t.ytId===el.dataset.y))return;muAddYt(el.dataset.y,el.dataset.t,el.dataset.a);el.textContent='✓';el.classList.add('is-fav');snd('pop');toast('Đã thêm vào thư viện')},
  muKey:muKeySheet,
  async muKeySave(){const k=$('#ytK').value.trim(),er=$('#ytKe');if(!k){er.textContent='Chưa nhập key';return}if(!/^AIza[\w-]{30,}$/.test(k)){er.textContent='Key YouTube thường bắt đầu bằng AIza…, kiểm tra lại nhé';return}MU.ytKey=k;muSave();ytCache.clear();
    try{await muYtSearch('test music');snd('save');toast('Đã lưu key, tìm thử được rồi');popSheet()}catch(e){if(e.message==='quota'){snd('save');toast('Đã lưu key (hôm nay đã hết lượt tìm)');popSheet();return}MU.ytKey='';muSave();er.textContent=ytErr(e.message)}},
  muKeyDel(){MU.ytKey='';muSave();ytCache.clear();popSheet()},
  ytFloatX(){if(MP.yt)try{MP.yt.pauseVideo()}catch(e){}const h=$('#ytHost');if(h)h.className='ythost'}
});
/* đóng/mở màn khác thì khung video YouTube tự chuyển chỗ */
{const _cs=closeSheet;closeSheet=function(){_cs.apply(this,arguments);setTimeout(ytPlace,0)}}
{const _ss=showSheet;showSheet=function(){_ss.apply(this,arguments);setTimeout(ytPlace,0)}}

/* ===== 29-island.js ===== */
/* ===== v4.1: Dynamic Island — pill đen ở đầu màn hình: nhạc đang phát, đồng bộ, thông báo =====
   Port từ Lucian UX/UI Prompt #459 (MIT). Chạm để mở rộng, vuốt ngang để đổi hoạt động. */
const DIS={c:[206,36,18],sc:[150,36,18],me:[316,160,46],se:[316,84,42]};
const DI={act:'sync',ex:false,note:null,noteT:0,down:null,swiped:false};
/* v6: bật/tắt trong Cài đặt › Giao diện. Mặc định tắt vì che mất tiêu đề và trùng với đảo thật trên iPhone. Tắt rồi thì thông báo hiện dạng thẻ nhỏ, nhạc có nút tròn cạnh ảnh đại diện. */
let ISL=LS.get('ct_island',false);
function diUnmount(){const r=$('#di');if(r)r.remove();clearTimeout(DI.noteT);Object.assign(DI,{ex:false,note:null});document.body.classList.remove('has-di')}
const hmHtml=()=>MP.cur&&!ISL?`<button type="button" class="hm ${MP.playing?'on':''}" data-act="hmOpen" aria-label="Nhạc: ${esc(MP.cur.title)}"><span class="hm-a">${muArt(MP.cur)}</span><span class="hm-e" aria-hidden="true"><i></i><i></i><i></i></span></button>`:'';
function hmPaint(){const h=$('#hm');if(h){const x=hmHtml();if(h._x!==x){h._x=x;h.innerHTML=x}}}
const diActs=()=>[...(MP.cur?['music']:[]),'sync'];
function diMount(){if(!ISL){if($('#di'))diUnmount();return}if($('#di'))return;const r=document.createElement('div');r.id='di';r.className='ux u459';
  r.innerHTML=`<!-- Lucian UX/UI Prompt #459 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#459 -->
<div class="u459-at"><div class="u459-i">
  <button type="button" class="u459-tap" aria-expanded="false"></button>
  <div class="u459-v u459-cp u459-scp" data-v="sc"><i class="dot" id="sdot"></i><span class="u459-sl" id="stxt"></span></div>
  <div class="u459-v u459-xp" data-v="se"><div class="u459-who"><span class="u459-sic" aria-hidden="true">☁️</span><span class="u459-wt"><small id="diSs">Đồng bộ</small><b id="diSb"></b></span></div>
    <div class="u459-bs"><button type="button" class="u459-cb is-gry" data-a="syncNow" aria-label="Đồng bộ ngay"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="u459-st" d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/></svg></button><button type="button" class="u459-cb is-org" data-a="stat" aria-label="Xem chi tiết đồng bộ"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="u459-st" d="M9 6l6 6-6 6"/></svg></button></div></div>
  <div class="u459-v u459-cp" data-v="mc"><span class="u459-art" aria-hidden="true"></span><span class="u459-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
  <div class="u459-v u459-mx" data-v="me">
    <div class="u459-mt"><button type="button" class="u459-open" data-a="open" aria-label="Mở Trung tâm nhạc"><span class="u459-art is-lg" aria-hidden="true"></span><span class="u459-mi"><b class="u459-song"></b><small class="u459-artist"></small></span></button><span class="u459-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
    <div class="u459-pg" aria-hidden="true"><small class="u459-p0">0:00</small><span class="u459-bar"><i></i></span><small class="u459-p1">-0:00</small></div>
    <div class="u459-ctl"><button type="button" data-a="prev" aria-label="Bài trước"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="u459-fl" d="M3.5 6.6v10.8c0 .6.6.9 1.1.6l7.4-5.2v4.6c0 .6.6.9 1.1.6l7.6-5.4c.4-.3.4-.9 0-1.2L13.1 6c-.5-.3-1.1 0-1.1.6v4.6L4.6 6c-.5-.3-1.1 0-1.1.6Z"/></svg></button><button type="button" data-a="play" class="is-big" aria-label="Phát"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="u459-fl" d="M8 5.6v12.8c0 .6.6.9 1.1.6l9.9-6.4c.5-.3.5-.9 0-1.2L9.1 5c-.5-.3-1.1 0-1.1.6Z"/></svg></button><button type="button" data-a="next" aria-label="Bài tiếp"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="u459-fl" d="M3.5 6.6v10.8c0 .6.6.9 1.1.6l7.4-5.2v4.6c0 .6.6.9 1.1.6l7.6-5.4c.4-.3.4-.9 0-1.2L13.1 6c-.5-.3-1.1 0-1.1.6v4.6L4.6 6c-.5-.3-1.1 0-1.1.6Z"/></svg></button></div></div>
  <div class="u459-v u459-cp u459-ncp" data-v="nc"><span class="u459-nic" aria-hidden="true">✓</span><span class="u459-nt"></span></div>
</div></div><p class="u459-live" role="status"></p>`;
  document.body.appendChild(r);diWire(r);document.body.classList.add('has-di');diSync()}
function diKey(){if(DI.note)return 'nc';return DI.act==='music'?(DI.ex?'me':'mc'):(DI.ex?'se':'sc')}
function diLabel(){if(DI.note)return DI.note;if(DI.act==='music'&&MP.cur)return (MP.playing?'Đang phát ':'Tạm dừng ')+MP.cur.title+(DI.ex?', đang mở rộng':'');return 'Đồng bộ: '+stLabel()+(DI.ex?', đang mở rộng':'')}
function diRender(announce){const r=$('#di');if(!r)return;const k=diKey(),isl=r.querySelector('.u459-i'),tap=r.querySelector('.u459-tap');
  let sz=DI.ex?DIS[k]:k==='mc'?DIS.c:DIS.sc;
  if(k==='nc'){const t=r.querySelector('.u459-nt');t.textContent=DI.note;sz=[Math.min(Math.max(150,t.scrollWidth+58),Math.min(340,innerWidth-24)),36,18]}
  r.querySelectorAll('.u459-v').forEach(l=>l.classList.toggle('is-on',l.dataset.v===k));
  if(DI.ex)sz=[Math.min(sz[0],innerWidth-20),sz[1],sz[2]];
  isl.style.width=sz[0]+'px';isl.style.height=sz[1]+'px';isl.style.borderRadius=sz[2]+'px';
  tap.setAttribute('aria-expanded',DI.ex?'true':'false');tap.setAttribute('aria-label',diLabel());if(announce)r.querySelector('.u459-live').textContent=diLabel()}
function diPaintMusic(){const r=$('#di');if(!r||!MP.cur)return;const t=MP.cur;
  r.querySelectorAll('.u459-art').forEach(a=>{a.innerHTML=muArt(t);a.classList.toggle('has-img',true)});
  r.querySelector('.u459-song').textContent=t.title;r.querySelector('.u459-artist').textContent=t.artist||(t.src==='yt'?'YouTube':'');
  r.querySelector('.u459-i').classList.toggle('is-paused',!MP.playing);const mp=r.querySelector('[data-a="play"]');mp.setAttribute('aria-label',MP.playing?'Tạm dừng':'Phát');
  mp.querySelector('path').setAttribute('d',MP.playing?'M7 5h3.2v14H7zM13.8 5H17v14h-3.2z':'M8 5.6v12.8c0 .6.6.9 1.1.6l9.9-6.4c.5-.3.5-.9 0-1.2L9.1 5c-.5-.3-1.1 0-1.1.6Z');diTime()}
function diTime(){const r=$('#di');if(!r||!MP.cur)return;r.querySelector('.u459-p0').textContent=mfmt(MP.t);r.querySelector('.u459-p1').textContent='-'+mfmt(MP.dur-MP.t);r.querySelector('.u459-bar i').style.setProperty('--u459-p',(MP.dur?Math.min(100,MP.t/MP.dur*100):0).toFixed(2)+'%')}
function diPaintSync(){const r=$('#di');if(!r)return;const b=r.querySelector('#diSb'),s=r.querySelector('#diSs');if(b)b.textContent=stLabel();if(s)s.textContent=typeof syncAgo==='function'&&cloud()?('Lần gần nhất: '+syncAgo()):'Dữ liệu trên máy'}
/* gọi khi nhạc/đồng bộ đổi trạng thái. force: vừa bấm phát bài mới thì chuyển sang hoạt động nhạc */
function diSync(force){hmPaint();if(!$('#di'))return;if(force&&MP.cur)DI.act='music';if(!diActs().includes(DI.act)){DI.act='sync';DI.ex=false}diPaintMusic();diPaintSync();diRender(false)}
function diNote(m){if(!$('#di')||document.body.classList.contains('gated'))return false;DI.note=String(m).replace(/\s*✓\s*$/,'');clearTimeout(DI.noteT);diRender(true);DI.noteT=setTimeout(()=>{DI.note=null;diRender(false)},2600);return true}
function diGo(dir){const a=diActs();if(a.length<2)return;DI.act=a[(a.indexOf(DI.act)+dir+a.length)%a.length];DI.ex=false;diRender(true);
  const at=$('#di .u459-at');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&at.animate)at.animate([{transform:'translateX('+(dir*14)+'px)'},{transform:'translateX('+(-dir*4)+'px)',offset:.55},{transform:'none'}],{duration:520,easing:'ease-out'})}
function diWire(root){const at=root.querySelector('.u459-at'),isl=root.querySelector('.u459-i'),tap=root.querySelector('.u459-tap');
  const ACT={prev:()=>muPrev(),next:()=>muNext(),play:()=>muToggle(),open:()=>{DI.ex=false;diRender(false);musicSheet()},syncNow:()=>A.syncNow(),stat:()=>{DI.ex=false;diRender(false);A.stat()}};
  root.addEventListener('click',e=>{const bt=e.target.closest('.u459-v button');if(!bt||!ACT[bt.dataset.a])return;e.stopPropagation();ACT[bt.dataset.a]()});
  isl.addEventListener('click',e=>{if(e.target.closest('.u459-v button'))return;if(DI.swiped){DI.swiped=false;return}if(DI.note){DI.note=null;clearTimeout(DI.noteT)}DI.ex=!DI.ex;if(DI.ex)snd('tap');diRender(true)});
  tap.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();diGo(e.key==='ArrowRight'?1:-1)}else if(e.key==='Escape'&&DI.ex){e.preventDefault();e.stopPropagation();DI.ex=false;diRender(true)}});
  isl.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('.u459-v button'))return;DI.down={x:e.clientX,dx:0,id:e.pointerId,cap:false};isl.classList.add('is-press');at.classList.add('is-drag')});
  isl.addEventListener('pointermove',e=>{const d=DI.down;if(!d)return;d.dx=e.clientX-d.x;const r=Math.sign(d.dx)*Math.min(48,Math.abs(d.dx)*.4);at.style.transform='translateX('+r.toFixed(1)+'px)';if(Math.abs(d.dx)>8){isl.classList.remove('is-press');if(!d.cap){d.cap=true;try{isl.setPointerCapture(d.id)}catch(er){}}}});
  const up=()=>{const d=DI.down;if(!d)return;DI.down=null;isl.classList.remove('is-press');at.classList.remove('is-drag');at.style.transform='';if(Math.abs(d.dx)>36){DI.swiped=true;setTimeout(()=>{DI.swiped=false},0);diGo(d.dx<0?1:-1)}};
  isl.addEventListener('pointerup',up);isl.addEventListener('pointercancel',up);isl.addEventListener('lostpointercapture',up);isl.addEventListener('pointerleave',()=>{if(DI.down&&!DI.down.cap)up()});
  document.addEventListener('pointerdown',e=>{if(DI.ex&&!e.target.closest('#di')){DI.ex=false;diRender(false)}},true);
  isl.style.transition='none';diRender(false);void isl.offsetWidth;isl.style.transition=''}
/* thông báo nhỏ của app giờ hiện trong Dynamic Island */
{const _t=toast;toast=function(m){if(!diNote(m))_t(m)}}
{const _s=setStatus;setStatus=function(){const r=_s.apply(this,arguments);try{diPaintSync();diRender(false)}catch(e){}return r}}
/* gắn đảo khi đã vào app (không hiện ở màn chào/PIN) */
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(cfg){diMount();const d=$('#sdot'),t=$('#stxt');if(d){d.className='dot '+status;t.textContent=stLabel()}diSync()}}catch(e){}return x}}
A.islTg=function(){ISL=!ISL;LS.set('ct_island',ISL);ISL?diMount():diUnmount();render();if($('#sheet')&&document.body.classList.contains('sh'))refreshSheet();toast(ISL?'Đã bật Dynamic Island':'Đã tắt Dynamic Island')};
A.hmOpen=function(){musicSheet()};

/* ===== 30-bgm.js ===== */
/* ===== v4.1: Nhạc nền của app + nhiều kiểu hiệu ứng âm thanh, gộp chung trong Cài đặt › Âm thanh & nhạc nền =====
   v7: có sẵn một bản nhạc soạn riêng cho app (BGMINE). Nhạc cậu tự thêm vẫn đặt trong music/ và liệt kê ở music/danh-sach.json.
   Lần đầu phát thì tải về và lưu trong bộ nhớ riêng (chitieu-bgm) để lần sau nghe được khi không có mạng. */
const BGMINE=[{file:'chieu-may.mp3',ten:'Chiều mây',icon:'☁️',own:1}];
const BGDEF={on:true,file:BGMINE[0].file,vol:.5,all:false,v:7};
/* iPhone không cho trang web chỉnh audio.volume: đặt số nào đọc lại cũng ra 1 */
const volOK=(()=>{try{const a=new Audio();a.volume=.37;return Math.abs(a.volume-.37)<.02}catch(e){return true}})();
const volG=v=>{v=Math.max(0,Math.min(1,+v||0));return v*v};   // tai người nghe theo cấp số nhân: kéo nửa thanh thì nghe nhỏ đi khoảng một nửa
let BG=(()=>{const o=LS.get('ct_bgm',null);if(!o)return{...BGDEF};if(o.v===7)return{...BGDEF,...o};
  // từ bản cũ: chuyển sang bản nhạc có sẵn một lần, giữ độ to như cũ (trên iPhone số cũ chưa từng có tác dụng nên về mức vừa)
  const n={...BGDEF,on:o.on!==false,all:!!o.all,vol:volOK?Math.round(Math.sqrt(Math.max(0,Math.min(1,+o.vol||0)))*20)/20:BGDEF.vol};LS.set('ct_bgm',n);return n})();
const bgmSave=()=>LS.set('ct_bgm',BG);
const bgmWeb=()=>!(location.protocol==='file:'||/googleusercontent|script\.google/.test(location.host));
let BGL=bgmWeb()?LS.get('ct_bgmlist',[]):[],bgmTried=false;
const bgmOn=()=>!!BG.on&&BGL.length>0;
const bgmIdx=()=>Math.max(0,BGL.findIndex(s=>s.file===BG.file));
const bgmCur=()=>BGL[bgmIdx()]||null;
const bgmUrl=f=>'music/'+String(f).split('/').map(encodeURIComponent).join('/');
async function bgmLoadList(){if(bgmTried)return BGL;bgmTried=true;if(!bgmWeb())return BGL;let L=[];
  try{const r=await fetch('music/danh-sach.json',{cache:'no-cache'});if(r.ok){const j=await r.json();L=(Array.isArray(j)?j:(j.baiHat||j.songs||[])).map(x=>typeof x==='string'?{file:x}:x).filter(x=>x&&x.file)
      .map(x=>({file:String(x.file),ten:String(x.ten||x.name||String(x.file).replace(/\.[^.]+$/,'').replace(/[-_]/g,' ')),icon:String(x.icon||'🎵')}))}}
  catch(e){if(!navigator.onLine&&BGL.length)return BGL}
  BGL=[...BGMINE.filter(m=>!L.some(x=>x.file===m.file)),...L];LS.set('ct_bgmlist',BGL);if(BG.on&&!(navigator.connection&&navigator.connection.saveData))setTimeout(()=>{const s=bgmCur();if(s&&!MP.cur)bgmLoad(s).catch(()=>{})},1500);return BGL}
async function bgmBlob(url){let c=null;try{c=await caches.open('chitieu-bgm');const hit=await c.match(url);if(hit)return hit.blob()}catch(e){}
  const r=await fetch(url);if(!r.ok)throw new Error('bgm404');if(c)try{await c.put(url,r.clone())}catch(e){}return r.blob()}
/* tải sẵn bài đang chọn: lúc chạm là phát được ngay (iPhone chỉ cho phát tiếng ngay trong cú chạm) */
let BU={file:'',url:''};
const bgmHas=s=>BU.file===s.file&&BU.url;
async function bgmLoad(s){if(bgmHas(s))return BU.url;const b=await bgmBlob(bgmUrl(s.file));if(bgmHas(s))return BU.url;const old=BU.url;BU={file:s.file,url:URL.createObjectURL(b)};if(old)setTimeout(()=>URL.revokeObjectURL(old),4000);return BU.url}
/* đường tiếng: máy cho chỉnh volume thì chỉnh thẳng, không thì cho qua bộ khuếch đại */
let bgG=null;
function bgmRoute(){if(volOK||bgG)return;const a=actx();if(!a)return;try{const n=a.createMediaElementSource(BA);bgG=a.createGain();n.connect(bgG);bgG.connect(a.destination)}catch(e){bgG=null}}
let bgFt=0;
function bgmVol(fade){const g=volG(BG.vol);clearInterval(bgFt);
  if(bgG){const t=AC.currentTime,p=bgG.gain;p.cancelScheduledValues(t);if(fade){p.setValueAtTime(0,t);p.linearRampToValueAtTime(g,t+1.4)}else p.setTargetAtTime(g,t,.04);return}
  if(!fade){BA.volume=g;return}let k=0;BA.volume=0;bgFt=setInterval(()=>{k++;BA.volume=Math.min(1,g*k/14);if(k>=14)clearInterval(bgFt)},100)}
function bgmResume(){bgmRoute();if(AC&&AC.state!=='running'&&bgG)AC.resume().catch(()=>{});return BA.play().catch(()=>{})}
async function bgmPlay(i){if(!BGL.length)await bgmLoadList();if(!BGL.length)return false;if(typeof i==='number'){BG.file=BGL[(i+BGL.length)%BGL.length].file;bgmSave()}
  const s=bgmCur();if(!s)return false;bgmRoute();if(AC&&bgG&&AC.state!=='running')AC.resume().catch(()=>{});
  if(!bgmHas(s)){try{BA.src=MSIL;BA.play().catch(()=>{})}catch(e){}}   // chưa tải xong: phát một đoạn im lặng để giữ quyền phát của cú chạm này
  if(MP.cur&&MP.cur.src==='yt'&&MP.yt)try{MP.yt.pauseVideo()}catch(e){}if(MP.cur&&MP.cur.src==='file')MA.pause();
  const id='bgm:'+s.file;MP.cur={id,src:'bgm',title:s.ten,artist:'Nhạc nền',icon:s.icon,dur:0};MP.t=0;MP.dur=0;muMeta(MP.cur);muPaint();if(typeof diSync==='function')diSync(true);
  try{const u=bgmHas(s)||await bgmLoad(s);if(!MP.cur||MP.cur.id!==id)return false;BA.src=u;BA.loop=!BG.all;bgmVol(true);await BA.play();return true}
  catch(e){if(!MP.cur||MP.cur.id!==id)return false;
    if(e&&e.name==='NotAllowedError'){MP.cur=null;muState(false);return 'deny'}   // trình duyệt chưa cho phát: chờ lần chạm sau
    if(e&&e.message==='bgm404'){if(s.own&&BGL.length>1){BGL=BGL.filter(x=>x.file!==s.file);BG.file=BGL[0].file;LS.set('ct_bgmlist',BGL);return bgmPlay()}toast('Không thấy file '+s.file+' trong thư mục music')}
    muState(false);return false}}
function bgmStep(d){return bgmPlay(bgmIdx()+d)}
function bgmStop(){if(MP.cur&&MP.cur.src==='bgm'){BA.pause();MP.cur=null;muState(false);muPaint();if(typeof diSync==='function')diSync()}}
/* phát lần lượt: hết bài thì sang bài sau */
{const _e=muEnded;muEnded=function(){if(MP.cur&&MP.cur.src==='bgm'){if(BG.all&&!BA.src.startsWith('data:'))bgmStep(1);return}return _e.apply(this,arguments)}}
/* tự tạm dừng nhạc nền khi ẩn app, quay lại thì phát tiếp (nhạc cậu tự chọn trong Trung tâm nhạc thì vẫn phát) */
let bgmHid=false;
document.addEventListener('visibilitychange',()=>{if(!MP.cur||MP.cur.src!=='bgm')return;if(document.hidden){if(!BA.paused){bgmHid=true;BA.pause()}}else if(bgmHid){bgmHid=false;bgmResume()}});
/* nhường tiếng cho lúc thu giọng nói: tạm dừng rồi phát tiếp */
let bgmDuck=0;
function bgmHush(on){if(on){if(!bgmDuck&&MP.cur&&MP.playing&&MP.cur.src!=='yt'){bgmDuck=MP.cur.src==='bgm'?1:2;mEl().pause()}return}const d=bgmDuck;bgmDuck=0;if(d===1&&MP.cur&&MP.cur.src==='bgm')bgmResume();else if(d===2&&MP.cur&&MP.cur.src==='file')MA.play().catch(()=>{})}
/* tự phát khi mở app: chờ lần chạm đầu tiên (trình duyệt cấm tự phát có tiếng). Chưa được thì thử lại ở lần chạm sau. */
let bgmAutoDone=false,bgmAutoBusy=false;
async function bgmAuto(){if(bgmAutoDone||bgmAutoBusy||!BG.on||MP.cur||!cfg||document.body.classList.contains('gated'))return;if(!BGL.length){bgmLoadList();return}bgmAutoBusy=true;const r=await bgmPlay();bgmAutoBusy=false;if(r!=='deny')bgmAutoDone=true}
{const EV=['pointerup','touchend','click','keydown'],go=e=>{if(bgmAutoDone){EV.forEach(n=>document.removeEventListener(n,go,true));return}const t=e&&e.target;if(t&&t.closest){if(t.closest('#gate,[data-act=voGo]'))return;if(t.closest('#di,.mu,#muCard,.sfx2,[data-act=soundOpen]')){if(e.type==='click')bgmAutoDone=true;return}}bgmAuto()};EV.forEach(n=>document.addEventListener(n,go,true))}
/* cuộc gọi, Siri… có thể làm Web Audio ngủ: chạm lại là thức */
document.addEventListener('pointerup',()=>{if(AC&&AC.state!=='running'&&(sndOn||(bgG&&!BA.paused)))AC.resume().catch(()=>{})},true);
setTimeout(bgmLoadList,1200);
/* ---- các kiểu hiệu ứng âm thanh ---- */
const coin=(f,t0,g)=>{tone(f,t0,.45,{g});tone(f*2.76,t0,.3,{g:g*.45});tone(f*5.4,t0,.14,{g:g*.22})};
const wood=(f,t0,g)=>{tone(f,t0,.07,{type:'triangle',g,f2:f*.72});hiss(t0,.03,g*.35,f*2.2)};
const bub=(f,t0,g)=>tone(f,t0,.1,{g,f2:f*2.3,bend:.55});
const chime=(f,t0,g)=>{tone(f,t0,.7,{g,att:.02});tone(f*2,t0+.01,.5,{g:g*.25,att:.02})};
const SNDP={
  keo:{name:'Kẹo ngọt',icon:'🍬',s:SND},
  xu:{name:'Xu kim loại leng keng',icon:'🪙',s:{tap:()=>coin(2400,0,.06),save:()=>{coin(1568,0,.18);coin(2093,.08,.16)},income:()=>{[1319,1568,2093,2637].forEach((f,i)=>coin(f,i*.06,.14));hiss(.28,.3,.05,8000)},
    del:()=>{coin(880,0,.14);tone(500,.05,.2,{g:.12,f2:200,type:'triangle'})},err:()=>{coin(392,0,.16);coin(370,.12,.14)},sync:()=>coin(2637,0,.1),win:()=>{[1047,1319,1568,2093,2637,3136].forEach((f,i)=>coin(f,i*.07,.13))},unlock:()=>{coin(1760,0,.12);coin(2349,.07,.12)},pop:()=>coin(1976,0,.1)}},
  go:{name:'Gõ gỗ & bong bóng',icon:'🫧',s:{tap:()=>wood(700,0,.16),save:()=>{bub(600,0,.22);bub(900,.08,.2)},income:()=>{[500,700,950,1250].forEach((f,i)=>bub(f,i*.07,.18))},del:()=>{wood(420,0,.22);wood(300,.07,.18)},err:()=>{wood(260,0,.25);wood(220,.1,.22)},
    sync:()=>bub(1100,0,.12),win:()=>{[500,650,800,1000,1250,1500].forEach((f,i)=>bub(f,i*.08,.17))},unlock:()=>{wood(900,0,.14);bub(1000,.06,.14)},pop:()=>bub(800,0,.16)}},
  mem:{name:'Chuông gió nhẹ nhàng',icon:'🎐',s:{tap:()=>tone(1200,0,.08,{g:.06}),save:()=>{chime(1047,0,.12);chime(1568,.12,.1)},income:()=>{[784,1047,1319,1568].forEach((f,i)=>chime(f,i*.12,.09))},del:()=>chime(523,0,.12),err:()=>{chime(330,0,.13);chime(311,.15,.12)},
    sync:()=>chime(1760,0,.07),win:()=>{[659,784,1047,1319,1568,2093].forEach((f,i)=>chime(f,i*.11,.09))},unlock:()=>chime(1319,0,.1),pop:()=>chime(1175,0,.08)}}};
let sndPack=LS.get('ct_sndpack','keo');if(!SNDP[sndPack])sndPack='keo';
snd=function(k){if(!sndOn)return;try{const p=SNDP[sndPack].s,f=(k==='bong'||k==='bongReply')?SND[k]:(p[k]||SND[k]);f&&f();if(BUZZ[k]&&navigator.vibrate)navigator.vibrate(BUZZ[k])}catch(e){}};
/* ---- màn Âm thanh & nhạc nền ---- */
function soundSheet2(){openSheet({title:'Âm thanh & nhạc nền',html:()=>{const web=bgmWeb();
  return `<div class="card sndc sfx2"><div class="sfh"><span class="sfi">🎵</span><b>Hiệu ứng & Nhạc nền</b></div>
  <div class="sfrow"><span class="mu-rt"><b>Hiệu ứng âm thanh</b><small>Phát âm thanh khi ghi chép, lưu, đồng bộ</small></span><button class="tg2 ${sndOn?'on':''}" data-act="sndTg" role="switch" aria-checked="${sndOn}" aria-label="Hiệu ứng âm thanh"><i></i></button></div>
  <label class="sfl">Kiểu âm thanh</label><select class="inp sfsel" id="sndPack" ${sndOn?'':'disabled'}>${Object.entries(SNDP).map(([k,p])=>`<option value="${k}" ${k===sndPack?'selected':''}>${p.icon} ${esc(p.name)}</option>`).join('')}</select>
  <div class="sndv sfvol ${sndOn?'':'off'}"><span>Âm lượng hiệu ứng</span><input type="range" min="0" max="100" step="5" value="${Math.round(sndVol*100)}" id="sndVol" aria-label="Âm lượng hiệu ứng"><b class="num" id="sndVo2">${Math.round(sndVol*100)}%</b></div>
  <div class="sndg">${[['save','Lưu'],['income','Tiền vào'],['del','Xoá'],['win','Ăn mừng'],['bong','Bông'],['tap','Bấm phím']].map(([k,t])=>`<button data-act="sndTry" data-k="${k}">${t}</button>`).join('')}</div>
  <div class="sfsep"></div>
  <div class="sfrow"><span class="mu-rt"><b>Nhạc nền</b><small>Tự phát khi mở app, tự tạm dừng khi ẩn app, nghe được khi không có mạng</small></span><button class="tg2 ${BG.on?'on':''}" data-act="bgmTg" role="switch" aria-checked="${!!BG.on}" aria-label="Nhạc nền" ${web?'':'disabled'}><i></i></button></div>
  ${!web?`<p class="note">Nhạc nền chỉ có ở bản web (GitHub Pages), bản Apps Script không chứa được file nhạc.</p>`:BGL.length?`<label class="sfl">Chọn bản nhạc nền</label><select class="inp sfsel" id="bgmSel" ${BG.on?'':'disabled'}>${BGL.map((s,i)=>`<option value="${i}" ${i===bgmIdx()?'selected':''}>${esc(s.icon)} ${esc(s.ten)}</option>`).join('')}</select>
  <div class="sfrow sm"><span class="mu-rt"><b>Phát lần lượt tất cả</b><small>Tắt thì lặp lại bài đang chọn</small></span><button class="tg2 ${BG.all?'on':''}" data-act="bgmAll" role="switch" aria-checked="${!!BG.all}" aria-label="Phát lần lượt tất cả"><i></i></button></div>
  <div class="sndv sfvol ${BG.on?'':'off'}"><span>Âm lượng nhạc nền</span><input type="range" min="0" max="100" step="1" value="${Math.round(BG.vol*100)}" id="bgmVol" aria-label="Âm lượng nhạc nền"><b class="num" id="bgmVo">${Math.round(BG.vol*100)}%</b></div>`:`<p class="note">Chưa có bản nhạc nền nào. Đặt file mp3 vào thư mục <b>music/</b> và liệt kê trong <b>music/danh-sach.json</b> (xem HUONG-DAN.md › Nhạc nền).</p>`}</div>
  <p class="note">Trên iPhone, gạt nút im lặng là tắt hiệu ứng âm thanh, nhạc nền vẫn nghe được. Android có thêm rung nhẹ khi lưu.</p>`},
  bind:()=>{const r=$('#sndVol'),p=$('#sndPack'),bs=$('#bgmSel'),bv=$('#bgmVol');
    if(r){r.oninput=()=>{sndVol=r.value/100;LS.set('ct_sndvol',sndVol);$('#sndVo2').textContent=r.value+'%'};r.onchange=()=>snd('save')}
    if(p)p.onchange=()=>{sndPack=p.value;LS.set('ct_sndpack',sndPack);snd('save')};
    if(bs)bs.onchange=()=>{bgmAutoDone=true;BG.file=BGL[+bs.value].file;bgmSave();if(BG.on)bgmPlay()};
    if(bv){bv.oninput=()=>{BG.vol=bv.value/100;bgmSave();$('#bgmVo').textContent=bv.value+'%';if(MP.cur&&MP.cur.src==='bgm')bgmVol()};
      bv.onchange=()=>{if(BG.on&&(!MP.cur||(MP.cur.src==='bgm'&&BA.paused))){bgmAutoDone=true;MP.cur?bgmResume():bgmPlay()}}}   // đang im thì kéo xong là phát lên để nghe thử
    if(!bgmTried||!BGL.length)bgmLoadList().then(l=>{if(l.length&&$('#sheet .sfx2')&&!$('#bgmSel'))refreshSheet()})}})}
Object.assign(A,{soundOpen:soundSheet2,
  bgmTg(){BG.on=!BG.on;bgmSave();snd('tap');if(BG.on){bgmAutoDone=true;if(!MP.cur||MP.cur.src==='bgm')bgmPlay()}else bgmStop();refreshSheet()},
  bgmAll(){BG.all=!BG.all;bgmSave();if(MP.cur&&MP.cur.src==='bgm')BA.loop=!BG.all;refreshSheet()}});

/* ===== 31-gemini.js ===== */
/* ===== v4.1: Bông hỏi Gemini qua "trạm Bông" (Apps Script riêng giữ khoá) =====
   config.js › bongUrl = địa chỉ /exec của trạm. Khoá Gemini không bao giờ nằm trong app.
   App gửi kèm một mã thiết bị ngẫu nhiên (không gắn với danh tính) để trạm giới hạn số câu hỏi. */
const cfgBongUrl=()=>{const u=String((window.SO_CONFIG&&window.SO_CONFIG.bongUrl)||'').trim();return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)?u:''};
function devId(){let d=LS.get('ct_devid','');if(!/^[\w-]{8,40}$/.test(d)){d=(crypto.randomUUID?crypto.randomUUID():uid()+uid()).replace(/[^\w-]/g,'');LS.set('ct_devid',d)}return d}
async function bongChat(messages,context,pref){const url=cfgBongUrl();if(!url)throw new Error('nokey');if(!navigator.onLine)throw new Error('offline');
  let r;try{r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'ai',dev:devId(),model:pref,messages,context}),redirect:'follow'})}catch(e){throw new Error('noreach')}
  const t=await r.text();let j;try{j=JSON.parse(t)}catch(e){throw new Error('Trạm Bông chưa mở cho mọi người. Kiểm tra phần Triển khai: Người có quyền truy cập = Bất kỳ ai')}
  if(!j.ok)throw new Error(j.error==='nokey'?'Trạm Bông chưa có khoá Gemini':j.error||'Bông chưa trả lời được');return j}

/* ===== 32-seasons.js ===== */
/* ===== v5: Mùa sống động =====
   Mỗi mùa có: dải trang trí trên cùng · hạt rơi/bay (đọng lại trên mép khung) · thẻ tổng chi riêng (góc + viền hoa văn)
   · nút + đổi dáng · một “sự kiện” bay ngang thỉnh thoảng · đếm ngược ngày lễ · chạm màn hình tung hạt.
   Máy bật “giảm chuyển động” thì chỉ giữ phần trang trí tĩnh. */
const X5RND=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const X5RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const x5Season=()=>season();
const x5f=n=>n.toFixed(1);
/* cỡ màn hình đọc sẵn lúc trang đang yên: đọc ngay sau khi chèn phần tử thì máy phải dàn trang thêm một lần */
let VW=innerWidth,VH=innerHeight;addEventListener('resize',()=>{VW=innerWidth;VH=innerHeight});
const x5Dark=()=>{const r=document.documentElement;return r.dataset.theme==='dark'||(!r.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches)};

/* ================= HÌNH VẼ HẠT (vẽ sẵn ra ảnh nhỏ) ================= */
const X5SP={};
function x5Spr(key,fn){if(X5SP[key])return X5SP[key];const c=document.createElement('canvas');c.width=c.height=48;c._k=key;const x=c.getContext('2d');x.translate(24,24);x.scale(2,2);fn(x);return X5SP[key]=c}
const x5P=(x,d,c)=>{x.fillStyle=c;x.fill(new Path2D(d))};
const X5D={
  crystal:()=>x5Spr('cr',x=>{x.scale(.55,.55);x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=2.4;x.shadowColor='rgba(110,130,190,.55)';x.shadowBlur=3;
    for(let i=0;i<6;i++){x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-15);x.moveTo(0,-9);x.lineTo(-4.5,-13);x.moveTo(0,-9);x.lineTo(4.5,-13);x.moveTo(0,-4.5);x.lineTo(-3,-7);x.moveTo(0,-4.5);x.lineTo(3,-7);x.stroke();x.restore()}x.fillStyle='#fff';x.beginPath();x.arc(0,0,2.6,0,6.283);x.fill()}),
  sakura:c=>x5Spr('sk'+c,x=>{x5P(x,'M0 9C-6 4 -7.5 -4 -2.2 -9L0 -6.6L2.2 -9C7.5 -4 6 4 0 9Z',c);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(0,7);x.lineTo(0,-3);x.stroke()}),
  flower:(c,m)=>x5Spr('fl'+c+m,x=>{x.fillStyle=c;for(let i=0;i<5;i++){x.save();x.rotate(i*1.2566);x.beginPath();x.ellipse(0,-5.2,3.8,5.6,0,0,6.283);x.fill();x.restore()}x.fillStyle=m;x.beginPath();x.arc(0,0,2.6,0,6.283);x.fill()}),
  heart:c=>x5Spr('ht'+c,x=>{x5P(x,'M0 7C-9 1 -8 -7 -2.6 -7C-1 -7 0 -6 0 -4.5C0 -6 1 -7 2.6 -7C8 -7 9 1 0 7Z',c);x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-3.5,-3.6,1.6,1,0,0,6.283);x.fill()}),
  leaf:c=>x5Spr('lf'+c,x=>{x5P(x,'M0 -10L2.2 -5.2L6.5 -7.2L5.4 -2.2L9.6 -1.2L5.6 2L6.6 6.2L1.4 4.4L0 9L-1.4 4.4L-6.6 6.2L-5.6 2L-9.6 -1.2L-5.4 -2.2L-6.5 -7.2L-2.2 -5.2Z',c);x.strokeStyle='rgba(120,50,10,.45)';x.lineWidth=.8;x.beginPath();x.moveTo(0,10);x.lineTo(0,-6);x.moveTo(0,1);x.lineTo(4,-2);x.moveTo(0,1);x.lineTo(-4,-2);x.stroke()}),
  lixi:()=>x5Spr('lx',x=>{x.fillStyle='#e8394d';x.beginPath();x.roundRect(-6,-9,12,18,2);x.fill();x.strokeStyle='#b82235';x.lineWidth=1;x.beginPath();x.moveTo(-6,-5);x.lineTo(0,-1.5);x.lineTo(6,-5);x.stroke();x.fillStyle='#ffd24a';x.beginPath();x.arc(0,2.5,2.6,0,6.283);x.fill()}),
  petal:c=>x5Spr('pt'+c,x=>{const g=x.createLinearGradient(0,-9,0,9);g.addColorStop(0,c);g.addColorStop(1,'rgba(255,255,255,.9)');x.fillStyle=g;x.fill(new Path2D('M0 -9C7 -7 8 4 0 9C-8 4 -7 -7 0 -9Z'))}),
  spark:c=>x5Spr('sp'+c,x=>{x.shadowColor=c;x.shadowBlur=4;x5P(x,'M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9Z',c)}),
  bubble:()=>x5Spr('bb',x=>{x.fillStyle='rgba(255,255,255,.25)';x.strokeStyle='rgba(90,160,240,.75)';x.lineWidth=1;x.beginPath();x.arc(0,0,8.5,0,6.283);x.fill();x.stroke();x.strokeStyle='#fff';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.arc(0,0,5.5,3.6,4.5);x.stroke()}),
  fly:()=>x5Spr('ff',x=>{const g=x.createRadialGradient(0,0,0,0,0,10);g.addColorStop(0,'#fffbe0');g.addColorStop(.3,'rgba(255,226,120,.8)');g.addColorStop(1,'rgba(255,226,120,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,10,0,6.283);x.fill()}),
  bat:()=>x5Spr('bt',x=>{x.scale(.85,.85);x5P(x,'M0 2C-3 -2 -7 -3 -12 -1C-9 0 -8 2 -8 4C-6 2 -4 3 -3 5C-2 3 -1 3 0 4C1 3 2 3 3 5C4 3 6 2 8 4C8 2 9 0 12 -1C7 -3 3 -2 0 2Z','#4a3b6b')})};
/* ================= CẤU HÌNH TỪNG MÙA ================= */
const PK5=(r,a)=>a[Math.floor(r*a.length)];
const X5C={
  noel:{snow:1,dens:1,mk:r=>({sp:r()>.78?X5D.crystal():null,dot:'#fff'}),burst:'snow',ev:'sleigh',gap:[38e3,58e3]},
  dong:{snow:1,dens:1.15,mk:r=>({sp:r()>.8?X5D.crystal():null,dot:'#fff'}),burst:'snow',ev:'star',gap:[18e3,30e3]},
  tet:{land:1,dens:.32,mk:r=>{const k=r();return{sp:k<.12?X5D.lixi():k<.6?X5D.flower('#ffd24a','#ff8a3d'):X5D.flower('#ffb3c7','#ff7aa2'),flip:1,sz:[7,11]}},burst:['#ffd24a','#ff6b6b','#fff2a8'],ev:'fireworks',gap:[16e3,26e3]},
  valentine:{up:1,dens:.3,mk:r=>({sp:r()<.75?X5D.heart(PK5(r(),['#ff5d8f','#ff8fb6','#ffb3c7','#f06292'])):X5D.spark('#ffd6e6'),sz:[6,11]}),burst:'hearts',ev:'balloons',gap:[22e3,34e3]},
  phunu:{land:1,dens:.34,mk:r=>({sp:r()<.8?X5D.petal(PK5(r(),['#ff6f91','#ff9fb8','#e94b6a'])):X5D.flower('#ff8fb6','#ffd24a'),flip:1,sz:[6,10]}),burst:'petals',ev:'gust',gap:[20e3,32e3]},
  xuan:{land:1,dens:.38,mk:r=>({sp:X5D.sakura(PK5(r(),['#ffc1d6','#ffa8c5','#ffd6e4','#ff92b5'])),flip:1,sz:[5,9]}),burst:'petals',ev:'butterflies',gap:[20e3,30e3]},
  he:{up:1,dens:.22,mk:r=>({sp:X5D.bubble(),sz:[6,14]}),burst:'bubbles',ev:'plane',gap:[30e3,45e3]},
  trungthu:{up:1,dens:.22,glow:1,mk:r=>({sp:X5D.fly(),sz:[6,10]}),burst:['#ffe08a','#fff6c9','#ffb36b'],ev:'lanterns',gap:[24e3,36e3]},
  thu:{land:1,dens:.3,mk:r=>({sp:X5D.leaf(PK5(r(),['#ff8a3d','#e8573a','#ffb347','#d9472b','#f2a541'])),flip:1,sz:[8,12]}),burst:'leaves',ev:'gust',gap:[16e3,26e3]},
  halloween:{dens:.14,mk:r=>({sp:r()<.5?X5D.spark(PK5(r(),['#b98cff','#ff9a5c'])):X5D.spark('#d9c8ff'),sz:[4,7]}),burst:['#b98cff','#ff9a5c','#7be08a'],ev:'witch',gap:[28e3,42e3]}};
/* ================= DẢI TRANG TRÍ TRÊN CÙNG ================= */
function x5Swag(W,sag=24){const n=Math.max(2,Math.round(W/190)),seg=W/n;return{n,seg,q:(k,t)=>{const x0=k*seg,x1=(k+1)*seg,u=1-t;return{x:u*u*x0+2*u*t*(x0+x1)/2+t*t*x1,y:u*u*4+2*u*t*(4+sag*2)+t*t*4}}}}
const x5Cord=(S,c,w=1.4)=>Array.from({length:S.n},(_,k)=>{const a=S.q(k,0),m=S.q(k,.5),b=S.q(k,1);return `<path d="M${x5f(a.x)} ${x5f(a.y)}Q${x5f(m.x)} ${x5f(2*m.y-4)} ${x5f(b.x)} ${x5f(b.y)}" stroke="${c}" stroke-width="${w}" fill="none"/>`}).join('');
const x5Each=(S,step,fn)=>{let h='',i=0;for(let k=0;k<S.n;k++){const m=Math.max(3,Math.round(S.seg*1.1/step));for(let j=1;j<m;j++){h+=fn(S.q(k,j/m),i++,k)}}return h};
const x5Sw=(x,y,i,inner)=>`<g class="x5o" style="transform-origin:${x5f(x)}px ${x5f(y)}px;animation-delay:-${(i*.53%3).toFixed(2)}s">${inner}</g>`;
const X5G={
  noel:W=>{const r=X5RND(7),S=x5Swag(W,26),G=['#24563f','#2f6b4f','#3d8460','#4f9a6e'],L=['#ffd25e','#ff6b7d','#7fd1ff','#a7e88a','#ffa8e0'],per=W>900?2:3;let nd='';
    for(let k=0;k<S.n;k++){const st=Math.round(S.seg*1.15/3);for(let i=0;i<=st;i++){const p=S.q(k,i/st);for(let j=0;j<per;j++){const a=r()*6.283,l=6+r()*6,c=r()<.16?'#fff':G[Math.floor(r()*4)];nd+=`<path d="M${x5f(p.x)} ${x5f(p.y)}l${x5f(Math.cos(a)*l)} ${x5f(Math.sin(a)*l*.8)}" stroke="${c}"${c==='#fff'?' stroke-opacity=".85"':''}/>`}}}
    const bl=x5Each(S,30,(p,i)=>{const c=L[i%5];return `<g class="x5b" style="animation-delay:-${(i*.16).toFixed(2)}s"><circle cx="${x5f(p.x)}" cy="${x5f(p.y+7)}" r="11" fill="url(#x5g${i%5})"/><rect x="${x5f(p.x-1.8)}" y="${x5f(p.y+1)}" width="3.6" height="3" rx=".8" fill="#5b5b6e"/><ellipse cx="${x5f(p.x)}" cy="${x5f(p.y+7)}" rx="3" ry="4.4" fill="${c}"/><ellipse cx="${x5f(p.x-1)}" cy="${x5f(p.y+5.6)}" rx=".9" ry="1.5" fill="#fff" opacity=".8"/></g>`});
    let bw='',orn='';for(let k=0;k<=S.n;k++)bw+=x5Bow(k*S.seg,6,'#e0314b','#b51f35');
    for(let k=0;k<S.n;k++){const p=S.q(k,.5),len=14+(k*7%3)*8,c=['#e0314b','#f2b632','#4a8fe0','#3d9a6e'][k%4];orn+=x5Sw(p.x,p.y+2,k,`<path d="M${x5f(p.x)} ${x5f(p.y+2)}v${len}" stroke="#b9a37a" stroke-width="1"/><rect x="${x5f(p.x-2.6)}" y="${x5f(p.y+len+1)}" width="5.2" height="3.4" rx="1" fill="#e9c46a"/><circle cx="${x5f(p.x)}" cy="${x5f(p.y+len+12)}" r="8.5" fill="${c}"/><path d="M${x5f(p.x-8)} ${x5f(p.y+len+12)}q8 4 16 0" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" fill="none"/><ellipse cx="${x5f(p.x-3)}" cy="${x5f(p.y+len+8.5)}" rx="2.4" ry="1.6" fill="#fff" opacity=".7"/>`)}
    return `<defs>${L.map((c,i)=>`<radialGradient id="x5g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".45" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${orn}<g stroke-width="1.7" stroke-linecap="round">${nd}</g>${bl}${bw}`},
  dong:W=>{const r=X5RND(3);let p='',x=0;while(x<W){const w=6+r()*10,h=6+r()*(r()<.2?34:16);p+=`L${x5f(x+w*.45)} ${x5f(4+h)}L${x5f(x+w)} 4`;x+=w}
    return `<defs><linearGradient id="x5ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfe6ff" stop-opacity=".25"/></linearGradient></defs><path d="M0 0H${W}V4${p}L0 4Z" fill="url(#x5ic)"/><path d="M0 0H${W}V6Q${W*.75} 10 ${W/2} 6T0 6Z" fill="#fff"/>`},
  tet:W=>{const S=x5Swag(W,18);let h=x5Cord(S,'#c8263d',2);
    h+=x5Each(S,26,(p,i)=>i%2?`<g transform="translate(${x5f(p.x)} ${x5f(p.y)}) scale(.75)">${x5Fl('#ffd24a','#ff8a3d')}</g>`:`<circle cx="${x5f(p.x)}" cy="${x5f(p.y+3)}" r="3.4" fill="#f6c453" stroke="#c99a2e" stroke-width=".8"/><rect x="${x5f(p.x-1)}" y="${x5f(p.y+2)}" width="2" height="2" fill="#c99a2e"/>`);
    for(let k=0;k<S.n;k++){[.28,.72].forEach((t,j)=>{const p=S.q(k,t),len=8+((k+j)%2)*14;h+=x5Sw(p.x,p.y,k*2+j,`<path d="M${x5f(p.x)} ${x5f(p.y)}v${len}" stroke="#c99a2e" stroke-width="1"/>`+x5Lantern(p.x,p.y+len,1))})}
    for(let k=0;k<=S.n;k++)h+=x5Bow(k*S.seg,5,'#e0314b','#b51f35');return h},
  valentine:W=>{const S=x5Swag(W,22);let h=x5Cord(S,'#e4a3b8',1.2);
    h+=x5Each(S,30,(p,i)=>x5Sw(p.x,p.y,i,`<path d="M${x5f(p.x)} ${x5f(p.y)}v6" stroke="#e4a3b8" stroke-width="1"/><g transform="translate(${x5f(p.x)} ${x5f(p.y+14)}) scale(${i%3?.95:1.25})"><path d="M0 7C-9 1 -8 -7 -2.6 -7C-1 -7 0 -6 0 -4.5C0 -6 1 -7 2.6 -7C8 -7 9 1 0 7Z" fill="${['#ff5d8f','#ffb3c7','#f06292','#ff8fb6'][i%4]}"/><ellipse cx="-3.5" cy="-3.6" rx="1.6" ry="1" fill="#fff" opacity=".6"/></g>`));
    for(let k=0;k<=S.n;k++)h+=x5Bow(k*S.seg,5,'#ff6f9a','#e04a7a');return h},
  phunu:W=>{const r=X5RND(11),S=x5Swag(W,20);let h=x5Cord(S,'#6fa06a',2);
    h+=x5Each(S,9,(p,i)=>{const a=r()*6.28;return `<ellipse cx="${x5f(p.x+Math.cos(a)*5)}" cy="${x5f(p.y+Math.sin(a)*4)}" rx="5" ry="2.4" transform="rotate(${x5f(a*57)} ${x5f(p.x+Math.cos(a)*5)} ${x5f(p.y+Math.sin(a)*4)})" fill="${i%2?'#5d9c5a':'#7fbf73'}"/>`});
    h+=x5Each(S,24,(p,i)=>x5Rose(p.x,p.y+2,i%3?.85:1.1,['#ff6f91','#ff9fb8','#e94b6a','#ffc1d1'][i%4]));
    for(let k=0;k<=S.n;k++)h+=x5Bow(k*S.seg,5,'#ff8fb6','#e46a90');return h},
  xuan:W=>{const r=X5RND(5);let h='';const br=(x0,dir)=>{let s=`<path d="M${x0} -2Q${x0+dir*70} 30 ${x0+dir*150} 22T${x0+dir*Math.min(W*.48,300)} 40" stroke="#7b5a63" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x0+dir*80} 26Q${x0+dir*100} 50 ${x0+dir*130} 56M${x0+dir*170} 26Q${x0+dir*180} 8 ${x0+dir*205} 4" stroke="#7b5a63" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      [[30,14],[62,24],[96,28],[128,56],[150,22],[190,10],[205,4],[226,30],[262,36],[110,40],[176,24]].forEach(([dx,y],i)=>{if(dx>W*.48)return;s+=x5Sw(x0+dir*dx,y,i,`<g transform="translate(${x5f(x0+dir*dx)} ${y}) scale(${x5f(.7+r()*.4)}) rotate(${x5f(r()*70)})">${x5Sak()}</g>`)});return s};
    return br(0,1)+br(W,-1)},
  he:W=>{const S=x5Swag(W,16),C=['#ff6b6b','#ffd24a','#4fc3f7','#7be08a','#ff9ad5','#ffa94d'];let h=x5Cord(S,'#8a7a6a',1.2);
    h+=x5Each(S,22,(p,i)=>`<path d="M${x5f(p.x-8)} ${x5f(p.y-1)}L${x5f(p.x+8)} ${x5f(p.y-1)}L${x5f(p.x)} ${x5f(p.y+17)}Z" fill="${C[i%6]}"/><path d="M${x5f(p.x-8)} ${x5f(p.y-1)}L${x5f(p.x)} ${x5f(p.y+17)}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`);return h},
  trungthu:W=>{const S=x5Swag(W,20);let h=x5Cord(S,'#8a6a4a',1.3);
    h+=x5Each(S,48,(p,i)=>{const len=6+(i%3)*9,y=p.y+len;return x5Sw(p.x,p.y,i,`<path d="M${x5f(p.x)} ${x5f(p.y)}v${len}" stroke="#8a6a4a" stroke-width="1"/><circle cx="${x5f(p.x)}" cy="${x5f(y+12)}" r="20" fill="url(#x5lg)"/>`+(i%3===1?x5Star(p.x,y+12):x5Lantern(p.x,y,1,['#ff7a59','#ff5d8f','#ffb347'][i%3])))});
    return `<defs><radialGradient id="x5lg"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>`+h},
  thu:W=>{const r=X5RND(9),S=x5Swag(W,22),C=['#ff8a3d','#e8573a','#ffb347','#d9472b','#f2a541','#c9672a'];let h=x5Cord(S,'#8a5a3c',2);
    h+=x5Each(S,11,(p,i)=>`<g transform="translate(${x5f(p.x)} ${x5f(p.y+4)}) rotate(${x5f(r()*360)}) scale(${x5f(.75+r()*.45)})"><path d="M0 -10L2.2 -5.2L6.5 -7.2L5.4 -2.2L9.6 -1.2L5.6 2L6.6 6.2L1.4 4.4L0 9L-1.4 4.4L-6.6 6.2L-5.6 2L-9.6 -1.2L-5.4 -2.2L-6.5 -7.2L-2.2 -5.2Z" fill="${C[i%6]}"/></g>`);
    for(let k=0;k<S.n;k++){const p=S.q(k,.5);h+=x5Sw(p.x,p.y+3,k,`<path d="M${x5f(p.x)} ${x5f(p.y+3)}v12" stroke="#8a5a3c" stroke-width="1"/><ellipse cx="${x5f(p.x)}" cy="${x5f(p.y+24)}" rx="6" ry="7.5" fill="#b9773e"/><path d="M${x5f(p.x-7)} ${x5f(p.y+19)}Q${x5f(p.x)} ${x5f(p.y+11)} ${x5f(p.x+7)} ${x5f(p.y+19)}Z" fill="#6b4226"/>`)}return h},
  halloween:W=>{const S=x5Swag(W,18),C=['#ff8a3d','#7b4bc4','#2e2440','#ffb347'];let h=x5Cord(S,'#5a4a6a',1.2);
    h+=x5Each(S,22,(p,i)=>`<path d="M${x5f(p.x-8)} ${x5f(p.y-1)}L${x5f(p.x+8)} ${x5f(p.y-1)}L${x5f(p.x)} ${x5f(p.y+16)}Z" fill="${C[i%4]}"/>`+(i%4===2?`<g transform="translate(${x5f(p.x)} ${x5f(p.y+6)}) scale(.35)"><ellipse rx="10" ry="8" fill="#ff8a3d"/><path d="M-5 -2L-2 -4L-1 -1ZM5 -2L2 -4L1 -1ZM-4 3Q0 6 4 3" fill="#2e2440"/></g>`:''));
    const web=(x,f)=>`<g transform="translate(${x} 0) scale(${f} 1)" stroke="#9a8fbf" stroke-width=".9" fill="none" opacity=".75">${[0,22,45,68,90].map(a=>`<path d="M0 0L${x5f(90*Math.cos(a*Math.PI/180))} ${x5f(90*Math.sin(a*Math.PI/180))}"/>`).join('')}${[24,46,70].map(r=>`<path d="M${r} 0Q${x5f(r*.8)} ${x5f(r*.3)} ${x5f(r*.7)} ${x5f(r*.7)}Q${x5f(r*.3)} ${x5f(r*.8)} 0 ${r}"/>`).join('')}</g>`;
    h+=web(0,1)+web(W,-1)+x5Sw(W-40,0,1,`<path d="M${W-40} 0v52" stroke="#9a8fbf" stroke-width=".8"/><g transform="translate(${W-40} 58)"><ellipse rx="5" ry="6" fill="#2e2440"/><circle cy="-6" r="3.4" fill="#2e2440"/><path d="M-4 -2l-6 -4M-4 1l-7 0M-4 4l-6 4M4 -2l6 -4M4 1l7 0M4 4l6 4" stroke="#2e2440" stroke-width="1.2"/><circle cx="-1.2" cy="-6.4" r=".8" fill="#fff"/><circle cx="1.2" cy="-6.4" r=".8" fill="#fff"/></g>`);return h}};
const x5Fl=(c,m)=>`${[0,72,144,216,288].map(a=>`<ellipse rx="5" ry="7.5" transform="rotate(${a}) translate(0 -6.5)" fill="${c}"/>`).join('')}<circle r="3.2" fill="${m}"/>`;
const x5Sak=()=>`${[0,72,144,216,288].map(a=>`<path d="M0 -1C-4 -4 -4 -9 0 -11C4 -9 4 -4 0 -1Z" transform="rotate(${a})" fill="#ffc1d6"/>`).join('')}<circle r="2.4" fill="#ff7aa2"/>`;
const x5Bow=(x,y,c,d)=>`<g transform="translate(${x5f(x)} ${y})"><path d="M-2 2L-9 22L-4 19L-1 24ZM2 2L9 22L4 19L1 24Z" fill="${d}"/><ellipse cx="-8" cy="-1" rx="8" ry="5" transform="rotate(-18 -8 -1)" fill="${c}"/><ellipse cx="8" cy="-1" rx="8" ry="5" transform="rotate(18 8 -1)" fill="${c}"/><ellipse cx="-8" cy="-2" rx="4" ry="2" transform="rotate(-18 -8 -2)" fill="#fff" opacity=".3"/><ellipse cx="8" cy="-2" rx="4" ry="2" transform="rotate(18 8 -2)" fill="#fff" opacity=".3"/><circle r="3.6" fill="${d}"/></g>`;
const x5Lantern=(x,y,k,c='#e8394d')=>`<g transform="translate(${x5f(x)} ${x5f(y)}) scale(${k})"><rect x="-5" y="0" width="10" height="3.5" rx="1" fill="#f6c453"/><ellipse cx="0" cy="12" rx="11" ry="9.5" fill="${c}"/><path d="M0 2.6v19M-6 4q-4 8 0 16M6 4q4 8 0 16" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/><rect x="-5" y="20.5" width="10" height="3.5" rx="1" fill="#f6c453"/><path d="M-2 24v8M0 24v10M2 24v8" stroke="#f6c453" stroke-width="1"/></g>`;
const x5Star=(x,y)=>`<g transform="translate(${x5f(x)} ${x5f(y)})"><path d="M0 -13L3.8 -4.2L13 -4L5.8 2.2L8.2 11.6L0 6.4L-8.2 11.6L-5.8 2.2L-13 -4L-3.8 -4.2Z" fill="#ffd24a" stroke="#f2a541" stroke-width="1"/><circle r="3" fill="#fff6c4"/></g>`;
const x5Rose=(x,y,k,c)=>`<g transform="translate(${x5f(x)} ${x5f(y)}) scale(${k})"><circle r="6.5" fill="${c}"/><path d="M-3 -1A3 3 0 1 1 1.5 2.5A2 2 0 1 1 -.5 -.8" stroke="#fff" stroke-opacity=".55" stroke-width="1.1" fill="none"/></g>`;
/* hoa sương giá */
function x5Frost(sz,seed){const r=X5RND(seed);let d='';const br=(x,y,a,l,dp)=>{if(dp<0||l<3)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;d+=`M${x5f(x)} ${x5f(y)}L${x5f(x2)} ${x5f(y2)}`;for(let k=1;k<=3;k++){const t=k/4,px=x+(x2-x)*t,py=y+(y2-y)*t;br(px,py,a+.75+r()*.2,l*.32,dp-1);br(px,py,a-.75-r()*.2,l*.32,dp-1)}br(x2,y2,a+(r()-.5)*.5,l*.55,dp-1)};
  for(let i=0;i<5;i++)br(0,0,.12+i*.33+r()*.1,sz*(.45+r()*.35),3);return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}"><path d="${d}" stroke="#fff" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".9"/></svg>`}
/* ================= NỀN ================= */
const X5BOK={noel:['#ffd25e','#ff8a9a','#9fd8ff','#b6eca0','#ffc2ea'],tet:['#ffd24a','#ff8a8a','#ffb36b','#ffe7a0'],valentine:['#ff9fbf','#ffc6d9','#ffd6e6','#ff7eaa'],phunu:['#ffb3c7','#f3c9ff','#ffd6e4'],xuan:['#ffd6e4','#c9ecff','#d9f5c8'],trungthu:['#ffd27a','#ffb36b','#fff0b8'],thu:['#ffc48a','#ffdcae','#f5b6a8'],halloween:['#b98cff','#ff9a5c','#9a7fd9']};
function x5Top(s){const W=VW,g=X5G[s];return g?`<div class="x5top" data-s="${s}"><svg width="${W}" height="110" viewBox="0 0 ${W} 110">${g(W)}</svg></div>`:''}
function decor(s){if(!X5C[s])return '';let h='';const B=X5BOK[s];
  if(B)h+=`<div class="x5bok">${Array.from({length:10},(_,i)=>`<i style="left:${(i*37+11)%100}%;top:${(i*53+7)%92}%;--c:${B[i%B.length]};--z:${60+(i*29)%90}px;animation-delay:-${i*1.3}s"></i>`).join('')}</div>`;
  if(s==='dong')h+=`<div class="x5aur"><i></i><i></i><i></i></div><div class="x5fr" style="left:0;bottom:0;transform:scaleY(-1)">${x5Frost(190,5)}</div><div class="x5fr" style="right:0;bottom:0;transform:scale(-1,-1)">${x5Frost(230,9)}</div>`;
  if(s==='he')h+=`<div class="x5sun"></div>`;
  if(s==='trungthu')h+=`<div class="x5moon"><i></i></div>`;
  if(s==='halloween')h+=`<div class="x5moon hw"><i></i></div><div class="x5fog"></div>`;
  return h+x5Top(s)}
let x5W=VW;
addEventListener('resize',()=>{const t=$('#decor .x5top');if(!t)return;clearTimeout(t._r);t._r=setTimeout(()=>{const s=t.dataset.s;t.outerHTML=x5Top(s);x5Layer($('#decor .x5top'));if(Math.abs(VW-x5W)>40){x5W=VW;x5Rain(s)}},200)});
/* bỏ icon trước “Dự báo cuối tháng” */
{const _f=fcCard;fcCard=function(){return _f.apply(this,arguments).replace(/(<div class="ct"><span>)<span class="ico">[\s\S]*?<\/span>/,'$1')}}
/* ================= ĐẾM NGƯỢC NGÀY LỄ ================= */
function x5Days(a,b){return Math.round((new Date(a+'T00:00:00')-new Date(b+'T00:00:00'))/864e5)}
function x5CountMsg(s){const t=today(),y=+t.slice(0,4),N=v=>`<b class="num">${v}</b>`;
  if(typeof lang!=='undefined'&&lang==='en'){const E={noel:[y+'-12-25','Christmas'],valentine:[y+'-02-14','Valentine’s Day'],halloween:[y+'-10-31','Halloween'],trungthu:[TT[y],'Mid-Autumn'],tet:[TET[y]&&x5Days(TET[y],t)>=-4?TET[y]:TET[y+1],'Lunar New Year'],phunu:[t.slice(5)<='03-12'?y+'-03-08':y+'-10-20','Women’s Day']}[s];
    if(!E||!E[0])return '';const k=x5Days(E[0],t);if(k<-2||k>60)return '';return k>1?`${N(k)} days until ${E[1]}`:k===1?`${E[1]} is tomorrow!`:`Happy ${E[1]}!`}
  const at=(d,name,eve,day)=>{const k=x5Days(d,t);if(k<-2||k>40)return '';return k>1?`Còn ${N(k)} ngày nữa là ${name}`:k===1?eve:day};
  if(s==='noel')return at(y+'-12-25','Giáng sinh','Đêm nay là đêm Giáng sinh','Giáng sinh vui vẻ nha cậu!');
  if(s==='tet'){const d=TET[y]&&x5Days(TET[y],t)>=-4?TET[y]:TET[y+1];if(!d)return '';const k=x5Days(d,t);return k>1?`Còn ${N(k)} ngày nữa là Tết`:k===1?'Đêm nay Giao thừa rồi!':k>=-3?'Chúc mừng năm mới! An khang thịnh vượng':''}
  if(s==='trungthu')return TT[y]?at(TT[y],'Trung thu','Mai là Rằm tháng Tám rồi','Trung thu vui vẻ nha!'):'';
  if(s==='valentine')return at(y+'-02-14','Valentine','Mai là Valentine rồi nè','Valentine ngọt ngào nha cậu!');
  if(s==='halloween')return at(y+'-10-31','Halloween','Mai là Halloween, chuẩn bị kẹo nha','Halloween vui vẻ, cẩn thận ma nha!');
  if(s==='phunu'){const d=t.slice(5)<='03-12'?y+'-03-08':y+'-10-20';return at(d,'ngày Phụ nữ','Mai là ngày Phụ nữ rồi','Chúc mừng ngày Phụ nữ!')}
  return ''}
function x5Count(){const s=x5Season();if(ui.tab!=='home')return;const m=$('main .hero');if(!m||$('main .x5cd'))return;const msg=x5CountMsg(s);if(!msg)return;
  m.insertAdjacentHTML('beforebegin',`<div class="x5cd" data-s="${s}"><i></i><span>${msg}</span></div>`)}
/* ================= v6: HIỆU ỨNG NHẸ MÁY =================
   Không có gì chạy mãi trên luồng chính:
   · hạt rơi: phần tử nhỏ vẽ sẵn thành ảnh, chỉ đổi vị trí nên bộ đồ hoạ của máy tự lo, app không phải tính từng khung hình
   · tuyết đọng: hình vẽ sẵn gắn thẳng vào mép khung, cuộn tới đâu theo tới đó (bản cũ vẽ đè lên màn hình nên bị trôi, rung)
   · khung vẽ chỉ bật vài giây khi có thứ bay ngang, xong là gỡ
   Máy yếu, máy đang tiết kiệm pin hoặc chọn mức Nhẹ thì giữ phần trang trí tĩnh. */
let FXQ=LS.get('ct_fx','auto'),FXSLOW=!!LS.get('ct_fxslow',0);
const fxLite=()=>FXQ==='lite'||X5RM()||(FXQ==='auto'&&(FXSLOW||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2));
const fxClass=()=>document.documentElement.classList.toggle('lite',fxLite());
fxClass();
/* mức Tự động: vài giây sau khi mở, đếm thử khung hình; ì thì chuyển sang mức nhẹ, mượt lại thì lần sau bật đủ */
let fxT=0;
function fxProbe(){clearTimeout(fxT);if(FXQ!=='auto'||X5RM())return;fxT=setTimeout(()=>{if(document.hidden||document.body.classList.contains('sh')||document.body.classList.contains('intro-on'))return fxProbe();
  let n=0,t0=0;const f=t=>{if(document.hidden)return;if(!t0)t0=t;n++;if(t-t0<1500)return requestAnimationFrame(f);const fps=n/((t-t0)/1000),slow=fps<(FXSLOW?50:42);if(slow!==FXSLOW){FXSLOW=slow;LS.set('ct_fxslow',slow?1:0);if(slow)fxRefresh()}};requestAnimationFrame(f)},6500)}
function fxRefresh(){fxClass();const d=$('#decor');if(d)d.dataset.s='-';applySeason();render()}
const x5Dot=()=>x5Spr('dot',x=>{const g=x.createRadialGradient(0,0,0,0,0,11);g.addColorStop(0,'#fff');g.addColorStop(.62,'#fff');g.addColorStop(.72,'rgba(150,172,220,.55)');g.addColorStop(1,'rgba(150,172,220,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,11,0,6.283);x.fill()});
const X5={on:'',C:null,cv:null,W:0,H:0,T:0};
/* hạt rơi / bay: mỗi hạt một ảnh nhỏ và một đường rơi kèm đung đưa, tính sẵn ra số rồi giao cho bộ đồ hoạ.
   (Viết bằng @keyframes với var() thì mỗi khung hình máy phải tính lại kiểu cho từng hạt, nặng gấp đôi.) */
let X5AN=[];
function x5Fall(s,n,front){const C=X5C[s],H=VH+70,box=document.createElement('div');box.className='x5p';
  for(let i=0;i<n;i++){const z=(i+.5)/n*.75+Math.random()*.25,o=C.mk(Math.random),sp=o.sp||x5Dot();let r;if(C.snow)r=o.sp?6+Math.random()*6:2+z*3.4;else{const[a,b]=o.sz||[6,10];r=(a+(b-a)*Math.random())*(.7+z*.5)}
    const d=(C.snow?19:21)-z*8+Math.random()*3,w=(6+Math.random()*16)*(i%2?1:-1),t=o.sp?20+Math.random()*50:0,e=document.createElement('i'),K=[];
    e.style.cssText=`left:${((i*61.8+Math.random()*9)%100).toFixed(1)}%;width:${(r*2).toFixed(1)}px;height:${(r*2).toFixed(1)}px;background-image:url(${sp._u=sp._u||sp.toDataURL()});opacity:${(front?.55+z*.25:.6+z*.4).toFixed(2)}`;box.appendChild(e);
    for(let k=0;k<=16;k++){const p=k/16,q=Math.sin(12.566*p+.9);K.push({transform:`translate(${x5f(w*Math.sin(12.566*p))}px,${x5f((C.up?1.04-1.12*p:1.1*p-.06)*H)}px) ${o.flip?`rotate3d(1,.6,.2,${x5f(40+90*q)}deg)`:`rotate(${x5f(t*q)}deg)`}`})}
    X5AN.push(e.animate(K,{duration:d*1e3,delay:-Math.random()*d*1e3,iterations:Infinity}))}
  return box}
/* hai lớp hạt: xa (sau nội dung) và gần (trước nội dung, mờ hơn) */
function x5Rain(s){const d=$('#decor'),f=$('#decor2');X5AN.forEach(a=>a.cancel());X5AN=[];document.querySelectorAll('.x5p').forEach(e=>e.remove());const n=X5C[s]&&!fxLite()?x5N(s):0;if(!n||!d||!f)return;f.appendChild(x5Fall(s,Math.round(n*.36),1));d.appendChild(x5Fall(s,Math.round(n*.64)));x5Hold()}
/* đang mở màn kéo lên, màn khoá hay hiệu ứng mở đầu thì hạt đứng yên cho nhẹ */
let x5Held=false;
function x5Hold(){const h=/\b(sh|gated|intro-on)\b/.test(document.body.className);if(h===x5Held&&!X5AN.some(a=>(a.playState==='paused')!==h))return;x5Held=h;X5AN.forEach(a=>h?a.pause():a.play())}
new MutationObserver(x5Hold).observe(document.body,{attributes:true,attributeFilter:['class']});
const x5N=s=>{const d=X5C[s].dens;return Math.round((X5C[s].snow?26:15)*Math.min(1.5,Math.max(.8,VW/420))*(d>1?1.1:1))};
/* dải trang trí trên cùng: phần nhấp nháy và phần đung đưa tách thành từng lớp riêng, lớp nền đứng yên */
function x5Layer(top){if(!top||top._l)return;top._l=1;const base=top.querySelector('svg'),W=base.getAttribute('width'),H=base.getAttribute('height'),NS=base.namespaceURI,df=base.querySelector('defs');
  const mk=(cls,css)=>{const v=document.createElementNS(NS,'svg');v.setAttribute('class',cls);v.setAttribute('style',css);top.appendChild(v);return v};
  const B=[...base.querySelectorAll('.x5b')];if(B.length){const L=[0,1,2].map(i=>{const v=mk('x5tw',`left:0;top:0;width:${W}px;height:64px;--l:-${i*.9}s`);v.setAttribute('viewBox',`0 0 ${W} 64`);return v});B.forEach((g,i)=>{const c=g.querySelector('circle');if(c)L[i%3].appendChild(c)})}
  const O=[...base.querySelectorAll('.x5o')],st=Math.max(1,Math.ceil(O.length/8));O.forEach((g,i)=>{if(i%st)return;const m=/transform-origin:\s*([\d.-]+)px ([\d.-]+)px/.exec(g.getAttribute('style')||'');if(!m)return;const x=+m[1],y=+m[2],v=mk('x5sw',`left:${x5f(x-32)}px;top:${x5f(y)}px;--l:-${(i*.53%3).toFixed(2)}s`);v.setAttribute('width',64);v.setAttribute('height',96);v.setAttribute('viewBox','0 0 64 96');const w=document.createElementNS(NS,'g');w.setAttribute('transform',`translate(${x5f(32-x)} ${x5f(-y)})`);while(g.firstChild)w.appendChild(g.firstChild);v.appendChild(w);g.remove()})}
/* ---------- lớp phủ mép khung: tuyết ở đây, các chất liệu khác ở 32c ---------- */
function capSvg(W,R,runs,seed,E=18){const r=X5RND(seed),S=5;let sh='',sn='',hi='';
  const edge=x=>E+(x<R?R-Math.sqrt(Math.max(0,R*R-(R-x)*(R-x))):x>W-R?R-Math.sqrt(Math.max(0,R*R-(x-W+R)*(x-W+R))):0);
  const sm=P=>{let d=`M${x5f(P[0][0])} ${x5f(P[0][1])}`;for(let i=1;i<P.length-1;i++){const a=P[i],b=P[i+1];d+=`Q${x5f(a[0])} ${x5f(a[1])} ${x5f((a[0]+b[0])/2)} ${x5f((a[1]+b[1])/2)}`}return d+`L${x5f(P[P.length-1][0])} ${x5f(P[P.length-1][1])}`};
  for(const[a,b]of runs){const w=b-a,M=Array.from({length:Math.max(2,Math.round(w/58))},(_,i,)=>({c:a+w*(i+.25+r()*.5)/Math.max(2,Math.round(w/58)),s:15+r()*20,h:2.5+r()*5.5})),D=[];let x=a+4;while(x<b-6){const lw=11+r()*20;D.push([x,Math.min(b-4,x+lw),r()<.22?6+r()*4.5:1.5+r()*3.6]);x+=lw}
    const env=(q,k)=>Math.pow(Math.max(0,Math.min(1,(q-a)/k,(b-q)/k)),.55),up=q=>env(q,20)*(4.4+M.reduce((s,m)=>s+m.h*Math.exp(-((q-m.c)**2)/(2*m.s*m.s)),0)),dn=q=>{const l=D.find(o=>q>=o[0]&&q<=o[1]);return env(q,14)*(2.4+(l?l[2]*Math.pow(Math.max(0,Math.sin(Math.PI*(q-l[0])/(l[1]-l[0]))),.75):0))};
    const T=[],B=[];for(let q=a;q<=b+.1;q+=Math.min(S,w/8)){T.push([q,edge(q)-up(q)]);B.push([q,edge(q)+dn(q)])}
    const p=sm(T)+sm(B.reverse()).replace('M','L')+'Z';sn+=p;hi+=sm(T.slice(3,-3).map(([q,y])=>[q,y+2.6]))}
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='44' viewBox='0 0 ${W} 44'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='44' gradientUnits='userSpaceOnUse'><stop offset='.1' stop-color='#fff'/><stop offset='.44' stop-color='#fbfdff'/><stop offset='.56' stop-color='#e3edfb'/><stop offset='.72' stop-color='#bcd2f0'/></linearGradient></defs><path d='${sn}' fill='#6f8fc4' opacity='.28' transform='translate(0 2.4)'/><path d='${sn}' fill='url(#g)' stroke='#c3d5f0' stroke-width='.7'/></svg>`}
const capUrl=v=>`url("data:image/svg+xml,${encodeURIComponent(v).replace(/'/g,'%27')}")`;
let capK='',capV=0;   // bề ngang chỉ đo một lần cho mỗi cỡ màn hình; đo lại sau mỗi lần vẽ sẽ bắt máy dàn trang hai lần
const capF=w=>[[9,w-9]];
let capZ=null;   // đo sẵn
function capSize(){if(capZ){const z=capZ;capZ=null;return z}const m=$('main.view'),n=$('#nav'),s=$('#sheet');return{m:Math.round(m?m.offsetWidth:Math.min(560,VW)-32),n:n&&n.offsetWidth?Math.round(n.offsetWidth):0,s:Math.round(s&&s.offsetWidth||Math.min(560,VW))}}
function capMake(){const s=season(),F=EDGE[EDGEOF[s]];if(!F||capV&&capK.startsWith(s+'|'))return;const z=capSize(),k=[s,z.m,z.n,z.s].join('|');capV=z.n||document.body.classList.contains('wide')?1:0;   // lúc còn màn khoá PIN thì thanh dưới chưa hiện, lần sau đo lại
  if(k===capK||z.m<60)return;capK=k;const r=document.documentElement;
  [11,29,47,83].forEach((sd,i)=>r.style.setProperty('--cap'+i,capUrl(F(z.m,26,capF(z.m),sd))));
  if(z.n)r.style.setProperty('--capn',capUrl(F(z.n,30,[[11,z.n*.385],[z.n*.615,z.n-11]],61,.4)));r.style.setProperty('--caps',capUrl(F(z.s,32,capF(z.s),17)))}
function snowy(){return !!EDGEOF[season()]}
const CAPT='main .sec>.hero,main .sec>.card,main .sec>.wrapcta,main>.card,main>.grp,main>.v5me,main>.v5card,main .list';
function snowCaps(){if(!decOk)return;const on=snowy();document.documentElement.classList.toggle('snowy',on);const nv=$('#nav'),o=nv&&nv.querySelector('.cap');if(!on){if(o)o.remove();return}capMake();if(nv&&!o){const c=document.createElement('i');c.className='cap nv';nav_prepend(nv,c)}
  const L=[...document.querySelectorAll(CAPT)].slice(0,60);L.forEach((e,i)=>{const p0=e.previousElementSibling;if(p0&&p0.className==='cap')return;const c=document.createElement('i');c.className='cap';c.setAttribute('aria-hidden','true');c.style.setProperty('--k',`var(--cap${i%4})`);if(e.style.getPropertyValue('--i'))c.style.setProperty('--i',e.style.getPropertyValue('--i'));const pc=perch(e,i);if(pc)c.innerHTML=pc;e.before(c)})}
const nav_prepend=(n,c)=>n.prepend(c);
/* vài món đồ của mùa ngồi trên mép khung (không đặt ở Cài đặt, thẻ tổng chi, các dòng nhắc) */
const PCH={};
function perch(e,i){const s=season();if(ui.tab==='set'||!PERCH[s])return '';const k=(e.closest('.sec')||{dataset:{}}).dataset.sec||'';if(!k||k==='hero'||k==='alerts'||k==='wrap')return '';const P=PCH[s]=PCH[s]||PERCH[s]();return Array.isArray(P)?P[(i*2+3)%P.length]:P[k]||''}
let capT=0;addEventListener('resize',()=>{clearTimeout(capT);capT=setTimeout(()=>{capV=0;if(snowy())capMake()},120)});
/* ---------- vật bay ngang ----------
   Mọi thứ vẽ sẵn thành ảnh rồi giao đường bay cho bộ đồ hoạ (WAAPI), luồng chính không phải tính từng khung hình. Bay xong tự gỡ. */
const x5Quiet=()=>document.hidden||/\b(sh|gated|intro-on)\b/.test(document.body.className);
function x5Plan(ms){clearTimeout(X5.T);if(!X5.on||fxLite())return;X5.T=setTimeout(x5Fly,ms)}
const x5Gap=()=>X5.C?X5.C.gap[0]+Math.random()*(X5.C.gap[1]-X5.C.gap[0]):6e4;
function x5End(){const X=X5;if(X.cv)X.cv.remove();X.cv=null}
function x5Fly(){const X=X5;if(!X.on||fxLite())return;if(x5Quiet()||X.cv)return x5Plan(6000);const k=X.C.ev;X.W=VW;X.H=VH;try{X5SPR[k]?x5Sprite(k):x5Flock(k)}catch(e){console.warn('x5',e);x5End()}}
const x5Done=el=>()=>{if(X5.cv!==el)return el.remove();x5End();x5Plan(x5Gap())};
/* xe tuần lộc, phù thuỷ, máy bay: vài khung hình thay phiên cho có cử động */
const X5SPR={sleigh:{w:176,h:76,ox:56,oy:52,fr:[173,518],px:W=>W/2,py:y=>y-11+Math.sin(4.5)*6,x:(p,W)=>-150+(W+300)*p,y:p=>-22*p+Math.sin(p*9)*6,d:W=>Math.max(6500,W*11),tw:['#ffd25e','#fff4b8']},
  witch:{w:168,h:96,ox:132,oy:44,fr:[70,210],px:W=>W/2,py:(y,t)=>y-30+Math.sin(t/300)*3,x:(p,W)=>-60+(W+230)*p,y:p=>-30*Math.sin(p*Math.PI)+Math.sin(p*18)*3,d:W=>Math.max(7500,W*14),tw:['#b98cff','#7be08a']},
  plane:{w:236,h:46,ox:24,oy:24,fr:[0,250,500,750],px:W=>W/2-125,py:y=>y+Math.sin(4)*5,x:(p,W)=>W+40-(W+330)*p,y:p=>Math.sin(p*8)*5,d:W=>Math.max(10000,W*20)}};
function x5Sprite(k){const X=X5,C=X5SPR[k],E=X5EV[k],W=X.W,s=E.start(X),D=Math.min(2,devicePixelRatio||1),el=document.createElement('div'),n=C.fr.length;el.className='x5fly';el.setAttribute('aria-hidden','true');el.style.cssText=`width:${C.w}px;height:${C.h}px`;
  C.fr.forEach((t,i)=>{const c=document.createElement('canvas');c.width=C.w*D;c.height=C.h*D;const x=c.getContext('2d');x.setTransform(D,0,0,D,0,0);x.translate(C.ox-C.px(W),C.oy-C.py(s.y,t));E.draw(X,x,s,s.d*.5,t);x.globalAlpha=1;c.style.animation=`x5f${n===2?2:4} ${n===2?.36:1}s steps(1) -${(i*(n===2?.18:.25)).toFixed(2)}s infinite`;el.appendChild(c)});
  if(C.tw)for(let i=0;i<6;i++){const q=document.createElement('i');q.style.cssText=`left:${C.ox-44-i*9}px;top:${C.oy-6+Math.sin(i*2)*8}px;background:${C.tw[i%2]};animation-delay:-${i*.17}s`;el.appendChild(q)}
  document.body.appendChild(el);X.cv=el;const K=[];for(let i=0;i<=16;i++){const p=i/16;K.push({transform:`translate(${(C.x(p,W)-C.ox).toFixed(1)}px,${(s.y+C.y(p)-C.oy).toFixed(1)}px)`})}
  el.animate(K,{duration:C.d(W),easing:'linear'}).onfinish=x5Done(el)}
/* bầy nhỏ: mỗi món là {w,h,b: hình, x,y: đường bay theo p từ 0 đến 1, d: thời gian, l: trễ, c: lớp đung đưa} */
const x5Img=(vb,b)=>capUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${b}</svg>`);
const rnd=(a,b)=>a+Math.random()*(b-a);
const X5HEART='M0 7C-9 1 -8 -7 -2.6 -7C-1 -7 0 -6 0 -4.5C0 -6 1 -7 2.6 -7C8 -7 9 1 0 7Z';
const X5FK={
  balloons:(W,H)=>['#ff5d8f','#ffb3c7','#f06292','#ff8fb6','#e2457a'].map((c,i)=>{const k=rnd(1.7,2.5),x=W*(.12+.19*i)+rnd(-15,15);return{w:20*k,h:44*k,b:x5Img('-10 -9 20 44',`<path d="M0 7Q4 18 0 26T-1 34" stroke="#a58fae" stroke-width=".8" fill="none" opacity=".75"/><path d="${X5HEART}" fill="${c}"/><ellipse cx="-3.6" cy="-3.6" rx="1.8" ry="1.1" transform="rotate(-28 -3.6 -3.6)" fill="#fff" opacity=".6"/>`),x:()=>x,y:p=>H+20-(H+40+44*k)*p,d:rnd(9500,12500),l:i*650,c:'sw'}}),
  lanterns:(W,H)=>[0,1,2,3,4].map(i=>{const k=rnd(.85,1.3),x=W*(.1+.2*i)+rnd(-15,15);return{w:64*k,h:64*k,b:x5Img('-32 -30 64 64','<defs><radialGradient id="a"><stop offset="0" stop-color="#ffc864" stop-opacity=".6"/><stop offset="1" stop-color="#ffc864" stop-opacity="0"/></radialGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf6b"/><stop offset="1" stop-color="#ff7a3d"/></linearGradient></defs><circle cy="2" r="30" fill="url(#a)"/><path d="M-8 -12H8L11 12Q0 15 -11 12Z" fill="url(#b)"/><ellipse cy="9" rx="4" ry="3" fill="#fffad2"/>'),x:()=>x,y:p=>H+10-(H+20+64*k)*p,d:rnd(13000,17000),l:i*1300,c:'sw',fade:1}}),
  butterflies:(W,H)=>[['#ffb3c7','#ff7aa2',1],['#9fd3ff','#5aa8f0',-1]].map(([a,b,dir],i)=>{const y0=rnd(120,120+H*.35),ph=rnd(0,6);return{w:30,h:26,wing:x5Img('0 -11 15 22',`<ellipse cx="6" cy="-4" rx="7" ry="6" transform="rotate(-23 6 -4)" fill="${a}"/><ellipse cx="5" cy="4" rx="5" ry="4" transform="rotate(23 5 4)" fill="${b}"/>`),b:x5Img('-15 -13 30 26','<ellipse rx="1.4" ry="6" fill="#5b4a5e"/><path d="M0 -5L-2.5 -10M0 -5L2.5 -10" stroke="#5b4a5e" stroke-width=".8"/>'),x:p=>dir>0?-34+(W+64)*p:W+4-(W+38)*p,y:p=>y0+Math.sin(p*14+ph)*26,r:dir*14,d:9000+i*1500,l:i*500}}),
  gust:(W,H)=>Array.from({length:18},()=>{const z=rnd(12,22),y0=H*rnd(.15,.75),ph=rnd(0,6),sp=X5.C.mk(Math.random).sp;return{w:z,h:z,b:`url(${sp._u=sp._u||sp.toDataURL()})`,x:p=>-30+(W+70)*p,y:p=>y0+Math.sin(ph+p*W/40)*24,d:rnd(2400,4400)*Math.max(1,W/520),l:rnd(0,1700),c:'fl'}}),
  star:(W,H)=>[{w:100,h:44,b:x5Img('0 0 100 44','<defs><linearGradient id="a" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c8dcff" stop-opacity="0"/></linearGradient><radialGradient id="b"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#e6f0ff" stop-opacity=".8"/><stop offset="1" stop-color="#bcd6ff" stop-opacity="0"/></radialGradient></defs><path d="M6 39L96 2" stroke="url(#a)" stroke-width="2.4" stroke-linecap="round"/><circle cx="6" cy="38" r="6" fill="url(#b)"/>'),x:(p=>q=>p-260*q)(W*rnd(.55,.95)),y:(p=>q=>p+110*q)(rnd(20,100)),d:1100,l:0,star:1}]};
const x5Path=o=>{const n=o.star?4:16;return Array.from({length:n+1},(_,i)=>{const p=i/n;return{transform:`translate(${x5f(o.x(p))}px,${x5f(o.y(p))}px)${o.r?` rotate(${o.r}deg)`:''}`,...(o.star?{opacity:Math.sin(p*Math.PI)}:o.fade?{opacity:Math.min(1,(1-p)*4)}:{})}})};
function x5Flock(k){const X=X5,W=X.W,H=X.H;if(k==='fireworks')return x5Fire();const el=document.createElement('div');el.className='x5fk';el.setAttribute('aria-hidden','true');document.body.appendChild(el);X.cv=el;let end=0,last=null;
  for(const o of X5FK[k](W,H)){const e=document.createElement('div'),i=document.createElement('i');e.style.cssText=`width:${o.w.toFixed(1)}px;height:${o.h.toFixed(1)}px`;i.className=o.c||'';i.style.cssText=`background-image:${o.b};--l:-${rnd(0,3).toFixed(1)}s;--q:${rnd(2.2,3.4).toFixed(1)}s`;e.appendChild(i);
    if(o.wing)for(const c of['wl','wr']){const w=document.createElement('u');w.className=c;w.style.backgroundImage=o.wing;e.appendChild(w)}
    el.appendChild(e);const an=e.animate(x5Path(o),{duration:o.d,delay:o.l,fill:'both',easing:'linear'});if(o.d+o.l>end){end=o.d+o.l;last=an}}
  last.onfinish=x5Done(el)}
/* pháo hoa: vệt bay lên, chớp sáng, hai lớp tia nở ra rồi rơi nhẹ và tắt dần */
function x5Fire(){const X=X5,W=X.W,H=X.H,el=document.createElement('div');el.className='x5fk';el.setAttribute('aria-hidden','true');document.body.appendChild(el);X.cv=el;const add=(css,K,o)=>{const e=document.createElement('div');e.style.cssText=css;el.appendChild(e);return e.animate(K,{fill:'both',...o})};
  const C=[['#ffd24a','#fff2a8'],['#ff6b6b','#ffd24a'],['#ff8fd1','#fff'],['#7fd1ff','#fff'],['#a7e88a','#ffd24a']];let last=null;
  [0,520,1150,1700,2350].forEach((at,i)=>{const c=C[Math.floor(Math.random()*5)],x=W*rnd(.16,.84),y=rnd(76,196),R=rnd(74,104),up=620;let ray='',dot='';
    for(let j=0;j<30;j++){const a=j/30*6.283+rnd(-.05,.05),r1=rnd(74,96),r0=r1*.42,m=c[j%2];ray+=`<path d="M${x5f(Math.cos(a)*r0)} ${x5f(Math.sin(a)*r0)}L${x5f(Math.cos(a)*r1)} ${x5f(Math.sin(a)*r1)}" stroke="${m}" stroke-width="2.1" stroke-linecap="round"/><circle cx="${x5f(Math.cos(a)*r1)}" cy="${x5f(Math.sin(a)*r1)}" r="2" fill="#fff"/>`;if(j%2){const b=rnd(0,6.283),q=rnd(16,62);dot+=`<circle cx="${x5f(Math.cos(b)*q)}" cy="${x5f(Math.sin(b)*q)}" r="${x5f(rnd(1.2,2.4))}" fill="${c[1]}"/>`}}
    add(`width:3px;height:26px;border-radius:2px;background:linear-gradient(${c[1]},transparent)`,[{transform:`translate(${x-1.5}px,${H*.52}px)`,opacity:.9},{transform:`translate(${x-1.5}px,${y}px)`,opacity:.9,offset:.94},{transform:`translate(${x-1.5}px,${y-4}px)`,opacity:0}],{duration:up,delay:at,easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'}).effect.target.style.opacity=0;
    const box=(z,b)=>`left:${x5f(x-z)}px;top:${x5f(y-z)}px;width:${x5f(z*2)}px;height:${x5f(z*2)}px;background:${b} center/100% 100% no-repeat`;
    add(box(46,`radial-gradient(circle,#fff,${c[0]} 28%,transparent 68%)`),[{transform:'scale(.1)',opacity:0},{transform:'scale(1)',opacity:.85,offset:.3},{transform:'scale(1.25)',opacity:0}],{duration:420,delay:at+up,easing:'ease-out'});
    add(box(R,x5Img('-100 -100 200 200',ray)),[{transform:'scale(.06)',opacity:1},{transform:'scale(.86)',opacity:1,offset:.34,easing:'ease-out'},{transform:'translateY(6px) scale(1)',opacity:.85,offset:.6},{transform:'translateY(22px) scale(1.06)',opacity:0}],{duration:1750,delay:at+up,easing:'cubic-bezier(.1,.7,.3,1)'});
    last=add(box(R*.9,x5Img('-70 -70 140 140',dot)),[{transform:'scale(.1)',opacity:0},{transform:'scale(.8)',opacity:.4,offset:.25},{transform:'translateY(4px) scale(1)',opacity:1,offset:.5},{transform:'translateY(16px) scale(1.04)',opacity:.35,offset:.66},{transform:'translateY(22px) scale(1.06)',opacity:.9,offset:.78},{transform:'translateY(34px) scale(1.08)',opacity:0}],{duration:2100,delay:at+up+90});
    setTimeout(()=>{if(X5.cv===el&&!x5Quiet())try{snd('pop')}catch(e){}},at+up)});
  last.onfinish=x5Done(el)}
function x5Start(s){if(X5.on===s)return;x5Stop();X5.on=s;X5.C=X5C[s];document.documentElement.classList.add('x5');x5Plan(5200)}
function x5Stop(){clearTimeout(X5.T);x5End();X5.on='';X5.C=null;document.documentElement.classList.remove('x5')}
/* chạm: tung vài hạt (phần tử nhỏ, tự biến mất) */
document.addEventListener('pointerdown',e=>{if(!X5.on||fxLite()||x5Quiet()||!e.target.closest||e.target.closest('input,textarea,select,#sheet,#gate,#intro'))return;const b=X5.C.burst,f=document.createDocumentFragment(),x=e.clientX,y=e.clientY,L=[];
  for(let i=0;i<8;i++){const a=-Math.PI/2+(i/7-.5)*2.5+(Math.random()-.5)*.3,v=26+Math.random()*34,o=Array.isArray(b)?{sp:X5D.spark(b[i%b.length])}:X5.C.mk(Math.random),sp=o.sp||x5Dot(),z=o.sp?7+Math.random()*6:4+Math.random()*4,el=document.createElement('canvas');el.width=el.height=48;el.getContext('2d').drawImage(sp,0,0);el.className='x5bp';el.style.cssText=`left:${x-z}px;top:${y-z}px;width:${z*2}px;height:${z*2}px`;f.appendChild(el);
    const up=b==='bubbles'||b==='hearts'?-34:26;L.push([el,Math.cos(a)*v,Math.sin(a)*v,up])}
  document.body.appendChild(f);for(const[el,dx,dy,g]of L){el.animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(1) rotate(40deg)`,opacity:.95,offset:.45,easing:'ease-in'},{transform:`translate(${dx*1.25}px,${dy+g}px) scale(.7) rotate(90deg)`,opacity:0}],{duration:620+Math.random()*160,easing:'cubic-bezier(.2,.8,.4,1)'}).onfinish=()=>el.remove()}},{passive:true});
/* ================= HÌNH VẼ XE TUẦN LỘC, MÁY BAY, PHÙ THUỶ ================= */
const x5Sil=()=>x5Dark()?'rgba(235,240,255,.9)':'rgba(72,80,130,.78)';
const X5EV={
  sleigh:{start:X=>({y:78+Math.random()*22,d:Math.max(6000,X.W*9)}),draw(X,cx,s,e,t){const p=e/s.d;if(p>1)return 1;const k=X.W<500?1:1.25,x=-140+(X.W+280)*p,y=s.y-22*p+Math.sin(p*9)*6;
    const C=x5Sil();cx.save();cx.translate(x,y);cx.scale(k,k);cx.fillStyle=C;cx.strokeStyle=C;cx.lineCap='round';cx.lineJoin='round';
    const deer=(dx,ph,nose)=>{cx.beginPath();cx.ellipse(dx,0,9,4.4,-.08,0,6.283);cx.fill();cx.lineWidth=3;cx.beginPath();cx.moveTo(dx+6,-2);cx.lineTo(dx+11,-9);cx.stroke();cx.beginPath();cx.ellipse(dx+13.5,-10.5,4.2,2.5,.2,0,6.283);cx.fill();
      cx.lineWidth=1.2;cx.beginPath();cx.moveTo(dx+11,-12);cx.lineTo(dx+8,-19);cx.moveTo(dx+9,-16);cx.lineTo(dx+5,-18);cx.moveTo(dx+13,-12.5);cx.lineTo(dx+15,-19);cx.moveTo(dx+14.2,-16);cx.lineTo(dx+18,-17);cx.stroke();
      cx.lineWidth=1.8;const a=Math.sin(ph)*4.5,b=Math.sin(ph+2)*4.5;cx.beginPath();cx.moveTo(dx+5,2);cx.lineTo(dx+7+a,9);cx.moveTo(dx+3,2);cx.lineTo(dx+4-b,9);cx.moveTo(dx-5,2);cx.lineTo(dx-7-a,9);cx.moveTo(dx-7,1);cx.lineTo(dx-9+b,8);cx.stroke();
      if(nose){cx.save();cx.fillStyle='#ff4d5e';cx.shadowColor='#ff4d5e';cx.shadowBlur=10;cx.beginPath();cx.arc(dx+17.6,-10,1.9,0,6.283);cx.fill();cx.restore()}};
    const ph=t/110;deer(62,ph,true);deer(36,ph+1.4,false);cx.lineWidth=.9;cx.beginPath();cx.moveTo(12,-6);cx.quadraticCurveTo(24,-1,27,-1);cx.lineTo(53,-1);cx.stroke();
    cx.beginPath();cx.moveTo(-20,-12);cx.lineTo(8,-6);cx.quadraticCurveTo(15,-6,13,0);cx.lineTo(-17,0);cx.quadraticCurveTo(-23,-2,-20,-12);cx.fill();
    cx.lineWidth=1.6;cx.beginPath();cx.moveTo(-22,5);cx.lineTo(12,5);cx.quadraticCurveTo(19,5,17,-1);cx.moveTo(-12,0);cx.lineTo(-12,5);cx.moveTo(4,0);cx.lineTo(4,5);cx.stroke();
    cx.beginPath();cx.arc(-13,-15,6,0,6.283);cx.fill();cx.beginPath();cx.ellipse(-4,-13,5,6,0,0,6.283);cx.fill();cx.beginPath();cx.arc(-2,-21,3.4,0,6.283);cx.fill();
    cx.beginPath();cx.moveTo(-5.5,-23);cx.lineTo(1.5,-24);cx.lineTo(-6,-30);cx.closePath();cx.fill();cx.beginPath();cx.arc(-6.4,-30.4,1.6,0,6.283);cx.fill();cx.restore();}},
  plane:{start:X=>({y:92+Math.random()*20,d:Math.max(9000,X.W*20)}),draw(X,cx,s,e,t){const p=e/s.d;if(p>1)return 1;const x=X.W+40-(X.W+330)*p,y=s.y+Math.sin(p*8)*5,dark=x5Dark();
    cx.save();cx.translate(x,y);cx.fillStyle=dark?'#e8eefc':'#fff';cx.strokeStyle='#5b6b9a';cx.lineWidth=1.2;
    cx.beginPath();cx.ellipse(0,0,16,4.6,0,0,6.283);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-2,0);cx.lineTo(6,-11);cx.lineTo(10,-11);cx.lineTo(6,0);cx.closePath();cx.fill();cx.stroke();
    cx.beginPath();cx.moveTo(12,-2);cx.lineTo(17,-10);cx.lineTo(19,-10);cx.lineTo(17,0);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#4fc3f7';cx.beginPath();cx.ellipse(-9,-1.4,3.2,2,0,0,6.283);cx.fill();
    const bx=46,wv=i=>Math.sin(t/160+i*.6)*2.4;cx.strokeStyle='#8a8aa8';cx.lineWidth=.8;cx.beginPath();cx.moveTo(16,0);cx.lineTo(bx,wv(0));cx.stroke();
    cx.font='800 12px Nunito,system-ui,sans-serif';const txt='Hè vui nha cậu!',bw=cx.measureText(txt).width+18;cx.fillStyle='#ffd24a';cx.beginPath();for(let i=0;i<=8;i++){const xx=bx+bw*i/8;i?cx.lineTo(xx,-9+wv(i)):cx.moveTo(xx,-9+wv(i))}for(let i=8;i>=0;i--)cx.lineTo(bx+bw*i/8,9+wv(i));cx.closePath();cx.fill();
    cx.fillStyle='#b5491d';cx.fillText(txt,bx+9,4+wv(4));cx.restore()}},
  witch:{start:X=>({y:96+Math.random()*30,d:Math.max(7000,X.W*14)}),draw(X,cx,s,e,t){const p=e/s.d;if(p>1)return 1;const x=-120+(X.W+240)*p,y=s.y-30*Math.sin(p*Math.PI)+Math.sin(t/300)*3,C=x5Dark()?'rgba(235,225,255,.9)':'rgba(60,40,95,.82)';
    cx.save();cx.translate(x,y);cx.fillStyle=C;cx.strokeStyle=C;cx.lineCap='round';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(-26,3);cx.lineTo(18,-1);cx.stroke();
    cx.beginPath();cx.moveTo(-26,3);cx.lineTo(-38,-3);cx.lineTo(-36,3);cx.lineTo(-39,9);cx.closePath();cx.fill();
    cx.beginPath();cx.moveTo(-8,1);cx.lineTo(4,0);cx.lineTo(-2,-14);cx.closePath();cx.fill();cx.beginPath();cx.arc(-1,-17,3.6,0,6.283);cx.fill();
    cx.beginPath();cx.moveTo(-8,-18.5);cx.lineTo(7,-20);cx.lineTo(-4,-21);cx.lineTo(-9,-32);cx.closePath();cx.fill();
    cx.beginPath();cx.moveTo(-6,-10);cx.quadraticCurveTo(-20,-12,-24,-4);cx.lineTo(-14,-6);cx.closePath();cx.fill();
    cx.beginPath();cx.arc(10,-4,3,0,6.283);cx.fill();cx.beginPath();cx.moveTo(8,-6);cx.lineTo(9,-10);cx.lineTo(11,-7);cx.moveTo(11,-7);cx.lineTo(13,-10);cx.lineTo(13,-6);cx.fill();cx.restore();
    for(let i=0;i<3;i++){const bx=x-50-i*26,by=y+10+Math.sin(t/200+i*2)*8+i*6,w=.4+.6*Math.abs(Math.sin(t/90+i));cx.save();cx.translate(bx,by);cx.scale(w,1);cx.drawImage(X5D.bat(),-12,-12,24,24);cx.restore()}}}};
/* ================= BẬT / TẮT ================= */
/* lúc mới mở app: hiện nội dung trước, trang trí vẽ ngay sau đó một nhịp */
let decOk=false;
{const _a=applySeason;applySeason=function(){if(!decOk){const s0=season();document.documentElement.dataset.season=s0;document.documentElement.classList.toggle('x5',!!X5C[s0]);if(applySeason._w)return;applySeason._w=1;const go=()=>{decOk=true;if(EDGEOF[season()])capZ=capSize();applySeason();try{scenePaint();snowCaps()}catch(e){console.warn(e)}};requestAnimationFrame(()=>setTimeout(go,20));return}
  const was=($('#decor')||{dataset:{}}).dataset.s,r=_a.apply(this,arguments),s=x5Season(),d2=$('#decor2');
  if(was!==s&&d2){d2.innerHTML='';x5Rain(s);x5Layer($('#decor .x5top'))}
  if(X5C[s])x5Start(s);else x5Stop();return r}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{x5Count();snowCaps();footWatch()}catch(e){console.warn(e)}return r}}
{const _s=secsReady;secsReady=function(){_s();try{snowCaps()}catch(e){}}}
/* cảnh cuối trang: chỉ cử động vài giây khi cuộn tới */
let footIO=null;function footWatch(){const f=$('.sfoot');if(footIO)footIO.disconnect();if(!f||fxLite()||!('IntersectionObserver' in window))return;footIO=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{threshold:.25});footIO.observe(f)}
Object.assign(A,{fxq(el){FXQ=el.dataset.k;LS.set('ct_fx',FXQ);if(FXQ==='auto'){FXSLOW=false;LS.set('ct_fxslow',0)}fxRefresh();if($('#sheet')&&document.body.classList.contains('sh'))refreshSheet();fxProbe()}});
fxProbe();document.addEventListener('visibilitychange',()=>{if(document.hidden){if(X5.cv)x5End()}else if(X5.on&&!X5.cv)x5Plan(4000)});

/* ===== 32a-canh.js ===== */
/* ===== v6.1: bộ hình vẽ cho khung cảnh trong thẻ tổng chi =====
   Mỗi mùa một khung cảnh (32b), mỗi khung cảnh có 3 lúc: ngày (d), chiều (e), tối (n).
   Vẽ xong đóng thành ảnh SVG rồi dùng lại, không vẽ lại theo từng khung hình. Khung vẽ rộng 360, cao 160; gốc toạ độ của mỗi vật là chân của nó. */
const N1=n=>(+n).toFixed(1);
const LG=(id,st,h)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}">${st.map((s,i)=>`<stop offset="${Array.isArray(s)?s[0]:N1(i/(st.length-1))}" stop-color="${Array.isArray(s)?s[1]:s}"${Array.isArray(s)&&s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')}</linearGradient>`;
const RG=(id,st,cx=.5,cy=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".5">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const AT=(x,y,k,b,r=0)=>`<g transform="translate(${N1(x)} ${N1(y)}) scale(${k})${r?` rotate(${r})`:''}">${b}</g>`;
const SHD=(rx,ry=rx*.16,o=.16)=>`<ellipse rx="${rx}" ry="${N1(ry)}" fill="#20264d" opacity="${o}"/>`;
/* đồi: đường cong trơn qua các điểm */
function HILL(P,fill,rim){let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],e=P[Math.min(P.length-1,i+2)];d+=`C${N1(b[0]+(c[0]-a[0])/6)} ${N1(b[1]+(c[1]-a[1])/6)} ${N1(c[0]-(e[0]-b[0])/6)} ${N1(c[1]-(e[1]-b[1])/6)} ${c[0]} ${c[1]}`}
  return `<path d="${d}L${P[P.length-1][0]} 160L${P[0][0]} 160Z" fill="${fill}"/>${rim?`<path d="${d}" fill="none" stroke="${rim}" stroke-width="1.6" opacity=".7"/>`:''}`}
const CLOUD=(x,y,k,c='#fff',o=.9)=>AT(x,y,k,`<path d="M-26 0a9 9 0 0 1 3-17a13 13 0 0 1 24-5a11 11 0 0 1 17 8a7.5 7.5 0 0 1 4 14z" fill="${c}" opacity="${o}"/>`);
const SPK4=(x,y,r,c='#fff',o=1)=>`<path d="M${N1(x)} ${N1(y-r)}Q${N1(x)} ${N1(y)} ${N1(x+r)} ${N1(y)}Q${N1(x)} ${N1(y)} ${N1(x)} ${N1(y+r)}Q${N1(x)} ${N1(y)} ${N1(x-r)} ${N1(y)}Q${N1(x)} ${N1(y)} ${N1(x)} ${N1(y-r)}Z" fill="${c}" opacity="${o}"/>`;
const FLW=(x,y,k,c,m,r=0)=>AT(x,y,k,`${[0,72,144,216,288].map(a=>`<path d="M0 0C-4.6 -2.6 -4.6 -8.6 0 -10C4.6 -8.6 4.6 -2.6 0 0Z" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="2.3" fill="${m}"/>`,r);
const GLOW=(x,y,r,c='#ffd98a',o=.8)=>`<radialGradient id="gw${N1(x)}_${N1(y)}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".45" stop-color="${c}" stop-opacity="${N1(o*.35)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${N1(x)}" cy="${N1(y)}" r="${r}" fill="url(#gw${N1(x)}_${N1(y)})"/>`;
/* ---- cây thông nhiều tầng, tuyết phủ ---- */
function FIR(x,y,h,o={}){const w=h*.6,g=o.g||['#5fbd93','#2f8160','#1f5f48'],id='fr'+Math.round(x*7+y+h);let b=SHD(w*.5)+`<path d="M${N1(-h*.045)} 0h${N1(h*.09)}v${N1(-h*.16)}h${N1(-h*.09)}z" fill="#7a4f38"/>`;
  for(let i=0;i<4;i++){const wy=-h*(.09+.205*i),hw=w/2*(1-.2*i),tp=wy-h*(i===3?.27:.33),n=4,sw=hw*2/n;let sc='';for(let k=0;k<n;k++)sc+=`q${N1(-sw/2)} ${N1(h*.05)} ${N1(-sw)} 0`;
    b+=`<path d="M${N1(-hw)} ${N1(wy)}Q${N1(-hw*.34)} ${N1(wy-h*.12)} 0 ${N1(tp)}Q${N1(hw*.34)} ${N1(wy-h*.12)} ${N1(hw)} ${N1(wy)}${sc}Z" fill="url(#${id})"/>`;
    if(o.snow!==0)b+=`<path d="M0 ${N1(tp-.6)}Q${N1(-hw*.3)} ${N1(wy-h*.14)} ${N1(-hw*.82)} ${N1(wy-h*.035)}q${N1(hw*.13)} ${N1(h*.04)} ${N1(hw*.3)} ${N1(-h*.012)}t${N1(hw*.34)} ${N1(-h*.004)}t${N1(hw*.36)} ${N1(-h*.006)}t${N1(hw*.34)} ${N1(-h*.004)}t${N1(hw*.3)} ${N1(h*.026)}Q${N1(hw*.3)} ${N1(wy-h*.14)} 0 ${N1(tp-.6)}Z" fill="#fff" opacity="${o.so||.96}"/>`}
  if(o.orn){const C=['#ff5d73','#ffd24a','#6fb4ff','#ff9ad0','#a7e88a'];[[-.2,-.13],[.12,-.16],[.21,-.1],[-.06,-.3],[.14,-.35],[-.15,-.36],[.03,-.51],[-.07,-.56],[.08,-.66]].forEach(([a,c],i)=>{b+=`<circle cx="${N1(a*h)}" cy="${N1(c*h)}" r="${N1(h*.028)}" fill="${C[i%5]}"/><circle cx="${N1(a*h-h*.009)}" cy="${N1(c*h-h*.01)}" r="${N1(h*.009)}" fill="#fff" opacity=".85"/>`});
    b+=`<path d="M0 ${N1(-h*1.075)}l${N1(h*.022)} ${N1(h*.047)} ${N1(h*.052)} ${N1(h*.006)} ${N1(-h*.038)} ${N1(h*.036)} ${N1(h*.01)} ${N1(h*.051)} ${N1(-h*.046)} ${N1(-h*.025)} ${N1(-h*.046)} ${N1(h*.025)} ${N1(h*.01)} ${N1(-h*.051)} ${N1(-h*.038)} ${N1(-h*.036)} ${N1(h*.052)} ${N1(-h*.006)}z" fill="#ffd24a" stroke="#f2a93b" stroke-width=".6"/>`}
  return `<defs>${LG(id,[g[0],g[1],g[2]],1)}</defs>`+AT(x,y,1,b)}
/* rừng thông xa: bóng mờ */
const FOREST=(y,c,seed,n=26,h0=16)=>{const r=X5RND(seed);let d='';for(let i=0;i<n;i++){const x=i*(372/n)-6+r()*6,h=h0*(.7+r()*.8),w=h*.42;d+=`M${N1(x-w/2)} ${y}L${N1(x)} ${N1(y-h)}L${N1(x+w/2)} ${y}Z`}return `<path d="${d}" fill="${c}"/>`};
const MOUNT=(P,c,snow)=>`<path d="M-4 160L${P.map(p=>p.join(' ')).join('L')}L364 160Z" fill="${c}"/>`+(snow?P.map((p,i)=>{const a=P[i-1],b=P[i+1];if(!a||!b||p[1]>=a[1]||p[1]>=b[1])return '';const k=.36,L=[p[0]+(a[0]-p[0])*k,p[1]+(a[1]-p[1])*k],R=[p[0]+(b[0]-p[0])*k,p[1]+(b[1]-p[1])*k],m=(R[0]-L[0])/4;return `<path d="M${p.join(' ')}L${N1(L[0])} ${N1(L[1])}l${N1(m)} -4l${N1(m*.8)} 5l${N1(m*.9)} -6L${N1(R[0])} ${N1(R[1])}Z" fill="${snow}"/>`}).join(''):'');
/* nhà gỗ, mái tuyết dày */
const CABIN=(x,y,k,o={})=>AT(x,y,k,`${SHD(44,5)}<rect x="17" y="-72" width="11" height="24" rx="1.5" fill="#a86a58"/><rect x="15.5" y="-74" width="14" height="5" rx="1.5" fill="#8f5546"/>${o.snow!==0?'<path d="M14.5 -73q1-6 8-6t8 6q-3 2.4-8 1.4t-8-1.4z" fill="#fff"/>':''}
  <path d="M-33 0V-36L0 -62L33 -36V0Z" fill="url(#cbw)"/><path d="M-33 -7H33M-33 -14H33M-33 -21H33M-33 -28H33M-32 -35H32M-23 -43H23M-14 -51H14" stroke="#9a6440" stroke-width="1" opacity=".55"/>
  <path d="M-41 -31L0 -67L41 -31L36 -26L0 -57L-36 -26Z" fill="${o.roof||'#8a4f3d'}"/>${o.snow!==0?'<path d="M-44 -29Q-43 -36 -36 -39Q-18 -51 -4 -69Q0 -74 4 -69Q18 -51 36 -39Q43 -36 44 -29Q40 -24 35 -28Q30 -23 25 -30Q19 -27 16 -36Q10 -36 8 -45Q3 -46 0 -53Q-3 -46 -8 -45Q-10 -36 -16 -36Q-19 -27 -25 -30Q-30 -23 -35 -28Q-40 -24 -44 -29Z" fill="url(#cbs)"/>':''}
  <circle cy="-45" r="4.6" fill="#ffe9ad" stroke="#7a4a33" stroke-width="1.6"/><path d="M0 -49.6v9.2M-4.6 -45h9.2" stroke="#7a4a33" stroke-width="1"/>
  ${[-22,12].map(a=>`<rect x="${a-1.5}" y="-27.5" width="15" height="15" rx="1.6" fill="#7a4a33"/><rect x="${a}" y="-26" width="12" height="12" rx="1" fill="url(#cbl)"/><path d="M${a+6} -26v12M${a} -20h12" stroke="#7a4a33" stroke-width="1.3"/><path d="M${a-3} -12h18v2.6h-18z" fill="#7a4a33"/>${o.snow!==0?`<path d="M${a-3} -12.4q1-3 4-2.4t5-.4 5 .6 4 2.2z" fill="#fff"/>`:''}`).join('')}
  <path d="M-6 0V-19a6 6 0 0 1 12 0V0Z" fill="#6b3d2b"/><path d="M-4.4 0V-18.6a4.4 4.4 0 0 1 8.8 0V0Z" fill="#8c5238"/><circle cx="2.6" cy="-9" r=".9" fill="#ffd24a"/>${o.wreath?'<circle cy="-15" r="3.4" fill="none" stroke="#3a8f66" stroke-width="2"/><circle cy="-11.6" r="1.1" fill="#ff5d73"/>':''}`);
const CABDEF=LG('cbw',['#d69a68','#b87848'])+LG('cbs',['#ffffff','#ffffff','#d5e4f8'])+LG('cbl',['#fff3c4','#ffcf6b']);
/* cây tán tròn nở hoa / lá: cụm tròn có sáng tối + hoa lấm tấm */
function BLOOM(x,y,k,o){const r=X5RND(o.s||5),id='bl'+Math.round(x*3+y),T=o.t||'#7a5262';const C=[[-19,-46,15],[-3,-58,18],[17,-50,16],[-30,-34,11],[30,-36,12],[4,-40,17],[-12,-34,13],[18,-32,13]];
  let b=SHD(20)+`<path d="M-4.5 0Q-2 -14 -3 -24Q-12 -30 -22 -40M0 -20Q2 -34 -2 -48M-1 -18Q10 -28 20 -42" stroke="${T}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M-6 0Q-2.4 -12 -3 -22L2 -21Q1.6 -10 6 0Z" fill="${T}"/>`;
  b+=C.map(([a,c,q])=>`<circle cx="${a}" cy="${c}" r="${q}" fill="${o.d}"/>`).join('')+C.map(([a,c,q])=>`<circle cx="${a-q*.12}" cy="${c-q*.16}" r="${N1(q*.86)}" fill="url(#${id})"/>`).join('');
  for(let i=0;i<(o.n||20);i++){const[a,c,q]=C[Math.floor(r()*C.length)],t=r()*6.28,m=q*Math.sqrt(r())*.92,X=a+Math.cos(t)*m,Y=c+Math.sin(t)*m;b+=o.leaf?`<path d="M0 -2.7Q2.9 0 0 2.7Q-2.9 0 0 -2.7Z" transform="translate(${N1(X)} ${N1(Y)}) rotate(${N1(r()*180)})" fill="${o.f[Math.floor(r()*o.f.length)]}"/>`:FLW(X,Y,N1(.26+r()*.2),o.f[Math.floor(r()*o.f.length)],o.m||'#ff7aa2',r()*70)}
  return `<defs>${RG(id,[[0,o.l],[.7,o.c],[1,o.c]],.36,.3)}</defs>`+AT(x,y,k,b)}
const PALM=(x,y,k,f=1)=>AT(x,y,k,`${SHD(16,3)}<path d="M-3.5 0Q-6 -30 6 -60L11 -58Q2 -30 4.5 0Z" fill="url(#plt)"/><path d="M-4 -10l8 -1M-4.4 -20l8 -1M-3.6 -30l7.6 0M-1.6 -40l7 1M2 -50l6.4 2" stroke="#8a5a33" stroke-width="1.3" opacity=".6"/><g transform="translate(8 -59)">${[[-168,1],[-136,.94],[-108,.8],[-66,.84],[-34,.96],[2,1],[30,.84]].map(([a,s],i)=>`<g transform="rotate(${a}) scale(${s})"><path d="M0 0Q15 -12 33 -1Q35 4 32 6Q15 -1 0 0Z" fill="${i%2?'#2f9a6a':'#45b983'}"/><path d="M1 -.6Q15 -6 31 2" stroke="#1f7a52" stroke-width=".9" fill="none"/></g>`).join('')}<circle cx="-3" cy="4" r="3.6" fill="#8a5a33"/><circle cx="3.4" cy="4.6" r="3.6" fill="#7a4d2b"/><circle cx="0" cy="7" r="3.4" fill="#96663c"/></g>`.replace('<g transform="translate(8 -59)">',`<g transform="translate(8 -59) scale(${f} 1)">`));
/* Bông trong cảnh: đúng phụ kiện mùa và tâm trạng ví tiền. Đánh dấu hai đầu để ban đêm vẫn tô Bông sáng hơn cảnh. */
const BONG=(x,y,k,ss,md)=>'<!--b-->'+AT(x-60*k,y-113*k,k,bunnySVG(md,ss).replace(/^<svg[^>]*>|<\/svg>$/g,''))+'<!--b-->';
/* đổi màu cả cảnh theo buổi: tính thẳng ra màu mới, không nhờ tới chế độ hoà màu của trình duyệt nên máy nào cũng ra giống nhau */
const TINT={e:[[255,143,92,.16],[138,90,200,.13]],n:[[51,60,134,.57]]};
function tint(svg,t,k=1){const T=TINT[t];if(!T||!svg)return svg||'';const M=new Map();return svg.replace(/url\([^)]*\)|#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z_])/gi,(m,h)=>{if(!h)return m;let o=M.get(h);if(!o){let c=h.length===3?[...h].map(x=>parseInt(x+x,16)):[0,2,4].map(i=>parseInt(h.substr(i,2),16));
  for(const[r,g,b,a]of T)c=c.map((v,i)=>v*(1-a*k*(1-[r,g,b][i]/255)));o='#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');M.set(h,o)}return o})}
const STARS=(n,seed,y1=80,c='#fff')=>{const r=X5RND(seed);let h='';for(let i=0;i<n;i++){const x=r()*360,y=r()*y1,s=r();h+=s>.86?SPK4(x,y,2.6+r()*1.6,c,.95):`<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(.5+s*.7)}" fill="${c}" opacity="${N1(.45+s*.5)}"/>`}return h};

/* ===== 32b-canh-mua.js ===== */
/* ===== v6.1: 11 khung cảnh, mỗi mùa một cảnh (thêm một cảnh cho giao diện mặc định) =====
   back: phía xa · front: phía gần, có Bông · glow: chỗ phát sáng khi trời tối · orb: mặt trăng riêng · night: thêm vào trời đêm */
const SUN=(x,y,r,c='#fff3b8',g='#ffd66b')=>`<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="${g}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r*1.7}" fill="${g}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const MOON=(x,y,r,c='#fff6d2')=>`<circle cx="${x}" cy="${y}" r="${N1(r*2.2)}" fill="${c}" opacity=".10"/><circle cx="${x}" cy="${y}" r="${N1(r*1.45)}" fill="${c}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><g fill="#e8d59a" opacity=".55"><circle cx="${N1(x-r*.32)}" cy="${N1(y-r*.22)}" r="${N1(r*.2)}"/><circle cx="${N1(x+r*.3)}" cy="${N1(y+r*.1)}" r="${N1(r*.14)}"/><circle cx="${N1(x-r*.05)}" cy="${N1(y+r*.46)}" r="${N1(r*.17)}"/><circle cx="${N1(x+r*.22)}" cy="${N1(y-r*.5)}" r="${N1(r*.09)}"/></g>`;
const HEARTD='M0 7C-9 1 -8 -7 -2.6 -7C-1 -7 0 -6 0 -4.5C0 -6 1 -7 2.6 -7C8 -7 9 1 0 7Z';
const HRT=(x,y,k,c,r=0)=>AT(x,y,k,`<path d="${HEARTD}" fill="${c}"/><ellipse cx="-3.4" cy="-3.6" rx="1.7" ry="1" fill="#fff" opacity=".6"/>`,r);
/* dây đèn / dây lồng đèn giữa hai điểm */
const STRING=(x0,y0,x1,y1,sag,n,c,L)=>{let b=`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+sag*2} ${x1} ${y1}" stroke="${c}" stroke-width="1" fill="none"/>`,g='';for(let i=1;i<n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*(x0+x1)/2+t*t*x1,y=u*u*y0+2*u*t*((y0+y1)/2+sag*2)+t*t*y1,o=L(x,y,i);b+=o[0];g+=o[1]||''}return[b,g]};
const BULB=C=>(x,y,i)=>[`<ellipse cx="${N1(x)}" cy="${N1(y+3)}" rx="1.9" ry="2.6" fill="${C[i%C.length]}"/>`,GLOW(x,y+3,8,C[i%C.length],.75)];
const LANT=(x,y,k,c='#e8394d')=>AT(x,y,k,`<path d="M0 -4V2" stroke="#c99a2e" stroke-width="1.2"/><rect x="-4.6" y="1" width="9.2" height="3" rx="1" fill="#f6c453"/><ellipse cy="11.5" rx="10" ry="8.6" fill="${c}"/><path d="M0 3.2v16.6M-5 4.4q-4 7 0 14.4M5 4.4q4 7 0 14.4" stroke="#ffb0a0" stroke-width="1" fill="none" opacity=".75"/><rect x="-4.6" y="19" width="9.2" height="3" rx="1" fill="#f6c453"/><path d="M-2 22v6M0 22v8M2 22v6" stroke="#f6c453" stroke-width="1"/>`);
/* nhà ngói cong ngày Tết */
const DINH=(x,y,k)=>AT(x,y,k,`${SHD(56,5)}<rect x="-46" y="-5" width="92" height="5" rx="1" fill="#c9b49a"/><rect x="-42" y="-34" width="84" height="29" fill="#ffe3a8"/><rect x="-42" y="-34" width="84" height="29" fill="#e8a45a" opacity=".18"/>
  ${[-40,-20,14,34].map(a=>`<rect x="${a}" y="-35" width="6" height="30" rx="1" fill="#c8323f"/>`).join('')}<path d="M-11 -5V-22a11 9 0 0 1 22 0V-5Z" fill="#7a3a2b"/><path d="M-9 -5V-21.4a9 7.4 0 0 1 18 0V-5Z" fill="#a8523a"/><path d="M0 -29V-5" stroke="#7a3a2b" stroke-width="1"/><circle cx="-2" cy="-13" r=".9" fill="#f6c453"/><circle cx="2" cy="-13" r=".9" fill="#f6c453"/>
  <path d="M-60 -31Q-52 -34 -44 -42Q-36 -52 -32 -58H32Q36 -52 44 -42Q52 -34 60 -31Q56 -27 48 -29H-48Q-56 -27 -60 -31Z" fill="url(#dnr)"/><path d="M-60 -31Q-52 -34 -44 -42M60 -31Q52 -34 44 -42" stroke="#7e2a22" stroke-width="1.6" fill="none"/>${Array.from({length:13},(_,i)=>`<path d="M${-42+i*7} -30Q${N1(-37+i*6.2)} -44 ${N1(-30+i*5)} -57" stroke="#9c3526" stroke-width="1" fill="none" opacity=".6"/>`).join('')}
  <path d="M-36 -57Q-34 -64 -40 -66Q-30 -66 -27 -60H27Q30 -66 40 -66Q34 -64 36 -57Z" fill="#8f2f26"/><circle cy="-64" r="4" fill="#f6c453"/><path d="M-4 -60q4 3 8 0" stroke="#f6c453" stroke-width="1.6" fill="none"/>
  <rect x="-15" y="-36" width="30" height="7.6" rx="1.4" fill="#c8323f" stroke="#f6c453" stroke-width=".8"/><text y="-30.3" text-anchor="middle" font-size="5.4" font-weight="800" font-family="Nunito,sans-serif" fill="#ffe08a">Tân Xuân</text>${[-31,25].map(a=>`<rect x="${a}" y="-28" width="6" height="20" fill="#d42a3a"/><path d="M${a+3} -26v16" stroke="#ffd24a" stroke-width="1.6" stroke-dasharray="2 1.6"/>`).join('')}`);
const PENG=(x,y,k,f=1)=>AT(x,y,k,`<g transform="scale(${f} 1)">${SHD(8,1.8)}<ellipse cy="-11" rx="8" ry="11" fill="#3a466b"/><ellipse cy="-9" rx="5.6" ry="8.4" fill="#fff"/><circle cy="-21" r="6" fill="#3a466b"/><ellipse cx="0" cy="-20" rx="4.2" ry="3.8" fill="#fff"/><circle cx="-1.8" cy="-21" r=".9" fill="#2b2f57"/><circle cx="1.8" cy="-21" r=".9" fill="#2b2f57"/><path d="M-1.6 -19.4L0 -17.6L1.6 -19.4Z" fill="#ff9a3d"/><path d="M-8 -14Q-13 -8 -10 -4M8 -14Q13 -8 10 -4" stroke="#3a466b" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M-4 0h3M1 0h3" stroke="#ff9a3d" stroke-width="2" stroke-linecap="round"/><path d="M-6 -16.4q6 3 12 0" stroke="#ff6b8a" stroke-width="2.4" fill="none"/></g>`);
const LAMPP=(x,y,k,snow)=>AT(x,y,k,`${SHD(7,1.6)}<rect x="-1.6" y="-52" width="3.2" height="52" fill="#4a5478"/><path d="M-4 0h8l-1.6 -5h-4.8z" fill="#3a4468"/><path d="M-6 -52h12l-2 -12h-8z" fill="#ffe6a0" stroke="#4a5478" stroke-width="1.4"/><path d="M-6.5 -64h13L0 -70z" fill="#4a5478"/>${snow?'<path d="M-7.4 -63.6Q-4 -71 0 -72Q4 -71 7.4 -63.6Q3 -65.6 0 -65Q-3 -65.6 -7.4 -63.6Z" fill="#fff"/>':''}`);
const HAB=(x,y,k,c1,c2)=>AT(x,y,k,`<path d="M0 0C-26 -16 -26 -40 -9 -42C-3 -42.6 0 -39 0 -35C0 -39 3 -42.6 9 -42C26 -40 26 -16 0 0Z" fill="${c1}"/><path d="M0 0C-12 -14 -12 -34 -4 -41C-1 -40 0 -37.6 0 -35C0 -37.6 1 -40 4 -41C12 -34 12 -14 0 0Z" fill="${c2}"/><ellipse cx="-13" cy="-31" rx="4.6" ry="3" fill="#fff" opacity=".45" transform="rotate(-30 -13 -31)"/><path d="M-4 -2L-3.4 7M4 -2L3.4 7" stroke="#a8765a" stroke-width=".8"/><rect x="-5" y="7" width="10" height="7" rx="1.6" fill="#c98b5e"/><path d="M-5 9.6h10" stroke="#a8704a" stroke-width="1"/>`);
const TOMB=(x,y,k,t)=>AT(x,y,k,`${SHD(9,1.8)}<path d="M-8 0V-13a8 8 0 0 1 16 0V0Z" fill="#8d86ad"/><path d="M-8 0V-13a8 8 0 0 1 8 -8V0Z" fill="#a39cc2" opacity=".6"/><text y="-8" text-anchor="middle" font-size="5" font-weight="900" font-family="Nunito,sans-serif" fill="#5b5480">${t||'RIP'}</text>`);
const BAT=(x,y,k)=>AT(x,y,k,'<path d="M0 2C-3 -2 -7 -3 -12 -1C-9 0 -8 2 -8 4C-6 2 -4 3 -3 5C-2 3 -1 3 0 4C1 3 2 3 3 5C4 3 6 2 8 4C8 2 9 0 12 -1C7 -3 3 -2 0 2Z" fill="#3b2d5e"/>');
const PUMP=(x,y,k)=>AT(x,y,k,`${SHD(15,3)}<ellipse cx="-8" cy="-10" rx="8" ry="10" fill="#e8702a"/><ellipse cx="8" cy="-10" rx="8" ry="10" fill="#e8702a"/><ellipse cx="-4" cy="-10.5" rx="7" ry="11" fill="#ff8f3d"/><ellipse cx="4" cy="-10.5" rx="7" ry="11" fill="#ff8f3d"/><ellipse cy="-10.6" rx="4.6" ry="11" fill="#ffa552"/><path d="M0 -21q.6-5 5-6" stroke="#5a7a3a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-9 -12l3.6-4 2.2 4zM9 -12l-3.6-4-2.2 4zM-8.6 -6.6q8.6 3 17.2 0q-2.4 5-4.6 4.4l-1.6-1.8-2.4 2-2.4-2-1.6 1.8q-2.4.6-4.6-4.4z" fill="#ffe28a"/>`);
const FENCE=(x,y,n,k=1,c='#fff')=>AT(x,y,k,`<path d="M0 -8H${n*9}M0 -3.6H${n*9}" stroke="${c}" stroke-width="2"/>${Array.from({length:n+1},(_,i)=>`<path d="M${i*9-2.2} 0V-11L${i*9} -14L${i*9+2.2} -11V0Z" fill="${c}"/>`).join('')}`);
/* nền trời: [ngày, chiều, tối] */
const SKYS={noel:[['#cfe4fb','#eaf4ff','#fff'],['#9d9de2','#ebaec4','#ffd9b8'],['#141b4a','#2b3777','#5561a5']],dong:[['#bfe0f8','#e2f3ff','#fff'],['#93a4e6','#dcb0d4','#ffd6c4'],['#0f1f4a','#1f4478','#3d78a8']],
 tet:[['#ffe2bd','#fff0d8','#fff8ea'],['#f59a78','#ffb780','#ffe0a0'],['#2a1238','#5e1f49','#a03a55']],valentine:[['#ffd3e2','#ffe7ee','#fff6f8'],['#d29ae8','#ffa6c1','#ffd2b8'],['#2e1748','#6a2b6b','#b3517f']],
 phunu:[['#ffdfe9','#fff0f2','#fffaf0'],['#daa3e8','#ffb4c2','#ffe0bf'],['#2b1c50','#5d3a7c','#a56a99']],xuan:[['#bfe8ff','#e2f7ff','#fffdf0'],['#a5adf0','#f7b8cb','#ffe3b3'],['#16234f','#2f4a80','#6a7fb8']],
 he:[['#7fd3ff','#c2eeff','#fff6d8'],['#a596ec','#ffa892','#ffd98a'],['#0e2350','#1f5080','#4a93a8']],trungthu:[['#c9c2f5','#ffe0d8','#fff2cf'],['#564ca6','#c5749c','#ffc88a'],['#151442','#322f7a','#6a55a0']],
 thu:[['#ffe3b8','#fff0d4','#fff9ea'],['#dc8fa9','#ffa678','#ffd58a'],['#2a1c44','#5e3550','#a8605a']],halloween:[['#dccaf6','#f3dcec','#ffe6c8'],['#54388f','#b85a88','#ffa765'],['#160f33','#3a2468','#74408a']],
 '':[['#cfe0ff','#ffe4ef','#fff6ee'],['#a8a1ee','#f6abc8','#ffd9b0'],['#191d4d','#3b3a7f','#7f6bb0']]};
/* chữ trên nền trời: k = đậm, w = trắng */
const INK=(s,t)=>t==='n'||t==='e'&&(s==='halloween'||s==='trungthu')?'w':'k';
const SCN={
 noel(ss,md){const[sb,sg]=STRING(46,60,234,72,7,14,'#3b5a4a',BULB(['#ff5d73','#ffd24a','#6fb4ff','#a7e88a','#ff9ad0']));return{
  back:MOUNT([[-4,112],[34,78],[70,104],[112,66],[158,106],[206,74],[250,104],[300,68],[364,110]],'#b4c8ea','#f7fbff')+FOREST(114,'#9dbccb',3,30,18)+HILL([[-4,112],[70,102],[160,113],[260,100],[364,110]],'url(#sn1)','#fff'),
  front:FIR(206,121,46)+FIR(328,122,64)+CABIN(272,125,.86,{wreath:1})+FIR(350,132,46)+HILL([[-4,130],[60,122],[150,132],[250,126],[364,134]],'url(#sn2)','#fff')+FIR(36,143,82,{orn:1})+SA.gift(60,146,17,14,'#e8394d','#ffd24a')+SA.gift(76,148,13,11,'#5a9cf0','#fff')+SA.gift(20,148,14,12,'#3fae7a','#ff8fb0')+SA.snowman(196,150,.6)+sb+AT(150,150,.62,`${SHD(26,3.4)}<path d="M-26 -2H18Q27 -2 27 -11" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-18 -2v-7M10 -2v-7" stroke="#8a5a3c" stroke-width="2.6"/><rect x="-24" y="-15" width="40" height="7" rx="2.4" fill="#e8394d"/>`)+SA.gift(146,141,12,10,'#ffd24a','#e8394d')+SA.gift(156,141,9,8,'#6fb4ff','#fff')+BONG(114,150,.5,ss,md),
  glow:sg+[[253,109],[282,109]].map(([x,y])=>GLOW(x,y,17,'#ffc861',.9)).join('')+GLOW(272,86,10,'#ffd98a',.8)+[[30,118],[44,116],[36,100],[42,130],[28,132],[36,56]].map(([x,y],i)=>GLOW(x,y,9,['#ff6b80','#ffd24a','#7fc0ff','#a7e88a','#ff9ad0','#ffe28a'][i],.75)).join(''),defs:CABDEF+LG('sn1',['#ffffff','#dfeafb'])+LG('sn2',['#ffffff','#e6effc','#cfdef5'])}},
 dong(ss,md){return{
  back:MOUNT([[-4,108],[40,66],[86,100],[140,58],[190,98],[238,70],[280,100],[326,64],[364,104]],'#a9c6ea','#f7fbff')+FOREST(110,'#8fb4cf',9,28,22)+HILL([[-4,110],[90,103],[200,111],[300,102],[364,108]],'url(#dg1)','#fff')+'<path d="M58 122Q120 108 220 112Q318 116 330 128Q318 146 200 148Q70 148 52 134Q48 127 58 122Z" fill="url(#dgi)"/><path d="M58 122Q120 108 220 112Q318 116 330 128" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M96 130q30 -5 60 -3M176 138q40 1 70 -4M236 122q24 1 40 4M120 141q14 1 26 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"/>',
  front:FIR(26,128,74,{g:['#7fc6c0','#3f8f92','#2a6872']})+FIR(56,122,48,{g:['#8fd0cc','#4a9a9e','#33737e']})+FIR(332,126,78,{g:['#7fc6c0','#3f8f92','#2a6872']})+FIR(304,119,50,{g:['#8fd0cc','#4a9a9e','#33737e']})+LAMPP(262,120,.86,1)+BONG(176,142,.54,ss,md)+PENG(122,134,.78)+PENG(222,137,.7,-1)+PENG(236,134,.56,-1)+HILL([[-4,148],[60,143],[140,152],[240,150],[310,144],[364,148]],'url(#dg2)','#fff')+SA.snowman(66,152,.58),
  glow:GLOW(262,70,24,'#ffd98a',.95)+GLOW(262,122,26,'#ffd98a',.3),night:'<path d="M-10 44Q60 8 130 34T270 22T370 40V70Q280 52 200 62T60 60T-10 78Z" fill="url(#aur)" opacity=".75"/><path d="M40 60Q120 26 210 48T370 30V50Q290 40 220 64T40 78Z" fill="url(#aur2)" opacity=".6"/>',defs:LG('dg1',['#fff','#d8e8fb'])+LG('dg2',['#fff','#dbe8fa'])+LG('dgi',['#e9f6ff','#b4dbf7','#8fc4ee'])+LG('aur',[[0,'#7dffd0',0],[.5,'#6fe8d0',.8],[1,'#7aa8ff',0]])+LG('aur2',[[0,'#c29bff',0],[.5,'#a08bff',.7],[1,'#6fd0ff',0]])}},
 tet(ss,md){const LT=[[223,103,.58],[321,103,.58],[25,90,.5],[53,92,.5]],sb=LT.map(([x,y,k],i)=>LANT(x,y,k,i%2?'#ff7a3d':'#e8394d')).join(''),sg=LT.map(([x,y,k])=>GLOW(x,y+12*k,15,'#ffb35c',.8)).join('');return{
  back:HILL([[-4,108],[60,84],[130,104],[200,82],[280,104],[364,88]],'#f7c7a0')+HILL([[-4,118],[90,102],[190,116],[290,100],[364,112]],'#f2b48c')+HILL([[-4,126],[90,118],[190,127],[300,118],[364,124]],'url(#tg1)','#fff3d0'),
  front:DINH(272,130,.84)+BLOOM(340,134,.86,{l:'#fff0a0',c:'#ffd24a',d:'#f2b632',f:['#ffe27a','#fff0b0','#ffc93a'],m:'#ff8a3d',t:'#7a5236',s:3})+BLOOM(38,140,1.1,{l:'#ffe1ec',c:'#ffb0cb',d:'#f58fb4',f:['#ffd6e4','#fff','#ff9cc0'],s:8,n:26})+sb+HILL([[-4,146],[90,141],[200,148],[364,143]],'url(#tg2)','#ffe9b8')+BONG(150,150,.56,ss,md)+SA.banhchung(192,151,.62)+SA.banhchung(206,152,.56)+SA.lixi(116,151,.7,-16)+SA.lixi(108,152,.66,14)+AT(88,152,.62,`${SHD(17,3)}<ellipse cy="-13" rx="17" ry="13" fill="#4fae5c"/><path d="M-9 -23q-5 10 0 20M0 -26v26M9 -23q5 10 0 20" stroke="#2f8a44" stroke-width="2.4" fill="none"/><path d="M-8 -20h16l-8 14z" fill="#e8394d"/>`)+[[20,150],[56,153],[70,148],[228,152],[318,150],[246,150]].map(([x,y],i)=>FLW(x,y,.36,i%2?'#ffd24a':'#ffb3c7',i%2?'#ff8a3d':'#ff7aa2',i*30)).join(''),
  glow:sg+GLOW(272,122,26,'#ffc861',.55),night:FIREW(262,40,25,['#ffd24a','#ff7a6b'])+FIREW(326,30,18,['#ff9ad0','#fff'])+FIREW(214,18,12,['#7fd1ff','#fff2a8'])+FIREW(322,78,13,['#a7e88a','#ffd24a']),defs:LG('dnr',['#d8573f','#a83a2c'])+LG('tg1',['#ffdf9e','#f4b871'])+LG('tg2',['#ffd98f','#eba85e'])}},
 valentine(ss,md){return{
  back:HILL([[-4,106],[70,88],[150,106],[230,86],[364,102]],'#ffc3d6')+HILL([[-4,118],[90,102],[200,118],[300,104],[364,114]],'#ffaac6')+HAB(56,103,.6,'#ff7ea8','#ffb0c8')+HAB(214,99,.42,'#c58cf0','#e0bdf8')+HILL([[-4,130],[90,120],[200,131],[364,122]],'url(#vg1)','#ffe3ec'),
  front:AT(276,136,1,`${SHD(30,4)}<path d="M-5 0Q-2 -20 -4 -38L4 -38Q3 -18 7 0Z" fill="#8a5a5e"/><path d="M0 -26Q-12 -34 -22 -44M2 -28Q12 -38 22 -46" stroke="#8a5a5e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M0 -20C-52 -44 -48 -92 -18 -92C-7 -92 0 -85 0 -75C0 -85 7 -92 18 -92C48 -92 52 -44 0 -20Z" fill="url(#vgh)"/>${[[-31,-74],[-17,-83],[-8,-66],[9,-79],[27,-77],[18,-62],[33,-60],[-24,-57],[2,-50],[-10,-44],[14,-42]].map(([a,b],i)=>HRT(a,b,[.42,.6,.36,.5,.38][i%5],['#ffd3e0','#fff0f5','#ffc0d4'][i%3],(i*37)%50-25)).join('')}<path d="M-22 -40V-14M-8 -34V-14M-24 -14H-6" stroke="#b98c8f" stroke-width="1.4"/><rect x="-25" y="-15" width="20" height="3.4" rx="1.4" fill="#c98b5e"/>`)+FENCE(-2,133,11,.92,'#fff6f9')+FENCE(318,134,6,.92,'#fff6f9')+HILL([[-4,144],[110,139],[230,147],[364,141]],'url(#vg2)','#ffeaf1')+BONG(150,150,.56,ss,md)+[[22,150,'#ff5d8f'],[36,152,'#ff8fb6'],[50,150,'#ff5d8f'],[200,152,'#ff6f91'],[214,151,'#ffb3c7'],[326,150,'#ff5d8f'],[340,152,'#ff8fb6']].map(([x,y,c])=>SA.rose(x,y,.72,c)).join('')+SA.gift(108,150,17,14,'#ff6f9a','#fff')+SA.bouquet(188,151,.62)+HRT(238,150,.8,'#ff5d8f',-14),
  glow:GLOW(276,76,46,'#ff9fc4',.45)+GLOW(56,103,15,'#ffc27a',.7)+GLOW(214,99,11,'#ffc27a',.7),defs:LG('vg1',['#ffc6d8','#ff9dbd'])+LG('vg2',['#ffb6cd','#ff8db2'])+RG('vgh',[[0,'#ff9fc0'],[.7,'#ff6f9f'],[1,'#ee4f86']],.38,.3)}},
 phunu(ss,md){const T=['#ff6f91','#ffb3c7','#ffd24a','#c9a5ff','#ff8f6b'];return{
  back:HILL([[-4,104],[80,86],[170,104],[260,84],[364,100]],'#f3c9e0')+HILL([[-4,116],[90,104],[200,117],[364,104]],'#d9d8f0')+HILL([[-4,126],[100,118],[220,128],[364,118]],'url(#pg1)','#eaf7d8')+Array.from({length:30},(_,i)=>`<circle cx="${i*12.4}" cy="${122+Math.sin(i*1.7)*3}" r="${2+(i%3)*.5}" fill="${T[i%5]}" opacity=".85"/>`).join(''),
  front:AT(272,138,1,`<path d="M-26 0V-46Q-26 -76 0 -76T26 -46V0" stroke="#5d9c5a" stroke-width="6" fill="none"/><path d="M-26 0V-46Q-26 -76 0 -76T26 -46V0" stroke="#8fcb82" stroke-width="2" fill="none"/>${Array.from({length:30},(_,i)=>{const t=i/29,a=Math.PI*(1-t),x=t<.22?-26:t>.78?26:Math.cos(Math.PI*(1-(t-.22)/.56))*26,y=t<.22?-46*t/.22:t>.78?-46*(1-t)/.22:-46-Math.sin(Math.PI*(t-.22)/.56)*30;return `<ellipse cx="${N1(x+(i%2?3:-3))}" cy="${N1(y)}" rx="4.4" ry="2.2" transform="rotate(${i*47} ${N1(x)} ${N1(y)})" fill="${i%2?'#6fb565':'#4f9550'}"/>`+(i%2?x5Rose(x,y,.62,['#ff6f91','#ffb3c7','#e94b6a','#ffd6e0'][i%4]):'')}).join('')}`)+HILL([[-4,146],[110,140],[230,148],[364,142]],'url(#pg2)','#d9f2c4')+'<path d="M262 137Q258 146 238 160H304Q284 146 282 137Z" fill="#fff0d6"/><path d="M262 137Q258 146 238 160M282 137Q284 146 304 160" stroke="#e6cfa6" stroke-width="1.4" fill="none"/>'+T.map((c,i)=>SA.tulip(16+i*13,151-(i%2)*3,.82,c)).join('')+T.map((c,i)=>SA.tulip(300+i*13,152-(i%2)*3,.8,T[(i+2)%5])).join('')+BONG(142,151,.56,ss,md)+SA.bouquet(184,152,.72)+[[92,152],[104,153],[204,153],[222,151],[240,153]].map(([x,y],i)=>FLW(x,y,.55,['#fff','#ffc6d9','#fff','#d9c6ff','#fff'][i],'#ffc94a',i*20)).join('')+SA.butterfly(58,104,.8,'#ffb3c7')+SA.butterfly(220,88,.7,'#c9b5ff'),
  glow:GLOW(272,100,34,'#ffe0a8',.4),defs:LG('pg1',['#cfeab8','#a5d48f'])+LG('pg2',['#b5e09c','#83c274'])}},
 xuan(ss,md){return{
  back:MOUNT([[-4,104],[50,72],[104,98],[168,64],[230,98],[290,74],[364,102]],'#bcd9ea','#fff')+HILL([[-4,112],[80,98],[180,112],[280,96],[364,108]],'#b9e0a8')+HILL([[-4,124],[90,112],[200,125],[364,110]],'url(#xg1)','#eafbdc')+'<path d="M196 112Q176 122 206 130T186 160H262Q230 142 246 132T214 112Z" fill="url(#xgw)"/><path d="M204 120q6 1 10 -1M212 134q10 2 18 -1M206 146q12 2 26 -1" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"/>',
  front:BLOOM(300,130,1.02,{l:'#fff0f6',c:'#ffc6dc',d:'#f7a3c4',f:['#fff','#ffd6e6','#ffa8c8'],s:4,n:26})+BLOOM(344,138,.8,{l:'#fff0f6',c:'#ffbcd6',d:'#f29abf',f:['#fff','#ffd6e6'],s:12})+BLOOM(26,132,.92,{l:'#fff0f6',c:'#ffc6dc',d:'#f7a3c4',f:['#fff','#ffd6e6','#ffa8c8'],s:6,n:24})+AT(222,137,.86,'<path d="M-32 0Q0 -22 32 0" stroke="#b5603f" stroke-width="5" fill="none"/><path d="M-30 -8Q0 -30 30 -8" stroke="#c9734f" stroke-width="2.4" fill="none"/><path d="M-26 -3V-11M-13 -9.4V-17.4M0 -11.6V-19.6M13 -9.4V-17.4M26 -3V-11" stroke="#c9734f" stroke-width="2.4"/>')+HILL([[-4,148],[70,141],[160,149],[186,152]],'url(#xg2)','#dff7cd')+HILL([[250,154],[290,146],[364,142]],'url(#xg2)','#dff7cd')+BONG(130,150,.56,ss,md)+[['#ff8fb6',64],['#ffd24a',76],['#c9b5ff',88],['#ff6f91',100]].map(([c,x],i)=>SA.tulip(x,152-(i%2)*2,.78,c)).join('')+[['#ffd24a',290],['#ff8fb6',302],['#fff',314]].map(([c,x],i)=>SA.tulip(x,152-(i%2)*2,.74,c)).join('')+SA.butterfly(166,104,.8,'#9fd3ff')+SA.butterfly(66,112,.62,'#ffd24a')+AT(212,86,.62,'<path d="M0 -14L10 0L0 18L-10 0Z" fill="#ff8a6b"/><path d="M0 -14L10 0H-10Z" fill="#ffd24a"/><path d="M0 -14V18M-10 0H10" stroke="#fff" stroke-width="1"/><path d="M0 18q-9 11 2 21t-5 20" stroke="#8a7a9a" stroke-width=".8" fill="none"/><path d="M-4 27l6 3-6 3zM4 38l-6 3 6 3z" fill="#7fb0ff"/>'),
  glow:'',defs:LG('xg1',['#c9efb0','#94d27f'])+LG('xg2',['#a8e08f','#6fbf66'])+LG('xgw',['#c4ecff','#7fcdf2'])}},
 he(ss,md){return{
  back:'<path d="M-4 96H364V160H-4Z" fill="url(#hgs)"/><path d="M-4 96H364" stroke="#fff" stroke-width="1" opacity=".7"/>'+'<path d="M-4 98V89Q14 84 26 88Q40 79 56 87Q74 88 92 98Z" fill="#7fc7b0"/><path d="M-4 98V93Q30 88 92 98Z" fill="#5fae98" opacity=".6"/>'+AT(214,97,.8,'<path d="M-15 0H17L12 7H-10Z" fill="#fff"/><path d="M-15 0H17L15.6 2.4H-13.6Z" fill="#ff6b6b"/><path d="M0 -2V-30L16 -4Z" fill="#fff"/><path d="M-2 -2V-24L-13 -4Z" fill="#ffd98a"/><path d="M-1 0V-32" stroke="#a8704a" stroke-width="1.6"/>')+[[20,106],[96,104],[150,110],[250,106],[320,112],[60,114],[196,116]].map(([x,y],i)=>`<path d="M${x} ${y}q8 -3 16 0t16 0" stroke="#fff" stroke-width="1.5" fill="none" opacity="${.5+(i%3)*.15}" stroke-linecap="round"/>`).join('')+'<path d="M-4 126Q60 114 130 124T260 120T364 126V160H-4Z" fill="#fff" opacity=".8"/>',
  front:'<path d="M-4 130Q60 119 130 128T260 124T364 130V160H-4Z" fill="url(#hgd)"/>'+PALM(330,146,1.12,-1)+PALM(352,150,.9)+AT(256,148,.94,`${SHD(26,4)}<path d="M0 0V-50" stroke="#fff" stroke-width="2.6"/><path d="M-32 -42a32 24 0 0 1 64 0q-5.4-5-10.6 0q-5.4-5-10.8 0q-5.4-5-10.6 0q-5.4-5-10.8 0q-5.4-5-10.6 0q-5.4-5-10.6 0z" fill="#ff6b6b"/><path d="M-21.4 -42q2-16 13-23.4Q-10.6 -54 -10.6 -42q-5.4-5-10.8 0zM0 -42V-66q9 8 10.8 24q-5.4-5-10.8 0zM21.4 -42Q19 -58 8 -65q13 3 20 14q4 5 4 9q-5.4-5-10.6 0z" fill="#fff" opacity=".9"/>`)+'<path d="M226 150h46l7 6h-58z" fill="#5ac8f0"/><path d="M233 150l-5 6M245 150l-3 6M257 150v6M268 150l5 6" stroke="#fff" stroke-width="2"/>'+BONG(168,152,.56,ss,md)+SA.castle(66,152,.86)+SA.ball(108,152,.84)+SA.icecream(206,153,.6)+AT(30,152,.8,'<path d="M0 -9L2.6 -3L9 -3L4 1L6 7.4L0 3.6L-6 7.4L-4 1L-9 -3L-2.6 -3Z" fill="#ff9a6b"/><circle r="1" fill="#ffd0b0"/>')+AT(300,154,.7,'<path d="M-8 0a8 8 0 0 1 16 0z" fill="#ffd9e6"/><path d="M0 0V-8M-3 0L-5 -6M3 0L5 -6" stroke="#f29abf" stroke-width="1"/>'),
  glow:'',defs:LG('plt',['#b98352','#8a5a33'])+LG('hgs',['#8fe0f7','#46b8e6','#2f9fd8'])+LG('hgd',['#ffeebf','#f6d48f'])}},
 trungthu(ss,md){const[sb,sg]=STRING(-8,57,196,60,9,6,'#8a6a4a',(x,y,i)=>[LANT(x,y+1,.6,['#ff7a59','#ffb347','#ff5d8f'][i%3]),GLOW(x,y+9,15,'#ffb35c',.85)]);return{
  orb:AT(85,8.6,.79,`<circle cx="284" cy="60" r="70" fill="#fff0b8" opacity=".22"/><circle cx="284" cy="60" r="56" fill="#fff0b8" opacity=".3"/><circle cx="284" cy="60" r="45" fill="url(#mng)"/><g fill="#eccf86" opacity=".6"><circle cx="268" cy="46" r="7"/><circle cx="304" cy="66" r="5"/><circle cx="288" cy="84" r="6"/><circle cx="300" cy="36" r="3.4"/></g>`+AT(284,76,.62,'<g fill="#c99a4a" opacity=".75"><ellipse rx="13" ry="10"/><circle cx="-10" cy="-10" r="7.4"/><ellipse cx="-13" cy="-23" rx="2.6" ry="8" transform="rotate(-10 -13 -23)"/><ellipse cx="-7" cy="-23" rx="2.6" ry="8" transform="rotate(8 -7 -23)"/><circle cx="13" cy="1" r="3.4"/><path d="M-20 10h12l-2 -10h-8z"/><path d="M-16 -2l-3 -14" stroke="#c99a4a" stroke-width="2.4"/></g>'))+CLOUD(280,94,.62,'#fff',.85)+CLOUD(342,97,.56,'#fff',.85),
  back:HILL([[-4,116],[70,104],[160,117],[260,108],[364,116]],'#b7a6e0')+HILL([[-4,128],[90,119],[210,129],[364,121]],'url(#ttg1)','#efe4ff'),
  front:AT(338,138,1,`${SHD(26,4)}<path d="M-9 0Q-5 -20 -8 -40Q-20 -48 -28 -58M-4 -36Q6 -50 4 -66M0 -34Q16 -44 26 -52M-9 0" stroke="#6b4a4e" stroke-width="7" stroke-linecap="round" fill="none"/>${[[-28,-62,15],[-8,-74,18],[14,-68,17],[28,-54,13],[2,-56,16],[-18,-48,11]].map(([a,b,q])=>`<circle cx="${a}" cy="${b}" r="${q}" fill="#4a8a6a"/><circle cx="${a-3}" cy="${b-3}" r="${q*.76}" fill="#66ab86"/>`).join('')}`)+sb+HILL([[-4,146],[100,141],[220,148],[364,142]],'url(#ttg2)','#d9c8ff')+SA.starLantern(30,150,.96,'#ffd24a')+SA.starLantern(66,152,.76,'#ff8fb1')+BONG(138,151,.56,ss,md)+AT(214,152,.86,`${SHD(34,4)}<rect x="-30" y="-14" width="60" height="4.4" rx="2" fill="#a8623f"/><path d="M-24 -10L-27 0M24 -10L27 0" stroke="#8a4a30" stroke-width="3"/><g transform="translate(-14 -14) scale(.62)">${SA.mooncake(0,0,1)}</g><g transform="translate(6 -14) scale(.62)">${SA.mooncake(0,0,1)}</g><path d="M17 -14q-1.6-9 5-9.4t5.6 9.4zM28 -21q4 0 3 4t-4 2M16 -20q-4-1-4-4" fill="#7fb8e0" stroke="#5a94c0" stroke-width="1"/>`),
  glow:sg+GLOW(30,106,28,'#ffd98a',.8)+GLOW(66,117,22,'#ffb0c8',.75),defs:RG('mng',[[0,'#fffdf0'],[.6,'#fff0b8'],[1,'#ffdf8f']],.42,.38)+LG('ttg1',['#c9b8f0','#a08ad6'])+LG('ttg2',['#a893e0','#7f68c0'])}},
 thu(ss,md){const R={l:'#ffc27a',c:'#ff9a4a',d:'#e0702f',f:['#ffc477','#f07f38','#ffb050'],leaf:1,t:'#7a4a33'},Y={...R,l:'#ffe79a',c:'#ffc94a',d:'#eaa432',f:['#ffe38f','#f2ae35','#ffd76a']},O={...R,l:'#ff9f7a',c:'#ea6a45',d:'#c44a30',f:['#f58358','#ff9a63','#d3512f']};return{
  back:MOUNT([[-4,106],[44,72],[96,100],[160,62],[222,100],[284,74],[364,104]],'#e9b7a6','#fff4e8')+Array.from({length:26},(_,i)=>`<circle cx="${i*14.6}" cy="${108+Math.sin(i*2.1)*4}" r="${8+(i%3)*2.4}" fill="${['#ffb05c','#f58a4a','#ffd06b','#e8704a'][i%4]}" opacity=".9"/>`).join('')+HILL([[-4,118],[90,110],[200,120],[364,111]],'url(#tg3)','#ffe9c0')+'<path d="M96 126Q150 118 214 122Q246 125 240 131Q196 138 130 136Q82 133 96 126Z" fill="url(#thw)"/><path d="M124 129q14 -2 26 0M170 128q16 -2 30 1" stroke="#fff" stroke-width="1.3" fill="none" opacity=".75" stroke-linecap="round"/>',
  front:BLOOM(40,136,1.08,{...O,s:5,n:30})+CABIN(282,132,.78,{snow:0,roof:'#a5533a'})+BLOOM(336,138,1.06,{...R,s:9,n:30})+BLOOM(230,126,.6,{...Y,s:2,n:16})+HILL([[-4,146],[100,140],[220,148],[364,142]],'url(#tg4)','#ffdf9e')+SA.leafPile(84,153,.9)+BONG(148,151,.56,ss,md)+SA.pumpkin(196,152,.62,0)+SA.pumpkin(212,153,.44,0)+SA.mushroom(114,153,.62)+SA.mushroom(122,154,.44)+SA.acorn(236,153,1)+SA.acorn(246,154,.8)+[[16,150],[60,154],[176,154],[262,151],[300,154],[322,150],[98,146]].map(([x,y],i)=>AT(x,y,.5,`<path d="M0 -10L2.2 -5.2L6.5 -7.2L5.4 -2.2L9.6 -1.2L5.6 2L6.6 6.2L1.4 4.4L0 9L-1.4 4.4L-6.6 6.2L-5.6 2L-9.6 -1.2L-5.4 -2.2L-6.5 -7.2L-2.2 -5.2Z" fill="${['#e8573a','#ffb347','#d9472b','#ff8a3d'][i%4]}"/>`,i*50)).join(''),
  glow:[[266,117],[292,117]].map(([x,y])=>GLOW(x,y,16,'#ffc861',.9)).join('')+GLOW(282,97,9,'#ffd98a',.7),defs:CABDEF+LG('tg3',['#ffd58f','#f2ad5c'])+LG('tg4',['#f7bd6b','#dd8a42'])+LG('thw',['#cfe8ee','#8fc0d4'])}},
 halloween(ss,md){return{
  orb:AT(87,5,.88,'<circle cx="250" cy="52" r="52" fill="#ffd08a" opacity=".22"/><circle cx="250" cy="52" r="38" fill="url(#hmn)"/><g fill="#e8a45a" opacity=".45"><circle cx="238" cy="42" r="6"/><circle cx="264" cy="60" r="4.6"/><circle cx="250" cy="72" r="5"/></g>')+BAT(262,30,.8)+BAT(334,26,.62)+BAT(272,72,.56)+BAT(330,70,.7),
  back:HILL([[-4,112],[70,96],[150,112],[240,98],[364,108]],'#9a86c9')+HILL([[-4,126],[90,116],[200,127],[300,112],[364,120]],'url(#hg1)','#c9b5f0'),
  front:AT(298,125,.8,`<path d="M-40 0V-34H-34V-52H-38L-28 -70L-18 -52H-22V-40H-12V-60H-16L-3 -84L10 -60H6V-40H16V-50H12L22 -68L32 -50H28V-34H36V0Z" fill="#4b3a78"/><path d="M-3 -84L10 -60H6V-40H16V0H0V-60Z" fill="#3d2e66" opacity=".7"/><path d="M-28 -70L-18 -52H-38ZM-3 -84L10 -60H-16ZM22 -68L32 -50H12Z" fill="#2e2150"/><path d="M-28 -70v-8l7 3-7 3M-3 -84v-9l8 3.4-8 3.4" stroke="#2e2150" stroke-width="1.2" fill="#ff8a3d"/>${[[-31,-46],[-7,-54],[19,-44],[-28,-26],[-2,-34],[18,-26]].map(([a,b])=>`<path d="M${a} ${b+8}v-6a3 3 0 0 1 6 0v6z" fill="#ffd36e"/>`).join('')}<path d="M-9 0V-14a7 7 0 0 1 14 0V0Z" fill="#241a42"/>`)+AT(34,142,1.06,'<path d="M-6 0Q-2 -22 -6 -40Q-14 -50 -26 -54M-5 -34Q2 -52 -2 -70M-4 -28Q12 -36 20 -52M12 -40Q22 -42 28 -40M-2 -56Q6 -62 8 -70M-16 -48Q-20 -58 -18 -64M-6 0Q-10 -6 -16 0M4 0Q6 -8 12 0" stroke="#4a3a5e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-6 0L-3 -26L3 -26L5 0Z" fill="#4a3a5e"/>')+AT(56,96,.7,'<path d="M0 -10V0" stroke="#8a7fb0" stroke-width="1"/><ellipse cy="5" rx="4.4" ry="5" fill="#2e2150"/><circle cy="-1" r="3" fill="#2e2150"/><path d="M-3.6 3l-5 -3M-4 6l-6 1M3.6 3l5 -3M4 6l6 1" stroke="#2e2150" stroke-width="1"/>')+HILL([[-4,146],[100,139],[220,148],[364,141]],'url(#hg2)','#b39ae8')+TOMB(84,148,.96)+TOMB(104,150,.7,'BÙ')+SA.ghost(206,128,.8)+BONG(150,151,.56,ss,md)+PUMP(190,152,.8)+PUMP(212,153,.56)+PUMP(20,152,.86)+PUMP(330,152,.92)+PUMP(306,153,.6)+SA.candy(118,153,.7,'#ff8fb1')+SA.candy(248,152,.72,'#9fe7ff')+SA.candy(262,154,.6,'#ffd24a'),
  glow:[[275,92],[295,85],[316,93],[278,108],[299,102],[315,108]].map(([x,y])=>GLOW(x,y,10,'#ffc861',.85)).join('')+[[190,143,20],[212,147,14],[20,143,22],[330,142,23],[306,147,15]].map(([x,y,r])=>GLOW(x,y,r,'#ffa552',.75)).join(''),defs:RG('hmn',[[0,'#fff3d0'],[.7,'#ffd58f'],[1,'#ffb765']],.4,.36)+LG('hg1',['#b7a2e8','#8468c0'])+LG('hg2',['#8f76cf','#5f4798'])}},
 ''(ss,md,t){return{
  back:HILL([[-4,106],[70,86],[150,104],[240,82],[364,102]],'#d3d0fb')+HILL([[-4,118],[90,102],[200,117],[300,100],[364,112]],'#ffc9dc')+(t!=='d'?'':'<path d="M96 118A66 66 0 0 1 228 118" stroke="#ffb3c7" stroke-width="4" fill="none" opacity=".55"/><path d="M100 118A62 62 0 0 1 224 118" stroke="#ffe3a3" stroke-width="4" fill="none" opacity=".55"/><path d="M104 118A58 58 0 0 1 220 118" stroke="#b5dcff" stroke-width="4" fill="none" opacity=".55"/>')+HILL([[-4,128],[90,118],[200,129],[364,118]],'url(#mg1)','#f3fff0'),
  front:BLOOM(330,134,.98,{l:'#e9fff2',c:'#a5e3c8',d:'#7ccbad',f:['#fff','#ffd6e4'],s:4,t:'#8a6a5a',n:14})+AT(272,135,.86,`${SHD(38,5)}<path d="M-30 0V-32H30V0Z" fill="#fff7fa"/><path d="M-30 0V-32H-4V0Z" fill="#ffeef4"/><path d="M-37 -29L0 -60L37 -29Q33 -25 29 -28L0 -52L-29 -28Q-33 -25 -37 -29Z" fill="#ff8fb6"/><path d="M-29 -28L0 -52L29 -28V-26H-29Z" fill="#ffb3cc"/><rect x="14" y="-58" width="8" height="16" rx="1.4" fill="#ff8fb6"/><path d="M-7 0V-16a7 7 0 0 1 14 0V0Z" fill="#a986e8"/><circle cx="4" cy="-8" r="1" fill="#ffd24a"/><rect x="-24" y="-24" width="12" height="11" rx="2" fill="#bfe0ff" stroke="#fff" stroke-width="2"/><rect x="12" y="-24" width="12" height="11" rx="2" fill="#bfe0ff" stroke="#fff" stroke-width="2"/><path transform="translate(0 -38) scale(.7)" d="${HEARTD}" fill="#fff"/>`)+BLOOM(30,136,.96,{l:'#ffe9f2',c:'#ffbcd3',d:'#f29cbc',f:['#fff','#ffd6e4'],s:7,t:'#8a6a5a',n:16})+HILL([[-4,147],[100,141],[220,149],[364,143]],'url(#mg2)','#e9ffdf')+FENCE(196,147,4,.8)+BONG(146,151,.56,ss,md)+[['#ff8fb6',62],['#ffd24a',74],['#9fb9ff',86]].map(([c,x],i)=>SA.tulip(x,152-(i%2)*2,.76,c)).join('')+AT(108,152,.9,`${SHD(6,1.4)}<rect x="-1.4" y="-16" width="2.8" height="16" fill="#a8765a"/><path d="M-8 -16V-23a5 5 0 0 1 5 -5H8V-16Z" fill="#7fb0ff"/><path d="M-8 -16V-23a5 5 0 0 1 10 0V-16Z" fill="#9fc4ff"/><path d="M8 -26h4v-3h-4z" fill="#ff6b8a"/>`)+[[320,152],[338,153],[216,153]].map(([x,y],i)=>FLW(x,y,.55,['#fff','#ffc6d9','#fff'][i],'#ffc94a',i*20)).join(''),
  glow:[[257,120],[287,120]].map(([x,y])=>GLOW(x,y,14,'#ffd98a',.9)).join(''),defs:LG('mg1',['#dff5d6','#b5e2b5'])+LG('mg2',['#c4ebb8','#8fcf97'])}}};
/* pháo hoa (đêm Tết) */
function FIREW(x,y,r,C){let h='';for(let i=0;i<16;i++){const a=i/16*6.283,k=i%2?1:.72;h+=`<path d="M${N1(x+Math.cos(a)*r*.25)} ${N1(y+Math.sin(a)*r*.25)}L${N1(x+Math.cos(a)*r*k)} ${N1(y+Math.sin(a)*r*k)}" stroke="${C[i%2]}" stroke-width="1.5" stroke-linecap="round" opacity=".9"/><circle cx="${N1(x+Math.cos(a)*r*(k+.14))}" cy="${N1(y+Math.sin(a)*r*(k+.14))}" r="1.1" fill="${C[(i+1)%2]}"/>`}return h+`<circle cx="${x}" cy="${y}" r="${N1(r*1.3)}" fill="${C[0]}" opacity=".12"/>`}
/* ghép cảnh. t: d (ngày) | e (chiều) | n (tối). Trời là màu nền của thẻ; sao, trăng/mặt trời, cảnh, ánh đèn là các ảnh riêng chồng lên nhau. */
const SVW=(b,d='',v='0 0 360 160')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}">${d?`<defs>${d}</defs>`:''}${b}</svg>`;
const sceneTop=(ss,t)=>{const s=SCN[ss](ss,'happy',t),big=s.orb||(t==='n'&&(ss==='dong'||ss==='tet')),b=(t==='n'?STARS(40,ss.length*7+3,120)+(s.night||''):'')+(big?'':CLOUD(250,30,.5,'#fff',t==='n'?.14:.6));return b&&SVW(b,s.defs||'')};
/* mặt trời, mặt trăng: ảnh riêng ở góc phải để thu nhỏ được khi số tiền dài. Đêm mùng một không có trăng. */
const ORBV='248 -14 112 112';
const sceneOrb=(ss,t)=>{const s=SCN[ss](ss,'happy',t);return s.orb?SVW(s.orb,s.defs||'',ORBV):t==='d'?SVW(SUN(318,34,14),'',ORBV):t==='n'&&ss!=='tet'?SVW(MOON(316,38,15),'',ORBV):''};
function sceneBottom(ss,t,md){const s=SCN[ss](ss,md,t),[a,bong,z]=s.front.split('<!--b-->');return SVW((t==='e'&&!s.orb?SUN(238,84,19,'#ffe9b0','#ff9f6b'):'')+tint(s.back,t,.85)+tint(a,t)+tint(bong,t,.3)+tint(z,t),tint(s.defs,t))}
const sceneGlow=(ss,t)=>{const g=t==='d'?'':SCN[ss](ss,'happy',t).glow;return g&&SVW(g)};

/* ===== 32c-chat-lieu.js ===== */
/* ===== v6.1: mỗi mùa một chất liệu phủ mép khung (gắn vào khung cùng cách với lớp tuyết nên không nặng thêm) ===== */
const EGY=(W,R,E=18)=>x=>E+(x<R?R-Math.sqrt(Math.max(0,R*R-(R-x)*(R-x))):x>W-R?R-Math.sqrt(Math.max(0,R*R-(x-W+R)*(x-W+R))):0);
const EGA=(W,R)=>x=>x<R?-(R-x)/R*62:x>W-R?(x-W+R)/R*62:0;   // độ nghiêng của mép ở góc bo
const ESV=(W,b,d='')=>`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='44' viewBox='0 0 ${W} 44'>${d?`<defs>${d}</defs>`:''}${b}</svg>`;
/* khối chảy: dùng cho kem, slime, sóng. k nhỏ hơn 1 thì chảy nông, dùng ở thanh dưới để không che biểu tượng */
function EFLOW(W,R,runs,seed,o){const r=X5RND(seed),ey=EGY(W,R);let p='',top=[],pts=[];const sm=P=>{let d=`M${N1(P[0][0])} ${N1(P[0][1])}`;for(let i=1;i<P.length-1;i++){const a=P[i],b=P[i+1];d+=`Q${N1(a[0])} ${N1(a[1])} ${N1((a[0]+b[0])/2)} ${N1((a[1]+b[1])/2)}`}return d+`L${N1(P[P.length-1][0])} ${N1(P[P.length-1][1])}`};
  for(const[a,b]of runs){const w=b-a,n=Math.max(2,Math.round(w/o.mw)),M=Array.from({length:n},(_,i)=>({c:a+w*(i+.25+r()*.5)/n,s:o.ms[0]+r()*o.ms[1],h:o.mh[0]+r()*o.mh[1]})),D=[];let x=a+3;while(x<b-6){const lw=o.lw[0]+r()*o.lw[1];D.push([x,Math.min(b-3,x+lw),r()<o.lp?o.ld[1]*(.75+r()*.45):o.ld[0]*(.5+r()*.9)]);x+=lw}
    const env=(q,k)=>Math.pow(Math.max(0,Math.min(1,(q-a)/k,(b-q)/k)),.5),up=q=>env(q,18)*(o.t+M.reduce((s,m)=>s+m.h*Math.exp(-((q-m.c)**2)/(2*m.s*m.s)),0)),dn=q=>{const l=D.find(z=>q>=z[0]&&q<=z[1]);return env(q,12)*(o.b+(l?l[2]*Math.pow(Math.max(0,Math.sin(Math.PI*(q-l[0])/(l[1]-l[0]))),o.pw||.6):0))},T=[],B=[];
    for(let q=a;q<=b+.1;q+=Math.min(3.4,w/10)){T.push([q,ey(q)-up(q)]);B.push([q,ey(q)+dn(q)])}top.push(T);pts.push(...T.slice(4,-4).map((t,i)=>[t[0],t[1],B[i+4][1]]));p+=sm(T)+sm(B.slice().reverse()).replace('M','L')+'Z'}
  return{p,hi:top.map(T=>sm(T.slice(3,-3).map(([q,y])=>[q,y+2.6]))).join(''),pts,r}}
const EDGE={
  snow:(W,R,U,s)=>capSvg(W,R,U,s),
  frost:(W,R,U,s)=>{const r=X5RND(s+3),ey=EGY(W,R);let ic='';for(const[a,b]of U){let x=a+12;while(x<b-12){const h=4+r()*(r()<.28?17:8),w=3+r()*3.4,y=ey(x)+3;ic+=`<path d="M${N1(x-w/2)} ${N1(y)}Q${N1(x-w*.2)} ${N1(y+h*.6)} ${N1(x)} ${N1(y+h)}Q${N1(x+w*.2)} ${N1(y+h*.6)} ${N1(x+w/2)} ${N1(y)}Z" fill="url(#ic)" stroke="#a9cdf0" stroke-width=".4"/>`;x+=6+r()*11}}return capSvg(W,R,U,s).replace("<path d=",`${LG('ic',[[0,'#fff',1],[.5,'#d6ecff',.95],[1,'#9fd0f7',.75]]).replace(/"/g,"'")}${ic.replace(/"/g,"'")}<path d=`)},
  cream:(W,R,U,s,k=1)=>{const f=EFLOW(W,R,U,s,{mw:54,ms:[14,16],mh:[1.6,4],t:4.4,lw:[12,15],lp:.34,ld:[3.4,11*k],b:2.6}),C=['#fff','#ffd24a','#8fd3ff','#c9a5ff','#ff4f86','#a7e88a'];let sp='';f.pts.forEach(([x,y,z],i)=>{if(i%3||f.r()<.3)return;const Y=y+2.6+f.r()*Math.max(1,z-y-6),c=C[Math.floor(f.r()*6)];sp+=f.r()<.16?`<path transform="translate(${N1(x)} ${N1(Y)}) scale(.36)" d="${HEARTD}" fill="#ff3f7d"/>`:`<rect x="-2.3" y="-.8" width="4.6" height="1.6" rx=".8" fill="${c}" transform="translate(${N1(x)} ${N1(Y)}) rotate(${N1(f.r()*180)})"/>`});
    return ESV(W,`<path d="${f.p}" fill="#c43f74" opacity=".24" transform="translate(0 2.2)"/><path d="${f.p}" fill="url(#g)" stroke="#f06b9d" stroke-width=".5"/><path d="${f.hi}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>${sp}`,LG('g',[[.1,'#ffd9e6'],[.4,'#ffb3cd'],[.75,'#ff8db4']]))},
  slime:(W,R,U,s,k=1)=>{const f=EFLOW(W,R,U,s,{mw:62,ms:[12,14],mh:[1,3.4],t:4,lw:[8,13],lp:.42,ld:[3,15*k],b:2.4,pw:.5});let bb='';f.pts.forEach(([x,y,z],i)=>{if(i%7||f.r()<.4)return;const q=.9+f.r()*1.6;bb+=`<circle cx="${N1(x)}" cy="${N1(y+3+f.r()*Math.max(1,z-y-6))}" r="${N1(q)}" fill="#e9ffb0" opacity=".75"/>`});
    return ESV(W,`<path d="${f.p}" fill="#2e4a12" opacity=".25" transform="translate(0 2.2)"/><path d="${f.p}" fill="url(#g)" stroke="#5a9a2a" stroke-width=".7"/><path d="${f.hi}" fill="none" stroke="#f3ffc4" stroke-width="1.7" stroke-linecap="round" opacity=".75"/>${bb}`,LG('g',[[.1,'#d6f56b'],[.42,'#a2dd4b'],[.85,'#5fae35']]))},
  wave:(W,R,U,s)=>{const f=EFLOW(W,R,U,s,{mw:38,ms:[8,7],mh:[2,5],t:3.6,lw:[17,14],lp:.24,ld:[3,8.5],b:2.6,pw:.9});let fo='';f.pts.forEach(([x,y],i)=>{const q=1.1+f.r()*1.9;fo+=`<circle cx="${N1(x)}" cy="${N1(y+.6+f.r()*1.2)}" r="${N1(q)}" fill="#fff"/>`;if(f.r()<.06)fo+=`<circle cx="${N1(x+3)}" cy="${N1(y-3-f.r()*3)}" r="${N1(.7+f.r()*.8)}" fill="#fff" stroke="#8fd8f2" stroke-width=".5"/>`});
    return ESV(W,`<path d="${f.p}" fill="#1f7fae" opacity=".22" transform="translate(0 2.4)"/><path d="${f.p}" fill="url(#g)" stroke="#fff" stroke-width="1.7"/>${fo}`,LG('g',[[.1,'#d2f6ff'],[.42,'#7fdaf5'],[.8,'#36b2e4']]))},
  cloud:(W,R,U,s)=>{const r=X5RND(s),ey=EGY(W,R);let a1='',a2='',cu='';for(const[a,b]of U){const L=[];let x=a+3;while(x<b-3){const m=Math.min(1,(x-a+6)/22,(b-x+6)/22),q=(6+r()*4.6)*Math.sqrt(m);L.push([x,ey(x)+1.4-q*.18,q]);x+=q*1.06}
      L.forEach(([x,y,q])=>{a1+=`<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(q+1.1)}"/>`;a2+=`<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(q)}"/>`});L.forEach(([x,y,q],i)=>{if(i%3===1&&q>6)cu+=`<path d="M${N1(x+q*.52)} ${N1(y+q*.1)}a${N1(q*.52)} ${N1(q*.52)} 0 1 0 ${N1(-q*.5)} ${N1(q*.44)}a${N1(q*.26)} ${N1(q*.26)} 0 1 0 ${N1(-q*.08)} ${N1(-q*.5)}"/>`})}
    return ESV(W,`<g fill="#5a4a9a" opacity=".2" transform="translate(0 2.4)">${a2}</g><g fill="#e6b85c">${a1}</g><g fill="url(#g)">${a2}</g><g fill="none" stroke="#e6b85c" stroke-width="1.1" stroke-linecap="round">${cu}</g>`,`<linearGradient id="g" x1="0" y1="8" x2="0" y2="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffeec9"/></linearGradient>`)},
  grass:(W,R,U,s)=>{const r=X5RND(s),ey=EGY(W,R),an=EGA(W,R),G=['#3f9a4e','#5dbb5a','#8ad66f'];let b1='',fl='',base='';for(const[a,b]of U){let t='',u='';for(let x=a;x<=b;x+=6){t+=`${t?'L':'M'}${N1(x)} ${N1(ey(x)-2.4)}`;u=`L${N1(x)} ${N1(ey(x)+3.6+Math.sin(x*.7)*1.3)}`+u}base+=t+u+'Z';
      for(let L=0;L<3;L++)for(let x=a+2;x<b-2;x+=3.1+r()*2.8){const h=(L===0?12:L===1?9:6)*(.6+r()*.75),l=(r()-.5)*7,y=ey(x)+1.4;b1+=`<path d="M${N1(x-1.4)} ${N1(y)}Q${N1(x-.7+l*.2)} ${N1(y-h*.6)} ${N1(x+l)} ${N1(y-h)}Q${N1(x+1+l*.3)} ${N1(y-h*.5)} ${N1(x+1.4)} ${N1(y)}Z" fill="${G[L]}" transform="rotate(${N1(an(x)*.7)} ${N1(x)} ${N1(y)})"/>`}
      let x=a+16+r()*14;while(x<b-12){const k=r(),y=ey(x),c=['#fff','#ff9fc0','#ffd24a','#c9b5ff'][Math.floor(r()*4)];fl+=k<.72?`<path d="M${N1(x)} ${N1(y+1)}v-9" stroke="#3f9a4e" stroke-width="1.2"/>`+FLW(x,y-9.6,.44,c,c==='#ffd24a'?'#ff8a3d':'#ffc02e',r()*70):`<path d="M${N1(x)} ${N1(y+1)}v-8" stroke="#3f9a4e" stroke-width="1.2"/><path d="M${N1(x-3.2)} ${N1(y-9)}q0-4 1.6-5l1.6 2.4 1.6-2.4q1.6 1 1.6 5q0 3-3.2 3t-3.2-3z" fill="${['#ff6f91','#ffb347'][Math.floor(r()*2)]}"/>`;x+=24+r()*30}}
    return ESV(W,`<path d="${base}" fill="#1f5a2c" opacity=".18" transform="translate(0 2)"/>${b1}<path d="${base}" fill="url(#g)"/>${fl}`,LG('g',['#8fd873','#5cb657']))},
  leaves:(W,R,U,s)=>{const r=X5RND(s),ey=EGY(W,R),C=['#e8573a','#ff8a3d','#ffb347','#d9472b','#f2a541','#c9672a'],D1='M0 -10L2.2 -5.2L6.5 -7.2L5.4 -2.2L9.6 -1.2L5.6 2L6.6 6.2L1.4 4.4L0 9L-1.4 4.4L-6.6 6.2L-5.6 2L-9.6 -1.2L-5.4 -2.2L-6.5 -7.2L-2.2 -5.2Z',D2='M0 -9Q7 -2 0 9Q-7 -2 0 -9Z';let h='',sh='';for(const[a,b]of U)for(let L=0;L<3;L++)for(let x=a+4+L*3;x<b-3;x+=6.4+r()*5){const k=(L===2?.56:.74)*(.8+r()*.4),y=ey(x)+(L===0?2.6:L===1?0:-3)+(r()-.5)*3.4,c=C[Math.floor(r()*6)],ro=r()*360,d=r()<.62?D1:D2;if(L<2)sh+=`<ellipse cx="${N1(x)}" cy="${N1(y+4)}" rx="6" ry="3.4"/>`;h+=`<g transform="translate(${N1(x)} ${N1(y)}) rotate(${N1(ro)}) scale(${N1(k*10)/10})"><path d="${d}" fill="${c}" stroke="#a8401f" stroke-width=".5" stroke-opacity=".5"/><path d="M0 9V-6" stroke="#8a3a1a" stroke-width=".9" opacity=".4"/></g>`}
    return ESV(W,`<g fill="#7a3a12" opacity=".16">${sh}</g>${h}`)},
  blossom:(W,R,U,s)=>{const r=X5RND(s),ey=EGY(W,R);let br='',tw='',fl='',bd='';for(const[a,b]of U){let d='',i=0;for(let x=a+2;x<=b-2;x+=11,i++)d+=`${d?'L':'M'}${N1(x)} ${N1(ey(x)-.6+Math.sin(i*1.9+s)*1.7)}`;br+=`<path d="${d}" stroke="#7a4a33" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#a87050" stroke-width="1" fill="none" stroke-linecap="round" transform="translate(0 -1)"/>`;
      let x=a+9;while(x<b-7){const up=r()<.6?-1:1,l=5+r()*6,y=ey(x),X=x+4+r()*4,Y=y+up*l;tw+=`<path d="M${N1(x)} ${N1(y)}Q${N1(x+2)} ${N1(y+up*l*.6)} ${N1(X)} ${N1(Y)}" stroke="#7a4a33" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;const m=r()<.5,q=.62+r()*.34;fl+=FLW(X,Y,q,m?'#ffd24a':'#ffb0c8',m?'#ff8a3d':'#ff5d8f',r()*72);if(r()<.7)fl+=FLW(x-2+r()*4,y+(r()-.5)*4,.5+r()*.28,m?'#ffe07a':'#ffd0de',m?'#ff8a3d':'#ff7aa2',r()*72);if(r()<.6)bd+=`<circle cx="${N1(X+6)}" cy="${N1(Y-up*3)}" r="1.9" fill="${m?'#f6b92e':'#ff7aa2'}"/>`;if(r()<.4)bd+=`<path d="M0 0q4 -4 8 0q-4 3.4-8 0z" fill="#7fbf5a" transform="translate(${N1(x+2)} ${N1(y+up*3)}) rotate(${N1(r()*360)})"/>`;x+=17+r()*13}}
    return ESV(W,`<g opacity=".18" transform="translate(0 2.4)">${br.replace(/stroke="#[^"]+"/g,'stroke="#2a1810"')}</g>${br}${tw}${bd}${fl}`)},
  vine:(W,R,U,s)=>{const r=X5RND(s),ey=EGY(W,R);let v='',lf='',fl='';for(const[a,b]of U){let d='',e='';for(let x=a+2;x<=b-2;x+=4){d+=`${d?'L':'M'}${N1(x)} ${N1(ey(x)+Math.sin(x*.16+s)*2.6)}`;e+=`${e?'L':'M'}${N1(x)} ${N1(ey(x)-Math.sin(x*.16+s)*2.6)}`}v+=`<path d="${d}" stroke="#3f8a4a" stroke-width="2.2" fill="none"/><path d="${e}" stroke="#66ad5a" stroke-width="1.5" fill="none"/>`;
      for(let x=a+5;x<b-4;x+=5.4+r()*3.4){const an=r()*360;lf+=`<path d="M0 0Q3.6 -4.6 9 -1Q5.4 3.6 0 0Z" fill="${['#4f9a50','#72b865','#8fd080'][Math.floor(r()*3)]}" transform="translate(${N1(x)} ${N1(ey(x)+(r()-.5)*5)}) rotate(${N1(an)})"/>`}
      let x=a+13+r()*8;while(x<b-10){const c=['#ff6f91','#ffb3c7','#e94b6a','#ffd6e0','#ff8fb0'][Math.floor(r()*5)];fl+=x5Rose(x,ey(x)+(r()-.5)*4,(.72+r()*.42).toFixed(2),c);if(r()<.5)fl+=FLW(x+11,ey(x+11)+(r()-.5)*5,.38,'#fff','#ffc94a',r()*70);x+=21+r()*17}}
    return ESV(W,v+lf+fl)}};
const EDGEOF={noel:'snow',dong:'frost',tet:'blossom',valentine:'cream',phunu:'vine',xuan:'grass',he:'wave',trungthu:'cloud',thu:'leaves',halloween:'slime'};
/* đồ vật ngồi trên mép khung: Giáng sinh gắn theo từng khối, mùa khác lấy lần lượt trong danh sách */
const CRAB=(x,y,k)=>AT(x,y,k,'<path d="M-9 -3q-7 0-8 5M-7 -1q-5 1-6 5M9 -3q7 0 8 5M7 -1q5 1 6 5" stroke="#e8573a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-10 -9q-6 -2-6 -7q3-3 6 0q1 2-1 4M10 -9q6 -2 6 -7q-3-3-6 0q-1 2 1 4" fill="#ff7a5a"/><ellipse cy="-6" rx="11" ry="7.4" fill="#ff7a5a"/><path d="M-3.6 -12v-4M3.6 -12v-4" stroke="#ff7a5a" stroke-width="1.6"/><circle cx="-3.6" cy="-17" r="2.4" fill="#fff"/><circle cx="3.6" cy="-17" r="2.4" fill="#fff"/><circle cx="-3.2" cy="-17" r="1.1" fill="#2b2f57"/><circle cx="4" cy="-17" r="1.1" fill="#2b2f57"/><path d="M-3 -5q3 2.6 6 0" stroke="#a83a24" stroke-width="1.4" fill="none" stroke-linecap="round"/>');
const CAT=(x,y,k)=>AT(x,y,k,'<path d="M9 -2q9 0 8 -9t3 -8" stroke="#2e2150" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-9 0Q-10 -16 -4 -20H4Q11 -16 10 0Z" fill="#2e2150"/><path d="M-8 -20V-31L-3 -27H3L8 -31V-20a8 7 0 0 1-16 0z" fill="#2e2150"/><ellipse cx="-3.2" cy="-22" rx="1.8" ry="2.2" fill="#ffe066"/><ellipse cx="3.2" cy="-22" rx="1.8" ry="2.2" fill="#ffe066"/><path d="M-3.2 -23.6v3.2M3.2 -23.6v3.2" stroke="#2e2150" stroke-width=".9"/><path d="M-1.2 -18.8h2.4L0 -17.4z" fill="#ff9fb8"/>');
const POTC=(x,y,k)=>AT(x,y,k,'<ellipse cy="-1" rx="13" ry="2.4" fill="#20264d" opacity=".16"/><path d="M-14 -17q-3 17 14 17t14-17z" fill="#3a2d5e"/><ellipse cy="-17" rx="15.4" ry="4" fill="#4d3f78"/><ellipse cy="-17.6" rx="12" ry="2.6" fill="#a2dd4b"/><circle cx="-5" cy="-20" r="2.6" fill="#bdf06a"/><circle cx="4" cy="-22" r="3.4" fill="#a2dd4b"/><circle cx="9" cy="-19" r="1.8" fill="#d6f56b"/><circle cx="0" cy="-27" r="1.4" fill="#d6f56b"/>');
const NEST=(x,y,k)=>AT(x,y,k,'<ellipse cx="-4" cy="-8" rx="4" ry="5.4" fill="#bfe8ff"/><ellipse cx="4" cy="-8" rx="4" ry="5.4" fill="#ffe3a8"/><path d="M-13 -8q13 5 26 0q-1 8-7 8h-12q-6 0-7-8z" fill="#a8765a"/><path d="M-12 -5q12 4 24 0M-10 -2q10 3 20 0" stroke="#7a5236" stroke-width="1.1" fill="none"/>');
const PV=(w,b,d='')=>`<svg class="pc" width="${w}" height="46" viewBox="0 0 ${w} 46">${d?`<defs>${d}</defs>`:''}${b}</svg>`;
const PERCH={
 noel:()=>({forecast:PV(64,SA.gift(20,44,20,16,'#ff6b8a','#ffd24a')+SA.gift(42,45,15,12,'#7fb0ff','#fff')+SA.gift(30,24,12,9,'#6fd3a8','#ff6b8a')),streak:PV(46,SA.snowman(24,45,.5)),budget:PV(56,SA.cane(12,45,.85)+SA.cane(26,45,.7)+SA.holly(20,42,.8)),
  goals:PV(54,SA.pine(18,45,.62,{orn:1,star:1})+SA.pine(38,45,.45,{orn:1})),wallets:PV(60,SA.gift(16,45,16,13,'#6fd3a8','#fff')+SA.gift(36,45,18,15,'#e0314b','#ffd24a')),recent:PV(64,SA.pine(16,45,.6,{orn:1,star:1})+SA.snowman(44,45,.42)),
  bar:PV(60,SA.pine(20,45,.62,{orn:1,star:1})+SA.gift(44,45,14,11,'#ff6b8a','#ffd24a')),cal:PV(46,SA.snowman(24,45,.5)),donut:PV(56,SA.gift(18,45,18,15,'#7fb0ff','#fff')+SA.gift(38,45,14,12,'#ff6b8a','#ffd24a')),cmp:PV(40,SA.cane(12,45,.85)+SA.holly(12,44,.8))}),
 dong:()=>[PV(46,SA.snowman(24,45,.5)),PV(52,PENG(16,45,1.1)+PENG(36,45,.8,-1)),PV(54,FIR(18,45,38,{g:['#7fc6c0','#3f8f92','#2a6872']})+FIR(38,45,26,{g:['#8fd0cc','#4a9a9e','#33737e']})),PV(56,SA.sled(28,45,.86)+SA.gift(24,34,13,10,'#6fb4ff','#fff')),PV(40,PENG(20,45,1.2))],
 tet:()=>[PV(64,SA.lixi(18,45,1.05,-12)+SA.lixi(32,45,1.05,10)+AT(50,44,.9,'<ellipse cy="-3" rx="7" ry="2.6" fill="#e0a72e"/><ellipse cy="-5.4" rx="7" ry="2.6" fill="#ffd24a"/><ellipse cy="-8" rx="7" ry="2.6" fill="#ffe07a"/>')),PV(64,SA.banhchung(20,45,1)+SA.banhchung(44,45,.82)),PV(46,SA.potTree(23,45,.56,'#ffd24a','#ff8a3d')),PV(46,AT(23,45,.98,'<ellipse cy="-13" rx="17" ry="13" fill="#4fae5c"/><path d="M-9 -23q-5 10 0 20M0 -26v26M9 -23q5 10 0 20" stroke="#2f8a44" stroke-width="2.4" fill="none"/><path d="M-8 -21h16l-8 15z" fill="#e8394d"/><path d="M-8 -21h16" stroke="#fff" stroke-width="1.4"/>')),PV(46,SA.potTree(23,45,.56,'#ffb3c7','#ff7aa2')),PV(60,LANT(18,10,1.15)+LANT(42,10,1.15,'#ff7a3d'))],
 valentine:()=>[PV(56,SA.gift(18,45,20,16,'#ff5d8f','#fff')+HRT(42,38,1.1,'#ff5d8f',12)),PV(44,SA.bouquet(22,45,.86)),PV(56,SA.balloon(16,46,.8,'#ff5d8f')+SA.balloon(38,46,.66,'#ffb3c7')),PV(54,HRT(16,37,1.3,'#ff7ea8',-14)+HRT(38,39,.96,'#ff5d8f',14)),PV(60,SA.rose(14,45,.98,'#ff5d8f')+SA.rose(30,45,1.05,'#ffb3c7')+SA.rose(46,45,.94,'#e94b6a'))],
 phunu:()=>[PV(44,SA.bouquet(22,45,.86)),PV(60,SA.gift(20,45,20,16,'#ff8fb6','#fff')+SA.tulip(44,45,1.1,'#ff6f91')),PV(58,SA.tulip(12,45,1.1,'#ff6f91')+SA.tulip(28,45,1.2,'#ffb3c7')+SA.tulip(44,45,1.05,'#c9a5ff')),PV(50,SA.butterfly(18,24,1.1,'#ffb3c7')+SA.butterfly(38,34,.8,'#c9b5ff')),PV(56,x5Rose(16,34,1.5,'#ff6f91')+x5Rose(34,37,1.2,'#ffb3c7')+x5Rose(46,38,.9,'#e94b6a'))],
 xuan:()=>[PV(56,SA.tulip(12,45,1.1,'#ff8fb6')+SA.tulip(27,45,1.2,'#ffd24a')+SA.tulip(42,45,1.05,'#c9b5ff')),PV(44,NEST(22,45,1.2)),PV(50,SA.butterfly(16,26,1.05,'#9fd3ff')+SA.butterfly(37,34,.8,'#ffd24a')),PV(56,SA.mushroom(18,45,1.1)+SA.mushroom(38,45,.76)),PV(46,SA.sakuraTree(23,46,.62))],
 he:()=>[PV(56,SA.ball(18,45,1.15)+AT(42,41,.86,'<path d="M0 -9L2.6 -3L9 -3L4 1L6 7.4L0 3.6L-6 7.4L-4 1L-9 -3L-2.6 -3Z" fill="#ff9a6b"/>')),PV(46,CRAB(23,43,1.05)),PV(48,SA.castle(24,45,1.15)),PV(60,SA.icecream(16,45,1.05)+SA.umbrella(42,46,.62)),PV(52,AT(26,45,1,'<path d="M-13 -13a13 13 0 0 0 26 0z" fill="#8a5a33"/><ellipse cy="-13" rx="13" ry="4" fill="#fff"/><path d="M4 -14L12 -32" stroke="#ff6b8a" stroke-width="2.4" stroke-linecap="round"/><circle cx="-6" cy="-19" r="5" fill="#ffd24a"/><path d="M-9 -24q4-5 9 -2" stroke="#45b983" stroke-width="2.4" fill="none"/>'))],
 trungthu:()=>[PV(44,SA.starLantern(22,46,.66,'#ffd24a')),PV(58,SA.mooncake(18,45,.98)+SA.mooncake(42,45,.8)),PV(46,SA.rabbit(22,45,1.12)),PV(60,LANT(18,10,1.15,'#ff7a59')+LANT(42,10,1.15,'#ffb347')),PV(44,SA.starLantern(22,46,.66,'#ff8fb1'))],
 thu:()=>[PV(60,SA.pumpkin(20,45,.98,0)+SA.acorn(44,45,1.5)),PV(56,SA.mushroom(18,45,1.15)+SA.mushroom(38,45,.8)),PV(48,SA.acorn(12,45,1.5)+SA.acorn(26,45,1.8)+SA.acorn(39,45,1.3)),PV(46,SA.maple(23,46,.6)),PV(54,SA.leafPile(27,45,.92))],
 halloween:()=>[PV(56,PUMP(20,45,1.02)+PUMP(43,45,.66)),PV(48,CAT(22,45,1.05)),PV(46,SA.ghost(23,42,1.15)),PV(52,POTC(26,45,1.12)),PV(62,SA.candy(16,42,1.05,'#ff8fb1')+SA.candy(44,44,1,'#9fe7ff')),PV(54,TOMB(18,45,1.4)+PUMP(42,45,.56))]};

/* ===== 32d-ghep-canh.js ===== */
/* ===== v6.1: đặt cảnh vào thẻ tổng chi =====
   Trời là màu nền của thẻ. Sao, trăng, cảnh, ánh đèn là ảnh vẽ một lần, để trong một thẻ <style> riêng nên trang có vẽ lại bao nhiêu lần cũng không phải dựng lại ảnh.
   Chỉ vẽ lại khi đổi mùa, đổi buổi, Bông đổi tâm trạng hoặc đổi đồ. */
let SCT=LS.get('ct_sct','auto');   // 'auto' theo giờ thật, hoặc cậu tự chọn: d (ngày) | e (chiều) | n (tối)
const DAYCUT=[330,990,1116];       // 5:30 sáng · 16:30 chiều · 18:36 tối (phút trong ngày)
const minuteNow=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const dayPart=()=>{if('den'.includes(SCT)&&SCT.length===1)return SCT;const m=minuteNow();return m>=DAYCUT[0]&&m<DAYCUT[1]?'d':m>=DAYCUT[1]&&m<DAYCUT[2]?'e':'n'};
const svgUrl=v=>v?capUrl(v):'none';
let skyK='',scnK='';
const GROUND={noel:'#e8f0ff',dong:'#e8f0ff',tet:'#ffc98a',trungthu:'#5f4a8e',halloween:'#5f4a8e',valentine:'#ffc2d6',phunu:'#a8dc98',xuan:'#a8dc98',he:'#f6dfa8',thu:'#e8a65a'};   // màu mặt đất cuối trang, kéo dài xuống dưới thanh điều hướng
/* phần nhẹ: màu trời và màu chữ, có ngay từ lần vẽ đầu tiên. Giao diện mặc định ban ngày thì trời lấy theo bảng màu cậu chọn. */
const paler=(h,k)=>{const n=parseInt(h.slice(1),16);return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.round(v+(255-v)*k).toString(16).padStart(2,'0')).join('')};
function sceneSky(){const s=season(),t=dayPart(),P=!s&&t==='d'&&PAL,k=s+t+(P||'');if(k===skyK)return;skyK=k;const r=document.documentElement,K=P?[paler(P[2],.35),paler(P[3],.6),'#fff6ee']:SKYS[s][{d:0,e:1,n:2}[t]];
  r.dataset.time=t;r.dataset.hink=P?(lum(K[0])<.23?'w':'k'):INK(s,t);r.style.setProperty('--sky',`linear-gradient(180deg,${K[0]},${K[1]} 58%,${K[2]} 88%)`)}
/* phần nặng hơn: dựng ảnh, để sau khi nội dung đã hiện */
function scenePaint(){sceneSky();if(!decOk)return;const s=season(),t=dayPart(),md=mood(),k=[s,t,md,typeof WEAR!=='undefined'?WEAR:''].join('|');if(k===scnK)return;scnK=k;
  let st=$('#scn');if(!st){st=document.createElement('style');st.id='scn';document.head.appendChild(st)}
  const fb=s?footArt(s):'',[bx,by,bk]=FOOTB||[0,0,0];   // cảnh cuối trang: khung 400 × 150, Bông nhún riêng một lớp
  st.textContent=`.sfoot::after{background:${GROUND[s]||'none'}}.sf-b{background-image:${fb?capUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 400 150">${fb}</svg>`):'none'}}.sf-h{left:${x5f((bx-30*bk)/4)}%;top:${x5f((by-60*bk+20)/1.5)}%;width:${x5f(15*bk)}%;padding-top:${x5f(15*bk)}%;background-image:${fb?capUrl(bunnySVG('happy',s).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')):'none'}}.hs-t{background-image:${svgUrl(sceneTop(s,t))}}.hs-o{background-image:${svgUrl(sceneOrb(s,t))}}.hs-b{background-image:${svgUrl(sceneBottom(s,t,md))}}.hs-g{background-image:${svgUrl(sceneGlow(s,t))}}`;
  document.documentElement.classList.add('scn')}
/* khói bếp: chỗ ống khói của từng cảnh. Toạ độ tính theo phần trăm khung cảnh nên màn hình rộng hẹp gì cũng đúng chỗ */
const SMOKE={noel:[81,36],thu:[83,43]};
function heroDeco(){scenePaint();const q=SMOKE[season()];return `<div class="hsc" aria-hidden="true"><i class="hs-t"></i><i class="hs-o"></i><i class="hs-b"></i>${dayPart()==='d'?'':'<i class="hs-g"></i>'}${q?`<div class="hsw"><b class="smk" style="left:${q[0]}%;top:${q[1]}%"><i></i><i></i><i></i></b></div>`:''}</div>`}
/* Bông nói tiền đã chi đổi ra được bao nhiêu tô phở, ly trà sữa… [chỗ Bông đứng, chỗ đặt bong bóng] cho từng cảnh, chọn khoảng trời trống */
const SAYX={noel:[114,186],dong:[176,164],tet:[150,140],valentine:[150,138],phunu:[142,142],xuan:[130,132],he:[168,140],trungthu:[138,212],thu:[148,146],halloween:[150,148],'':[146,160]};
const heroSay=t=>{if(!t)return '';const[x,c]=SAYX[season()];return `<div class="hsw"><em class="hsb" style="left:${(c/3.6).toFixed(1)}%;--td:${Math.max(-40,Math.min(40,x-c))}px">${esc(t)}</em></div>`};
/* cảnh cuối mỗi trang: một ảnh đứng yên, cuộn tới thì Bông nhún vài cái */
function seasonFoot(s){if(!s)return '';scenePaint();return '<div class="sfoot" aria-hidden="true"><i class="sf-b"></i><i class="sf-h"></i></div>'}
/* đang mở app mà trời chuyển buổi thì đổi cảnh theo */
let dayT=0;
function dayWatch(){clearTimeout(dayT);if(SCT!=='auto')return;const m=minuteNow(),n=DAYCUT.find(x=>x>m)||DAYCUT[0]+1440;dayT=setTimeout(()=>{daySync();dayWatch()},Math.min(216e5,(n-m)*6e4+1500))}
function daySync(){if(!cfg||document.hidden||document.body.classList.contains('gated')||document.documentElement.dataset.time===dayPart())return;if(ui.tab==='home')render();else scenePaint()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){daySync();dayWatch()}});
dayWatch();
A.scT=function(el){SCT=el.dataset.k;LS.set('ct_sct',SCT);dayWatch();scenePaint();if(ui.tab==='home')render();refreshSheet()};

/* ===== 33-settings.js ===== */
/* ===== v5: Cài đặt gọn lại + mã PIN tuỳ chọn =====
   ~25 dòng cũ gộp thành: thẻ hồ sơ, thẻ đồng bộ, 3 nhóm (Tiền · Trải nghiệm · Dữ liệu & bảo mật) và các màn con. */
function v5Row(act,t,em,cl=''){return `<button class="row ${cl}" data-act="${act}"><i class="ri li">${liSvg(act)}</i><span>${t}</span><em>${em||''}</em></button>`}
function v5Tg(act,t,sub,on){return `<div class="v5tg"><span class="mu-rt"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span><button class="tg2 ${on?'on':''}" data-act="${act}" role="switch" aria-checked="${!!on}" aria-label="${esc(t)}"><i></i></button></div>`}
const v5Init=n=>esc(String(n||'Cậu').trim().split(/\s+/).pop().charAt(0).toUpperCase());
vSet=function(){const st=cloud()?(status==='ok'?'Đã đồng bộ':stLabel()):'Chỉ trên máy',nm=PROF.name||'Cậu';
  return `<button class="v5me" data-act="profile"><span class="v5av">${meImg()?'<i class="me-p"></i>':v5Init(nm)}</span><span class="mu-rt"><b>${esc(nm)}</b><small>${S.transactions.length} giao dịch · ${(()=>{try{const c=streakInfo().cur;return '🔥 chuỗi '+c+' ngày'}catch(e){return 'Sổ chi tiêu'}})()}</small></span><span class="mu-chev">›</span></button>
  <button class="v5sync" data-act="setConn"><i class="dot ${status}"></i><span class="mu-rt"><b>${cfg.mode==='google'?'Tài khoản Google':cfg.mode==='sheet'?'Google Sheets':'Lưu trên máy này'}</b><small>${st}${cloud()?' · '+syncAgo():''}</small></span><span class="mu-chev">›</span></button>
  <div class="grp"><h3>Tiền của cậu</h3>${v5Row('setWals','Ví & tài khoản',S.wallets.length)}${v5Row('setCats','Danh mục',S.categories.length)}${v5Row('budget','Ngân sách',budget('')?fmtS(budget('')):'Chưa đặt')}${v5Row('setRec','Khoản định kỳ',S.recurring.length||'')}${v5Row('bankOpen','Tự ghi từ ngân hàng',S.transactions.some(t=>String(t.src||'').startsWith('bank'))?'Đang chạy':'')}</div>
  <div class="grp"><h3>Trải nghiệm</h3>${v5Row('v5Look','Giao diện',(PAL?'Màu riêng':'Mặc định')+' · '+SEASONS[season()][1])}${v5Row('soundOpen','Âm thanh & nhạc nền',sndOn?'Bật':'Tắt')}${v5Row('v5Bong','Bông',PROF.name?'':'')}</div>
  <div class="grp"><h3>Dữ liệu & bảo mật</h3>${v5Tg('v5PinTg','Khoá bằng mã PIN',pin?'Hỏi mã mỗi khi mở app':'Mở app không cần mã',!!pin)}${pin?v5Row('setPin','Đổi mã PIN','')+v5Row('lockNow','Khoá ngay',''):''}${v5Row('backup','Sao lưu & phục hồi',LS.get('ct_lastbk',0)?ago(LS.get('ct_lastbk',0)):'Chưa sao lưu')}${v5Row('csv','Xuất CSV','')}${v5Row('reset','Đặt lại app trên máy này','','danger')}</div>
  <div class="grp v5foot">${v5Row('help','Trợ giúp & hướng dẫn','')}${v5Row('whatsNew','Phiên bản','v'+APPV.v+' · '+APPV.name)}</div>`};
/* màn Giao diện: gộp bảng màu, chế độ tối, mùa, ngôn ngữ, icon, bố cục, đơn vị, hiệu ứng mở đầu */
function v5LookSheet(){openSheet({title:'Giao diện',html:()=>`<div class="v5card">${u47Html()}${u48Html()}</div>
  <div class="grp">${v5Row('palette','Bảng màu',PAL?'Tuỳ chỉnh':'Mặc định')}${v5Row('themeOpen','Giao diện theo mùa',SEASONS[season()][1]+(themePref==='auto'?' · tự động':''))}${v5Row('layout','Sắp xếp trang chủ','Ẩn/hiện, đổi thứ tự')}${v5Row('units','Đơn vị quy đổi',UNITS.map(u=>u.e).join(' '))}</div>
  <div class="v5card"><div class="v5h">Cảnh ở thẻ tổng chi</div><div class="seg v5seg">${[['auto','Theo giờ'],['d',lang==='en'?'Day':'Ngày'],['e','Chiều'],['n','Tối']].map(([k,l])=>`<button class="${SCT===k?'on':''}" data-act="scT" data-k="${k}">${l}</button>`).join('')}</div></div>
  <div class="v5card"><div class="v5h">Hiệu ứng chuyển động</div><div class="seg v5seg">${[['auto','Tự động'],['full','Đầy đủ'],['lite','Nhẹ']].map(([k,l])=>`<button class="${FXQ===k?'on':''}" data-act="fxq" data-k="${k}">${l}</button>`).join('')}</div><p class="note v5n">${FXQ==='lite'?'Chỉ giữ phần trang trí đứng yên, đỡ tốn pin nhất.':FXQ==='full'?'Luôn chạy đủ tuyết rơi, đèn nháy, vật bay ngang.':fxLite()?'Máy đang hơi ì hoặc tiết kiệm pin nên em tạm giảm bớt.':'Máy đang chạy mượt nên bật đủ. Khi nào ì em tự giảm bớt.'}</p></div>
  <div class="v5card">${v5Tg('cuteTg','Icon danh mục dễ thương',cuteIco?'Đang dùng icon vẽ':'Đang dùng emoji',cuteIco)}${v5Tg('kwfxTg','Icon chuyển động','Icon chớp mắt khi mở trang, nhún khi chạm',kwFx)}${v5Tg('noicoTg','Icon trước chữ','Icon nhỏ cạnh tiêu đề mục',!noico)}${v5Tg('islTg','Dynamic Island','Viên đen ở đầu màn hình',ISL)}</div>
  <div class="v5card"><div class="v5h">Hiệu ứng mở đầu</div><div class="seg v5seg">${[['always','Mỗi lần mở'],['daily','Mỗi ngày 1 lần'],['off','Tắt']].map(([k,l])=>`<button class="${introPref()===k?'on':''}" data-act="v5Intro" data-k="${k}">${l}</button>`).join('')}</div><button class="btn ghost" data-act="v5IntroPlay">▶ Xem lại hiệu ứng mở đầu</button></div>`,bind:()=>{try{langBind()}catch(e){}}})}
function v5BongSheet(){openSheet({title:'Bông',html:()=>`<div class="grp">${v5Row('bunny','Trò chuyện với Bông','')}${v5Row('wardrobe','Tủ đồ của Bông','')}${v5Row('remind','Nhắc ghi chép qua email','')}${v5Row('chatClear','Xoá lịch sử trò chuyện',chat.length?chat.length+' tin':'','danger')}</div>`})}
/* công tắc trong màn con: đổi xong thì vẽ lại cả màn đang mở */
for(const k of ['cuteTg','kwfxTg','noicoTg']){const f=A[k];A[k]=function(){const r=f.apply(this,arguments);if(document.body.classList.contains('sh'))refreshSheet();return r}}
Object.assign(A,{v5Look:v5LookSheet,v5Bong:v5BongSheet,
  v5PinTg(){if(pin){ask('Tắt mã PIN?<br><small>Mở app sẽ không cần nhập mã nữa. Ai cầm máy cũng xem được sổ chi tiêu.</small>','Tắt PIN',()=>{pin=null;LS.del('ct_pin');closeSheet();snd('tap');render();toast('Đã tắt mã PIN')})}else A.setPin()}});
/* màn tạo PIN có nút bỏ qua */
{const _g=gate;gate=function(){_g.apply(this,arguments);if(G&&G.step==='new'){const w=$('#gate .gw');if(w&&!w.querySelector('[data-act=pinSkip]'))w.insertAdjacentHTML('beforeend',`<button class="btn ghost" data-act="pinSkip">${pin?'Giữ mã cũ':'Không dùng mã PIN'}</button><p class="note" style="margin-top:4px">${pin?'':'Bật lại lúc nào cũng được trong Cài đặt'}</p>`)}}}
A.pinSkip=function(){unlockDone()};
Object.assign(LI,{v5Look:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 1.5-2.1-.6-1.3.3-2.4 1.6-2.4h1.9A3.5 3.5 0 0 0 20.5 12 8.5 8.5 0 0 0 12 3.5Z"/><circle cx="7.8" cy="11" r="1.1"/><circle cx="10.5" cy="7.5" r="1.1"/><circle cx="15" cy="8" r="1.1"/>',
  v5Bong:'<ellipse cx="12" cy="14" rx="6.5" ry="5.5"/><path d="M9 9c-1-4-.5-6 1-6s1.6 3 1 6M15 9c1-4 .5-6-1-6s-1.6 3-1 6"/><path d="M10 14h.01M14 14h.01"/>',
  help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8h.01"/>'});

/* ===== 34-intro.js ===== */
/* ===== v5: Hiệu ứng mở đầu "Sao chổi" (one-take ~4.5s, 60fps) =====
   Nguyên lý: không có gì tự nhiên hiện ra — chữ tiêu đề → 7 sao chổi → câu hỏi trong khung kính;
   vành nhật thực trong → khung kính; vành ngoài → các nút công cụ; khung kính → thẻ tổng chi; nút → thanh điều hướng.
   Chạm bất kỳ đâu để bỏ qua. Máy bật "giảm chuyển động" thì bỏ qua hẳn. */
const introPref=()=>LS.get('ct_intro','always');
const IN_COL=['#6cc4ff','#4fd6a6','#ffc94a','#ff9a63','#ff74ad','#a986ff','#7fa4ff'];
const IN_INK='#43305a';
const IN_WORDS=['Hôm','nay','cậu','đã','chi','tiêu','gì?'];
const IN_CHIPS=[['＋','Ghi chi tiêu','nav .fab'],['📊','Thống kê','[data-tab=stats]'],['🧾','Lịch sử','[data-tab=hist]'],['🧰','Tiện ích','[data-tab=debt]'],['🎵','Nhạc','#di .u459-i,header .hm,header .u08-av']];
const ezOut=t=>1-Math.pow(1-t,3),ezIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
/* v6: vừa mới xem trong 3 phút (đăng nhập Google nhảy trang rồi quay lại, máy tự tải lại) thì không chiếu lại */
const introSeen=()=>{try{const t=+sessionStorage.getItem('ct_introt')||0;sessionStorage.setItem('ct_introt',String(Date.now()));return Date.now()-t<180000}catch(e){return false}};
function introShould(){const p=introPref();if(p==='off')return false;if(introSeen())return false;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
  if(p==='daily'){const d=today();if(LS.get('ct_introday','')===d)return false;LS.set('ct_introday',d)}return true}
function hello(){const h=new Date().getHours(),e=typeof lang!=='undefined'&&lang==='en';return e?(h<12?'Good morning':h<18?'Good afternoon':'Good evening'):h<11?'Chào buổi sáng':h<14?'Chào buổi trưa':h<18?'Chào buổi chiều':'Chào buổi tối'}
function introPlay(){const IE=typeof lang!=='undefined'&&lang==='en',IW=IE?['What','did','you','spend','money','on','today?']:IN_WORDS;if($('#intro'))return;const nm=(PROF&&PROF.name)||'';
  const ov=document.createElement('div');ov.id='intro';ov.setAttribute('role','presentation');
  ov.innerHTML=`<div class="in-bg"></div><canvas class="in-c"></canvas><div class="in-st">
    <div class="in-ring r2"></div><div class="in-box"><div class="in-words">${IW.map(w=>`<span class="in-w">${w}</span>`).join(' ')}</div></div><div class="in-ring r1"></div>
    <div class="in-logo"><img src="${ICON}" alt=""><div class="in-t">${[...(IE?'My Spending':'Sổ chi tiêu')].map(c=>`<span>${c===' '?'&nbsp;':c}</span>`).join('')}</div></div>
    <div class="in-greet">${hello()}${nm?', '+esc(nm):''} 👋</div>
    <div class="in-chips">${IN_CHIPS.map(c=>`<span class="in-chip"><i>${c[0]}</i>${(IE&&EN[c[1]]||c[1])}</span>`).join('')}</div></div>
    <button class="in-skip" type="button">${IE?'Tap to skip':'Chạm để bỏ qua'}</button>`;
  document.body.appendChild(ov);document.body.classList.add('intro-on','intro-cv');
  const cv=ov.querySelector('.in-c'),cx=cv.getContext('2d'),DPR=Math.min(1.75,devicePixelRatio||1);let W,H;
  const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(DPR,0,0,DPR,0,0)};size();
  const BOK=['#ffd1e6','#d9ccff','#c9ecff','#fff0b8','#ffd9c4'];const bok=Array.from({length:9},(_,i)=>({x:Math.random()*W,y:Math.random()*H,r:18+Math.random()*46,c:BOK[i%5],p:Math.random()*6.28,s:.3+Math.random()*.5}));
  const stars=Array.from({length:Math.round(W*H/9000)},()=>({x:Math.random()*W,y:Math.random()*H,r:2+Math.random()*3.5,p:Math.random()*6.28,s:.6+Math.random()*1.4}));const trail=[];
  const $o=s=>ov.querySelector(s),$$o=s=>[...ov.querySelectorAll(s)];
  const r1=$o('.r1'),r2=$o('.r2'),logo=$o('.in-logo'),box=$o('.in-box'),greet=$o('.in-greet'),chips=$$o('.in-chip'),words=$$o('.in-w'),letters=$$o('.in-t span');
  const A_=(el,kf,o)=>el.animate(kf,Object.assign({fill:'both'},o));const anims=[];const an=(el,kf,o)=>{const a=A_(el,kf,o);anims.push(a);return a};
  // ---- Hồi 1 (0–900ms): nhật thực + logo lao tới rồi phanh gấp
  an(r1,[{transform:'translate(-50%,-50%) scale(.2) rotate(-120deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.06) rotate(10deg)',opacity:1,offset:.7},{transform:'translate(-50%,-50%) scale(1) rotate(0deg)',opacity:1}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)'});
  an(r2,[{transform:'translate(-50%,-50%) scale(.3) rotate(140deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1) rotate(0deg)',opacity:.9}],{duration:1000,easing:'cubic-bezier(.16,1,.3,1)',delay:60});
  an(logo,[{transform:'translate(-50%,-50%) scale(.35)',opacity:0},{transform:'translate(-50%,-50%) scale(1.08)',opacity:1,offset:.62},{transform:'translate(-50%,-50%) scale(.98)',offset:.82},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:950,easing:'cubic-bezier(.12,.9,.2,1)',delay:120});
  const fl=document.createElement('div');fl.className='in-flash';ov.querySelector('.in-st').prepend(fl);
  an(fl,[{opacity:0,transform:'translate(-50%,-50%) scale(.2)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:0,transform:'translate(-50%,-50%) scale(2.6)'}],{duration:1100,delay:180,easing:'cubic-bezier(.2,.8,.2,1)'});
  // ---- Hồi 2.1 (1000–1350): chữ nhấc lên lấy đà, rồi tan thành 7 sao chổi
  an(logo,[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-58%) scale(1.04)'}],{duration:320,delay:1000,easing:'cubic-bezier(.3,0,.2,1)',composite:'replace'});
  // ---- khóa vùng đích: đặt khung kính ở vị trí cuối (vô hình) để đo chỗ từng chữ trước khi sao chổi bay
  Object.assign(box.style,{left:'50%',top:'54%'});box.classList.add('measure');const tgt=words.map(w=>{const r=w.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});const boxR=box.getBoundingClientRect();box.classList.remove('measure');
  // vành trong biến thành khung kính (1350–1850)
  const rr=r1.getBoundingClientRect();
  an(r1,[{opacity:1},{opacity:0}],{duration:420,delay:1350,easing:'ease-in'});
  an(box,[{width:rr.width+'px',height:rr.height+'px',borderRadius:'50%',top:'44%',opacity:0,transform:'translate(-50%,-50%) rotate(0deg)'},{width:rr.width*1.15+'px',height:rr.height*.5+'px',borderRadius:'40%',top:'49%',opacity:.9,offset:.45},{width:boxR.width+'px',height:boxR.height+'px',borderRadius:'22px',top:'54%',opacity:1,transform:'translate(-50%,-50%)'}],{duration:620,delay:1300,easing:'cubic-bezier(.2,.9,.2,1)'});
  // sao chổi: gốc = vị trí các chữ trong tiêu đề
  const lr=letters.map(l=>l.getBoundingClientRect()),pick=i=>{const k=Math.round(i*(lr.length-1)/6),r=lr[k];return{x:r.left+r.width/2,y:r.top+r.height/2-H*.03}};
  const comets=IW.map((w,i)=>{const s=pick(i),e=tgt[i],side=i%2?1:-1,t0=1330+i*95,dur=820+((i*37)%5)*40;
    return{s,e,c:IN_COL[i],t0,dur,landed:false,c1:{x:s.x+side*W*(.62+.1*(i%3)),y:s.y-H*(.3+.06*(i%2))},c2:{x:e.x-side*W*(.55+.08*(i%3)),y:e.y-H*(.42+.06*((i+1)%3))}}});
  const bez=(c,t)=>{const u=1-t;return{x:u*u*u*c.s.x+3*u*u*t*c.c1.x+3*u*t*t*c.c2.x+t*t*t*c.e.x,y:u*u*u*c.s.y+3*u*u*t*c.c1.y+3*u*t*t*c.c2.y+t*t*t*c.e.y}};
  an($o('.in-t'),[{opacity:1},{opacity:0}],{duration:300,delay:1330,easing:'ease-in'});
  an($o('.in-logo img'),[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.6)'}],{duration:350,delay:1500,easing:'ease-in'});
  const sparks=[],waves=[];
  function spk(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y-r);cx.quadraticCurveTo(x,y,x+r,y);cx.quadraticCurveTo(x,y,x,y+r);cx.quadraticCurveTo(x,y,x-r,y);cx.quadraticCurveTo(x,y,x,y-r);cx.fill()}
  function heart(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y+r*.9);cx.bezierCurveTo(x-r*1.3,y,x-r*.7,y-r*1.1,x,y-r*.35);cx.bezierCurveTo(x+r*.7,y-r*1.1,x+r*1.3,y,x,y+r*.9);cx.fill()}
  const MB={};const body=c=>{if(MB[c])return MB[c];const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d');g.scale(2,2);g.shadowColor='rgba(120,70,140,.28)';g.shadowBlur=16;g.shadowOffsetY=6;g.fillStyle=c;g.beginPath();g.arc(32,32,17,0,6.283);g.fill();return MB[c]=k};
  function mochi(x,y,ang,v,c,tt){const R=17;cx.save();cx.translate(x,y);cx.globalAlpha=1;
    cx.save();cx.rotate(ang);cx.scale(1+.28*v,1-.2*v);cx.drawImage(body(c),-32,-32,64,64);cx.restore();
    cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.ellipse(-R*.38,-R*.45,R*.32,R*.2,-.5,0,6.283);cx.fill();
    const dx=Math.cos(ang)*2.5,dy=Math.sin(ang)*1.5,bl=(tt*1.7%3)<.12;cx.fillStyle=IN_INK;
    for(const s of [-1,1]){cx.beginPath();bl?cx.ellipse(dx+s*R*.36,dy+R*.05,2.6,.8,0,0,6.283):cx.ellipse(dx+s*R*.36,dy+R*.05,2.2,2.8,0,0,6.283);cx.fill()}
    cx.fillStyle='rgba(255,110,150,.55)';for(const s of [-1,1]){cx.beginPath();cx.ellipse(dx+s*R*.62,dy+R*.36,3,1.9,0,0,6.283);cx.fill()}
    cx.strokeStyle=IN_INK;cx.lineWidth=1.3;cx.lineCap='round';cx.beginPath();cx.arc(dx,dy+R*.28,2.4,.25,2.9);cx.stroke();cx.restore()}
  function land(i,c){c.landed=true;const w=words[i];
    w.animate([{opacity:0,transform:'scale(1.7)',color:c.c},{opacity:1,transform:'scale(1)',color:IN_INK}],{duration:520,easing:'cubic-bezier(.2,1.4,.4,1)',fill:'both'});
    box.animate([{transform:'translate(-50%,-50%) scale(1,1)'},{transform:'translate(-50%,-50%) scale(1.025,.9)'},{transform:'translate(-50%,-50%) scale(.99,1.035)'},{transform:'translate(-50%,-50%) scale(1,1)'}],{duration:380,easing:'ease-out',composite:'replace'});
    waves.push({x:c.e.x,y:c.e.y,t:performance.now(),c:c.c});for(let k=0;k<16;k++){const a=Math.random()*6.28,v=1.2+Math.random()*3;sparks.push({x:c.e.x,y:c.e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.4,l:1,c:c.c,h:k%3===0})}
    try{snd(i===6?'pop':'tap')}catch(e){}}
  // ---- Hồi 2.3 (2850–3500): lời chào trồi lên từ khung; vành ngoài vỡ thành các nút
  an(greet,[{opacity:0,transform:'translate(-50%,-50%) translateY(26px) scale(.96)',backgroundPosition:'100% 0'},{opacity:1,transform:'translate(-50%,-50%) translateY(0) scale(1)',backgroundPosition:'0% 0'}],{duration:700,delay:2850,easing:'cubic-bezier(.2,.9,.2,1)'});
  const r2r=r2.getBoundingClientRect(),R2={x:r2r.left+r2r.width/2,y:r2r.top+r2r.height/2,r:r2r.width/2};
  an(r2,[{opacity:.9,transform:'translate(-50%,-50%) scale(1) rotate(0deg)'},{opacity:0,transform:'translate(-50%,-50%) scale(1.25) rotate(-40deg)'}],{duration:520,delay:2950,easing:'ease-in'});
  const chipRects=chips.map(c=>c.getBoundingClientRect());
  chips.forEach((c,i)=>{const a=-Math.PI*.15+i*(Math.PI*1.3/4)+Math.PI*.0,px=R2.x+Math.cos(a)*R2.r,py=R2.y+Math.sin(a)*R2.r,f=chipRects[i];
    an(c,[{opacity:0,transform:`translate(${px-(f.left+f.width/2)}px,${py-(f.top+f.height/2)}px) scale(.3)`},{opacity:1,transform:`translate(${(px-(f.left+f.width/2))*.15}px,${(py-(f.top+f.height/2))*.15}px) scale(1.08)`,offset:.7},{opacity:1,transform:'translate(0,0) scale(1)'}],{duration:620,delay:3000+i*60,easing:'cubic-bezier(.2,1.2,.3,1)'})});
  // ---- Hồi 4 (3750–4600): khung kính → thẻ tổng chi, nút → thanh điều hướng, không gian tan
  const T_OUT=3750,T_END=4650;let outStarted=false,done=false;
  function morphOut(){if(outStarted)return;outStarted=true;document.body.classList.remove('intro-cv');const app=$('#app');
    an($o('.in-bg'),[{opacity:1},{opacity:0}],{duration:760,easing:'ease-in-out'});
    an(cv,[{opacity:1},{opacity:0}],{duration:600,easing:'ease-in'});
    if(app)app.animate([{transform:'scale(1.035)',opacity:.2},{transform:'scale(1)',opacity:1}],{duration:800,easing:'cubic-bezier(.2,.8,.2,1)'});
    const hero=document.body.classList.contains('gated')?null:document.querySelector('main .hero');const b=box.getBoundingClientRect();
    if(hero){const h=hero.getBoundingClientRect();an(box,[{transform:'translate(-50%,-50%)',width:b.width+'px',height:b.height+'px',borderRadius:'22px',opacity:1},{transform:`translate(-50%,-50%) translate(${h.left+h.width/2-(b.left+b.width/2)}px,${h.top+h.height/2-(b.top+b.height/2)}px)`,width:h.width+'px',height:h.height+'px',borderRadius:getComputedStyle(hero).borderRadius||'28px',opacity:0}],{duration:820,easing:'cubic-bezier(.65,0,.25,1)'});
      hero.animate([{opacity:0,transform:'scale(.96)'},{opacity:0,offset:.45},{opacity:1,transform:'scale(1)'}],{duration:900,easing:'cubic-bezier(.2,.9,.2,1)'})}
    else an(box,[{opacity:1},{opacity:0,transform:'translate(-50%,-50%) scale(.9)'}],{duration:500});
    an($o('.in-words'),[{opacity:1},{opacity:0}],{duration:260});
    an(greet,[{opacity:1},{opacity:0,transform:'translate(-50%,-50%) translateY(-30px)'}],{duration:420,easing:'ease-in'});
    chips.forEach((c,i)=>{const t=document.querySelector(IN_CHIPS[i][2]);const a=c.getBoundingClientRect();
      if(t&&t.offsetParent!==null){const r=t.getBoundingClientRect();an(c,[{transform:'none',opacity:1},{transform:`translate(${r.left+r.width/2-(a.left+a.width/2)}px,${r.top+r.height/2-(a.top+a.height/2)}px) scale(.25)`,opacity:0}],{duration:640,delay:i*45,easing:'cubic-bezier(.6,0,.3,1)'}).finished.then(()=>t.animate([{transform:'scale(1)',filter:'brightness(1)'},{transform:'scale(1.18)',filter:'brightness(1.4)'},{transform:'scale(1)',filter:'brightness(1)'}],{duration:380,easing:'cubic-bezier(.3,1.6,.5,1)'})).catch(()=>{})}
      else an(c,[{opacity:1},{opacity:0}],{duration:300})});
    setTimeout(finish,900)}
  function finish(){if(done)return;done=true;cancelAnimationFrame(raf);anims.forEach(a=>{try{a.cancel()}catch(e){}});ov.remove();document.body.classList.remove('intro-on','intro-cv');removeEventListener('resize',size)}
  function skip(){if(outStarted)return;anims.forEach(a=>{try{a.finish()}catch(e){}});comets.forEach((c,i)=>{if(!c.landed){c.landed=true;words[i].style.opacity=1}});t0-=Math.max(0,T_OUT-(performance.now()-t0));morphOut()}
  ov.addEventListener('pointerdown',skip);addEventListener('resize',size);
  // ---- vòng vẽ canvas: sao, sao chổi có đuôi, tia lửa, sóng xung kích
  let t0=performance.now(),raf=0;
  function frame(now){try{frame0(now)}catch(e){console.warn('intro',e);finish()}}
  function frame0(now){const t=now-t0;cx.clearRect(0,0,W,H);
    const fi=t<300?t/300:1;
    for(const b of bok){const y=b.y-t*.012*b.s*10%H,x=b.x+Math.sin(b.p+t/1400*b.s)*14;cx.globalAlpha=.32*fi;cx.fillStyle=b.c;cx.beginPath();cx.arc(x,(y+H)%H,b.r,0,6.283);cx.fill()}
    for(const s of stars){const a=Math.abs(Math.sin(s.p+t/1000*s.s));cx.globalAlpha=a*.9*fi;spk(s.x,s.y,s.r*(.6+.4*a),'#fff')}
    cx.globalAlpha=1;
    for(let i=0;i<comets.length;i++){const c=comets[i],p=(t-c.t0)/c.dur;if(p<0)continue;if(p>=1){if(!c.landed)land(i,c);continue}
      const e=ezIO(cl(p)),N=22;cx.lineCap='round';
      for(let k=N;k>=1;k--){const q=cl(e-k*.018),a=bez(c,q),f=1-k/N;cx.globalAlpha=f*.75;cx.fillStyle=c.c;cx.beginPath();cx.arc(a.x,a.y,1+f*5.5,0,6.283);cx.fill()}
      const h=bez(c,e),h2=bez(c,cl(e-.01));if(Math.random()<.45)trail.push({x:h.x+(Math.random()-.5)*10,y:h.y+(Math.random()-.5)*10,l:1,c:c.c,s:4+Math.random()*4,h:Math.random()<.55});
      mochi(h.x,h.y,Math.atan2(h.y-h2.y,h.x-h2.x),Math.min(1,Math.hypot(h.y-h2.y,h.x-h2.x)/14),c.c,now/1000+i)}
    for(let i=trail.length-1;i>=0;i--){const d=trail[i];d.l-=.03;d.y-=.35;if(d.l<=0){trail.splice(i,1);continue}cx.globalAlpha=d.l;d.h?heart(d.x,d.y,d.s*d.l+2,d.c):spk(d.x,d.y,d.s*d.l+1.5,d.c)}
    for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.x+=s.vx;s.y+=s.vy;s.vy+=.12;s.l-=.035;if(s.l<=0){sparks.splice(i,1);continue}cx.globalAlpha=s.l;s.h?heart(s.x,s.y,7*s.l+2,s.c):(cx.fillStyle=s.c,cx.beginPath(),cx.arc(s.x,s.y,2.4*s.l+.6,0,6.283),cx.fill())}
    for(let i=waves.length-1;i>=0;i--){const w=waves[i],k=Math.max(0,(now-w.t)/520);if(k>=1){waves.splice(i,1);continue}cx.globalAlpha=(1-k)*.7;cx.strokeStyle=w.c;cx.lineWidth=3*(1-k)+.5;cx.beginPath();cx.ellipse(w.x,w.y,10+ezOut(k)*95,5+ezOut(k)*34,0,0,6.283);cx.stroke()}
    cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
    if(t>=T_OUT)morphOut();if(t>T_END+400)return finish();raf=requestAnimationFrame(frame)}
  raf=requestAnimationFrame(frame)}
/* chạy khi mở app */
{const _st=start;start=function(){const r=_st.apply(this,arguments);try{if(introShould())introPlay()}catch(e){console.warn(e)}return r}}
Object.assign(A,{v5Intro(el){LS.set('ct_intro',el.dataset.k);refreshSheet()},v5IntroPlay(){closeSheet();setTimeout(introPlay,250)}});

/* ===== 35-polish.js ===== */
/* ===== v5: vi chuyển động (viên trượt thanh điều hướng, gợn khi chạm, số đếm lên, khối trồi so le) ===== */
const v5RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let v5PT='';
function v5Pill(instant){const nav=$('#nav');if(!nav)return;if(!instant&&v5PT===ui.tab&&nav.querySelector('.v5pill'))return;v5PT=ui.tab;let p=nav.querySelector('.v5pill');if(!p){p=document.createElement('i');p.className='v5pill';nav.prepend(p)}
  const on=nav.querySelector('button.on');if(!on){p.style.opacity=0;return}const nr=nav.getBoundingClientRect(),r=on.getBoundingClientRect();
  if(instant)p.style.transition='none';p.style.opacity=1;p.style.width=r.width+'px';p.style.transform=`translateX(${r.left-nr.left}px)`;if(instant){void p.offsetWidth;p.style.transition=''}}
/* số tiền trên thẻ tổng chi đếm lên từ giá trị cũ */
let v5Prev=null;
function v5Count(){const el=document.querySelector('main .hero .big.num');if(!el||v5RM())return;const txt=el.textContent,n=Number(txt.replace(/[^\d-]/g,''));if(!isFinite(n))return;
  const from=v5Prev==null?0:v5Prev;v5Prev=n;if(from===n)return;const suf=txt.replace(/^[-\d.\s]+/,''),t0=performance.now(),D=from===0?900:600;
  const step=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,4),v=Math.round(from+(n-from)*e);el.textContent=v.toLocaleString('vi-VN')+(suf?' '+suf.trim():'');if(k<1)requestAnimationFrame(step);else el.textContent=txt};requestAnimationFrame(step)}
/* vẽ lại: đổi tab thì cho các khối trồi lên so le */
let v5Tab='';
{const _r=render;render=function(){const changed=ui.tab!==v5Tab;const x=_r.apply(this,arguments);try{
  const m=document.querySelector('main.view');if(m&&changed&&!v5RM()){v5Tab=ui.tab;[...m.querySelectorAll('.secs>.sec, .secs>.card, main.view>.grp, main.view>.v5me, main.view>.v5sync, main.view>.v5demo, main.view>.card, main.view>button')].forEach((e,i)=>e.style.setProperty('--i',Math.min(i,10)));m.classList.add('v5in');clearTimeout(m._vt);m._vt=setTimeout(()=>m.classList.remove('v5in'),2700)}
  else v5Tab=ui.tab;
  requestAnimationFrame(()=>v5Pill(false));if(ui.tab==='home')v5Count();}catch(e){}return x}}
/* màn kéo lên: nội dung trồi so le khi mở */
{const _o=openSheet;openSheet=function(){const was=document.body.classList.contains('sh');const r=_o.apply(this,arguments);try{if(!v5RM()){const sb=$('#sheetBody');[...sb.children].forEach((e,i)=>e.style.setProperty('--i',Math.min(i,8)));const s=$('#sheet');s.classList.add('v5sh');clearTimeout(s._vt);s._vt=setTimeout(()=>s.classList.remove('v5sh'),900)}}catch(e){}return r}}
/* gợn sóng khi chạm */
document.addEventListener('pointerdown',e=>{if(v5RM())return;const b=e.target.closest&&e.target.closest('.btn,.row,nav button:not(.fab),.v5me,.v5sync');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,d=document.createElement('span');d.className='v5rip';d.style.width=d.style.height=s+'px';d.style.left=(e.clientX-r.left)+'px';d.style.top=(e.clientY-r.top)+'px';b.appendChild(d);setTimeout(()=>d.remove(),650)},true);
addEventListener('resize',()=>v5Pill(true));document.fonts&&document.fonts.ready.then(()=>v5Pill(true));

/* ===== 36-en-v5.js ===== */
/* ===== v5: tiếng Anh cho phần mới ===== */
Object.assign(EN,{'Tiền của cậu':'Your money','Trải nghiệm':'Experience','Dữ liệu & bảo mật':'Data & security','Giao diện':'Appearance','Khoá bằng mã PIN':'Lock with PIN','Hỏi mã mỗi khi mở app':'Ask for the PIN every time','Mở app không cần mã':'Open without a PIN',
 'Không dùng mã PIN':'Don’t use a PIN','Bật lại lúc nào cũng được trong Cài đặt':'You can turn it on anytime in Settings','Giữ mã cũ':'Keep current PIN','Tắt mã PIN?':'Turn off PIN?','Tắt PIN':'Turn off PIN','Đã tắt mã PIN':'PIN turned off',
 'Mở app sẽ không cần nhập mã nữa. Ai cầm máy cũng xem được sổ chi tiêu.':'The app will open without a PIN. Anyone holding your phone can see your spending.','Khoá ngay':'Lock now','Đổi mã PIN':'Change PIN','Trợ giúp & hướng dẫn':'Help & guide',
 'Lưu trên máy này':'Saved on this device','Chỉ trên máy':'This device only','Đã đồng bộ':'Synced','Chưa sao lưu':'Not backed up','ngày liên tiếp':'day streak','Hiệu ứng mở đầu':'Opening animation','Mỗi lần mở':'Every time','Mỗi ngày 1 lần':'Once a day',
 '▶ Xem lại hiệu ứng mở đầu':'▶ Replay opening animation','Icon trước chữ':'Icons before labels','Icon nhỏ cạnh tiêu đề mục':'Small icons next to section titles','Icon chuyển động':'Animated icons','Icon danh mục nhún nhảy nhẹ':'Category icons bounce gently',
 'Icon danh mục dễ thương':'Cute category icons','Đang dùng icon vẽ':'Using drawn icons','Đang dùng emoji':'Using emoji','Màu riêng':'Custom colors','Tuỳ chỉnh':'Custom','Ẩn/hiện, đổi thứ tự':'Show/hide, reorder','· tự động':'· auto','Cậu':'You',
 'Hiệu ứng & Nhạc nền':'Sound effects & music','Hiệu ứng âm thanh':'Sound effects','Phát âm thanh khi ghi chép, lưu, đồng bộ':'Play sounds when logging, saving, syncing','Kiểu âm thanh':'Sound style','Âm lượng hiệu ứng':'Effects volume','Âm lượng nhạc nền':'Music volume',
 'Tiền vào':'Money in','Ăn mừng':'Celebrate','Nhạc nền':'Background music','Tự phát khi mở app, tự tạm dừng khi ẩn app, nghe được khi không có mạng':'Plays when the app opens, pauses when hidden, works offline','Chọn bản nhạc nền':'Choose background music',
 'Phát lần lượt tất cả':'Play all in order','Tắt thì lặp lại bài đang chọn':'Off repeats the selected track','Kẹo ngọt':'Candy','Xu kim loại leng keng':'Jingling coins','Gõ gỗ & bong bóng':'Wood taps & bubbles','Chuông gió nhẹ nhàng':'Soft wind chimes','Bấm phím':'Key press',
 'Nhạc nền chỉ có ở bản web (GitHub Pages), bản Apps Script không chứa được file nhạc.':'Background music is only on the web version (GitHub Pages); the Apps Script version can’t hold music files.',
 'Trên iPhone, gạt nút im lặng là tắt hiệu ứng âm thanh; âm lượng nhạc nền theo nút bấm của máy. Android có thêm rung nhẹ khi lưu.':'On iPhone, the silent switch mutes sound effects; music follows the volume buttons. Android also vibrates lightly when saving.',
 'Xem chi tiết đồng bộ':'Sync details','Mở Trung tâm nhạc':'Open music center','Chạm để bỏ qua':'Tap to skip'});
ENRX.push([/^(.+) · Giáng sinh$/,(m,a)=>(EN[a]||a)+' · Christmas'],[/^(\d+) giao dịch · (.+)$/,'$1 transactions · $2']);

/* ===== 37-en-v6.js ===== */
/* ===== v6: tiếng Anh cho các phần mới ===== */
Object.assign(EN,{
 'Từng ngày':'Day by day','Thứ Hai':'Monday','Thứ Ba':'Tuesday','Thứ Tư':'Wednesday','Thứ Năm':'Thursday','Thứ Sáu':'Friday','Thứ Bảy':'Saturday','Chủ nhật':'Sunday','Hôm kia':'2 days ago','hôm nay':'today','hôm qua':'yesterday','hôm kia':'2 days ago',
 '＋ Thêm khoản cho ngày này':'＋ Add an entry for this day','Xem cả tháng':'Whole month','Chạm một tháng để xem từng ngày':'Tap a month to see it day by day','Không chi khoản nào':'Nothing spent','Tuần trước':'Last week','Lùi lại':'Back','Tiến tới':'Forward','Tháng này chưa có khoản nào.':'Nothing logged this month yet.','Tuần này chưa có khoản nào.':'Nothing logged this week yet.','Năm này chưa có khoản nào.':'Nothing logged this year yet.','Th':'Mo',
 'Lưu, nhập tiếp':'Save, add another','Hay ghi':'You often log','Lần trước':'Last time','Ghi chú':'Note','Hoặc là':'Or','giữ nguyên':'keep as is','Hoàn tác':'Undo','Chọn danh mục':'Pick a category','Thêm số tiền: 45k · 2 xị rưỡi · 3 củ 5':'Add an amount: 45k · 1tr2 · 250000','chạm +/− để đổi thu chi':'tap +/− to switch in/out','Xoá chữ':'Clear','Đổi thu chi':'Switch expense/income','Bỏ khoản này':'Skip this one','Lấy lại':'Bring back','Chưa chọn khoản nào':'Nothing selected','Chưa chọn khoản nào để lưu':'Nothing selected to save','Nhập số tiền trước':'Enter an amount first','Nhập nhanh':'Quick entry','Đã cập nhật ✓':'Updated ✓',
 'Vào app là lửa tự cháy, không cần ghi gì. Vắng vài hôm cũng không mất.':'Just open the app to keep it burning, no logging needed. A few days away won’t break it.','3 ngày đầu tiên':'First 3 days','Chuỗi 3 ngày vào app':'3-day app streak','Chuỗi 7 ngày vào app':'7-day app streak','Một tháng bên nhau':'A month together','Chuỗi 30 ngày vào app':'30-day app streak','Chuỗi 100 ngày vào app':'100-day app streak',
 'Hiệu ứng chuyển động':'Motion effects','Tự động':'Auto','Đầy đủ':'Full','Nhẹ':'Light','Chỉ giữ phần trang trí đứng yên, đỡ tốn pin nhất.':'Still decorations only, easiest on the battery.','Luôn chạy đủ tuyết rơi, đèn nháy, vật bay ngang.':'Always run falling snow, twinkling lights and fly-bys.','Máy đang hơi ì hoặc tiết kiệm pin nên em tạm giảm bớt.':'Your device is a bit slow or saving battery, so effects are reduced.','Máy đang chạy mượt nên bật đủ. Khi nào ì em tự giảm bớt.':'Running smoothly, so everything is on. It eases off by itself when things slow down.','Icon chớp mắt khi mở trang, nhún khi chạm':'Icons blink when a page opens and bounce when tapped','Viên đen ở đầu màn hình':'The black pill at the top of the screen','Đã bật Dynamic Island':'Dynamic Island on','Đã tắt Dynamic Island':'Dynamic Island off',
 'Bản dự phòng trên máy này':'Safety copies on this device','Mỗi ngày app tự cất một bản, giữ 10 ngày gần nhất. Lỡ tay xoá nhầm thì quay lại từ đây. Các bản này chỉ nằm trên máy.':'The app keeps one copy a day for the last 10 days. Go back to one if something gets deleted by mistake. They stay on this device only.','Mới nhất':'Latest','Đang tìm…':'Looking…','Chưa có bản nào. Ghi khoản đầu tiên là app bắt đầu cất.':'No copies yet. They start with your first entry.','Bản này bị hỏng, chọn bản khác nhé':'This copy is damaged, please pick another',
 'Âm thanh & nhạc nền':'Sound & background music','Bảng màu':'Colours','Sắp xếp trang chủ':'Arrange home','Xoá lịch sử trò chuyện':'Clear chat history','Trải nghiệm':'Experience','Tiền của cậu':'Your money','Dữ liệu & bảo mật':'Data & security','Bông Khôn':'Smart Bông',
 'Ngân sách hằng tháng':'Monthly budget','Budget hằng tháng':'Monthly budget','Gõ tắt được: 5tr, 800k. Để trống nếu không giới hạn.':'Shorthand works: 5tr, 800k. Leave empty for no limit.','Tổng chi mỗi tháng':'Total per month','💗 Tổng chi mỗi tháng':'💗 Total per month','Lưu ngân sách':'Save budget','Không giới hạn':'No limit','+ Thêm ví':'+ Add wallet','+ Thêm danh mục':'+ Add category','+ Thêm khoản định kỳ':'+ Add recurring item','Tự ghi mỗi tháng vào ngày đã chọn khi bạn mở app.':'Logged automatically each month on the chosen day when you open the app.','VD: Thư':'e.g. Thu','định kỳ':'recurring','tổng tháng':'monthly total',
 'Đã vượt ngân sách':'Over budget by','Các khoản sắp tới đã dùng hết phần ngân sách còn lại.':'Upcoming items already use up the rest of the budget.','Chưa có bản nhạc nền nào. Đặt file mp3 vào thư mục':'No background music yet. Put mp3 files in the folder','và liệt kê trong':'and list them in','(xem HUONG-DAN.md › Nhạc nền).':'(see HUONG-DAN.md › Nhạc nền).',
 'Tết ta':'Lunar New Year'});
ENRX.push(
 [/^🎉 Đã cập nhật v(\S+) “(.+)” · xem có gì mới trong Cài đặt$/,'🎉 Updated to v$1 · see what’s new in Settings'],
 [/^Chuỗi (\d+) ngày$/,'$1-day streak'],[/^🔥 chuỗi (\d+) ngày$/,'🔥 $1-day streak'],[/^(\d+) khoản$/,(m,a)=>a+(a==='1'?' entry':' entries')],[/^(\d+) ngày không chi$/,'$1 no-spend days'],[/^Xem thêm (\d+) ngày$/,'Show $1 more days'],[/^Lưu (\d+) khoản$/,'Save $1 entries'],[/^Em tách thành (\d+) khoản$/,'Split into $1 entries'],
 [/^📒 Ghi vào Sổ nợ: cậu nợ (.+)$/,'📒 Add to Debts: you owe $1'],[/^📒 Ghi vào Sổ nợ: (.+) nợ cậu$/,'📒 Add to Debts: $1 owes you'],
 [/^Vượt ngân sách: (.+)$/,(m,a)=>'Over budget: '+a.split(', ').map(x=>EN[x]||x).join(', ')],[/^≈ ([\d.,]+) (\S+ \S+) (\S+)$/,(m,a,b,c)=>'≈ '+a+' '+c],[/^có thể vượt (.+)$/,'may go over by $1'],[/^\. (\d+) ngày còn lại cậu tiêu nhẹ tay nha\.$/,'. $1 days left, go easy.'],
 [/^Quá hạn (\d+) ngày$/,'$1 days overdue'],[/^Hạn (\d+\/\d+)$/,'Due $1'],[/^Cho vay$/,'Lent'],[/^lãi (.+)$/,'interest $1'],[/^(\d+) hoá đơn$/,'$1 bills'],[/^(\d+) người$/,'$1 people'],[/^Ngày (\d+) hằng tháng$/,'Day $1 every month'],
 [/^No spending on (.+)$/,(m,a)=>EN[a]?'No spending on '+EN[a]:m],[/^(.+) còn (.+) sau khoản này$/,(m,a,b)=>(EN[a]||a)+' left: '+b+' after this'],[/^(\S+) (Tiền mặt|Thẻ ngân hàng|Ví điện tử)$/,(m,a,b)=>a+' '+({'Tiền mặt':'Cash','Thẻ ngân hàng':'Bank card','Ví điện tử':'E-wallet'})[b]],
 [/^” ([+−].+)$/,(m,a)=>'” '+(trS(a)||a)],[/^Theo thói quen: “$/,'From your habits: “']);
Object.assign(EN,{'Tháng này cậu giữ tiền giỏi ghê 💗':'You’re so good with money this month 💗','Em vui quá, cứ đà này nha!':'I’m so happy, keep it up!','Ví của cậu đang cười nè 🥰':'Your wallet is smiling 🥰','Đang ổn áp nè, giữ nhịp nha cậu!':'Looking good, keep this pace!','Mọi thứ trong tầm kiểm soát ✨':'Everything is under control ✨','Hơi nhanh tay rồi đó cậu ơi 🥺':'Spending a little fast there 🥺','Chậm lại xíu nha, sắp chạm ngân sách rồi':'Slow down a bit, the budget is close','Vượt ngân sách mất rồi… mình cùng tiết kiệm nha 😢':'We’re over budget… let’s save together 😢','Huhu ví mỏng quá, tuần này nhẹ tay nha cậu':'The wallet feels thin, go easy this week 🥺'});
/* v6.1: cảnh ở thẻ tổng chi */
Object.assign(EN,{'Ngày':'Date','Cảnh ở thẻ tổng chi':'Scene on the spending card','Theo giờ':'By time','Chiều':'Evening','Tối':'Night','Bốn Mùa':'Four Seasons','Mỗi mùa có một cảnh riêng ở thẻ tổng chi, tự đổi theo ngày, chiều, tối.':'Each season has its own scene on the spending card, changing with day, evening and night.',
 'Vườn nhà Bông':'Bông’s garden','Vườn nhà Bông, khung để trơn':'Bông’s garden, plain cards','Đình làng, mai vàng đào hồng, tối có pháo hoa':'Village temple, blossoms, fireworks at night','Cây trái tim, kem dâu chảy trên khung':'Heart tree, strawberry cream dripping on cards','Cổng hoa hồng, vườn tulip (8/3 · 20/10)':'Rose arch and tulips (8/3 · 20/10)',
 'Anh đào, cầu gỗ, thả diều, cỏ hoa trên khung':'Cherry trees, a wooden bridge, a kite, grass on cards','Biển xanh, dừa, ô che nắng, sóng vỗ trên khung':'Blue sea, palms, a parasol, waves on cards','Trăng tròn, đèn ông sao, bánh trung thu':'Full moon, star lanterns, mooncakes','Rừng lá đỏ, nhà gỗ bên hồ, lá phủ khung':'Red woods, a lakeside cabin, leaves on cards',
 'Lâu đài, bí ngô, slime chảy trên khung':'A castle, pumpkins, slime dripping on cards','Làng tuyết, nhà gỗ sáng đèn, tuyết phủ khung':'Snowy village, a warm cabin, snow on cards','Hồ băng, chim cánh cụt, tối có cực quang':'Frozen lake, penguins, northern lights at night'});

/* ===== 40-vietqr.js ===== */
/* ===== v7: QR nhận tiền =====
   Mã theo chuẩn VietQR (NAPAS 247): quét bằng app ngân hàng là hiện sẵn người nhận, số tiền, nội dung. Tạo ngay trên máy, không gọi mạng.
   Tài khoản nhận tiền nằm trong S.prefs › 'bank' = [{b: mã ngân hàng, a: số tài khoản, n: tên chủ}], đi theo sổ của cậu. */
const VQB='970436Vietcombank|970422MB Bank|970407Techcombank|970415VietinBank|970418BIDV|970405Agribank|970416ACB|970432VPBank|970423TPBank|970403Sacombank|970441VIB|970437HDBank|970443SHB|970448OCB|970426MSB|970431Eximbank|970440SeABank|970449LPBank|963388Timo|546034CAKE|546035Ubank|970454BVBank|970429SCB|970428Nam A Bank|970425ABBANK|970409Bac A Bank|970412PVcomBank|970419NCB|970452KienlongBank|970433VietBank|970427VietABank|970430PGBank|970438BaoViet Bank|970400SaigonBank|970446Co-opBank|970424Shinhan Bank|970414MBV|970444VCBNeo|970406Vikki Bank|668888KBank|422589CIMB|970457Woori Bank|970434Indovina Bank|970462Kookmin Bank Hà Nội|970463Kookmin Bank TP.HCM'.split('|').map(x=>[x.slice(0,6),x.slice(6)]);
const vqBank=b=>(VQB.find(x=>x[0]===b)||['',''])[1];
const vqAccs=()=>prefGet('bank',[]).filter(a=>a&&vqBank(a.b)&&a.a);
/* nội dung chuyển khoản: không dấu, tối đa 25 ký tự theo chuẩn, cắt ở ranh giới chữ */
const vqAscii=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
function vqMsg(s){s=vqAscii(s).replace(/[^A-Za-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();if(s.length>25){const c=s.slice(0,26),k=c.lastIndexOf(' ');s=(k>12?c.slice(0,k):s.slice(0,25)).trim()}return s}
function vqCrc(s){let c=0xffff;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let k=0;k<8;k++)c=c&0x8000?(c<<1^0x1021)&0xffff:c<<1&0xffff}return c.toString(16).toUpperCase().padStart(4,'0')}
function vqText({b,a,amt,msg}){const t=(id,v)=>id+pad(v.length)+v,m=Math.round(amt||0);
  const s=t('00','01')+t('01',m>0?'12':'11')+t('38',t('00','A000000727')+t('01',t('00',b)+t('01',a))+t('02','QRIBFTTA'))+t('53','704')+(m>0?t('54',String(m)):'')+t('58','VN')+(msg?t('62',t('08',msg)):'')+'6304';return s+vqCrc(s)}

/* ---- tạo mã QR (chế độ byte, mức sửa lỗi M, phiên bản 1–10 = tối đa 213 ký tự) ---- */
const qrMake=(()=>{const X=new Uint8Array(512),L=new Uint8Array(256);for(let i=0,x=1;i<255;i++){X[i]=X[i+255]=x;L[x]=i;x<<=1;if(x&256)x^=285}
  const T=[[10,1,16,0,0],[16,1,28,0,0],[26,1,44,0,0],[18,2,32,0,0],[24,2,43,0,0],[16,4,27,0,0],[18,4,31,0,0],[22,2,38,2,39],[22,3,36,2,37],[26,4,43,1,44]],AL=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
  const rs=(d,n)=>{let g=[1];for(let i=0;i<n;i++){const q=new Array(g.length+1).fill(0);g.forEach((c,j)=>{q[j]^=c;if(c)q[j+1]^=X[L[c]+i]});g=q}const r=d.concat(new Array(n).fill(0));for(let i=0;i<d.length;i++){const c=r[i];if(c)g.forEach((k,j)=>{if(k)r[i+j]^=X[L[k]+L[c]]})}return r.slice(d.length)};
  const MF=[(r,c)=>!((r+c)&1),r=>!(r&1),(r,c)=>c%3===0,(r,c)=>(r+c)%3===0,(r,c)=>!((r>>1)+Math.floor(c/3)&1),(r,c)=>r*c%2+r*c%3===0,(r,c)=>!((r*c%2+r*c%3)&1),(r,c)=>!(((r+c)%2+r*c%3)&1)];
  return str=>{const B=[...new TextEncoder().encode(str)];let v=0,cap=0;for(;v<10;v++){const[,b1,d1,b2,d2]=T[v];cap=b1*d1+b2*d2;if(B.length+2+(v>=9?1:0)<=cap)break}if(v>9)throw new Error('qrdai');
    const bits=[],put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>i&1)};put(4,4);put(B.length,v>=9?16:8);B.forEach(b=>put(b,8));put(0,Math.min(4,cap*8-bits.length));while(bits.length&7)bits.push(0);const D=[];for(let i=0;i<bits.length;i+=8)D.push(parseInt(bits.slice(i,i+8).join(''),2));for(let k=0;D.length<cap;k^=1)D.push(k?17:236);
    const[e,b1,d1,b2,d2]=T[v],bl=[];let p=0;for(let i=0;i<b1+b2;i++){const n=i<b1?d1:d2,d=D.slice(p,p+n);p+=n;bl.push([d,rs(d,e)])}const out=[];for(let i=0;i<Math.max(d1,d2);i++)bl.forEach(([d])=>{if(i<d.length)out.push(d[i])});for(let i=0;i<e;i++)bl.forEach(([,c])=>out.push(c[i]));
    const n=21+v*4,M=Array.from({length:n},()=>new Int8Array(n).fill(-1)),set=(r,c,x)=>{if(r>=0&&c>=0&&r<n&&c<n)M[r][c]=x};
    for(const[r0,c0]of[[0,0],[0,n-7],[n-7,0]])for(let r=-1;r<8;r++)for(let c=-1;c<8;c++)set(r0+r,c0+c,r>=0&&r<7&&c>=0&&c<7&&(r===0||r===6||c===0||c===6||r>1&&r<5&&c>1&&c<5)?1:0);
    for(const r of AL[v])for(const c of AL[v]){if(M[r][c]!==-1)continue;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)M[r+i][c+j]=Math.max(Math.abs(i),Math.abs(j))===1?0:1}
    for(let i=8;i<n-8;i++){const x=i&1?0:1;if(M[6][i]===-1)M[6][i]=x;if(M[i][6]===-1)M[i][6]=x}
    const F=Array.from({length:n},(_,r)=>Uint8Array.from(M[r],x=>x!==-1?1:0));for(let i=0;i<9;i++)F[8][i]=F[i][8]=1;for(let i=0;i<8;i++)F[8][n-1-i]=F[n-1-i][8]=1;if(v>=6)for(let i=0;i<6;i++)for(let j=0;j<3;j++)F[i][n-11+j]=F[n-11+j][i]=1;
    const seq=[];for(let c=n-1,up=true;c>0;c-=2,up=!up){if(c===6)c--;for(let k=0;k<n;k++){const r=up?n-1-k:k;for(const cc of[c,c-1])if(!F[r][cc])seq.push([r,cc])}}
    const ob=[];out.forEach(b=>{for(let i=7;i>=0;i--)ob.push(b>>i&1)});let best=null,bp=1e9;
    for(let m=0;m<8;m++){const Q=M.map(r=>Uint8Array.from(r,x=>x===1?1:0));seq.forEach(([r,c],i)=>{Q[r][c]=(ob[i]||0)^(MF[m](r,c)?1:0)});
      let f=m<<10;for(let i=14;i>=10;i--)if(f>>i&1)f^=0x537<<i-10;f=(m<<10|f)^0x5412;for(let i=0;i<15;i++){const b=f>>i&1;Q[i<6?i:i<8?i+1:n-15+i][8]=b;Q[8][i<8?n-1-i:i<9?7:14-i]=b}Q[n-8][8]=1;
      if(v>=6){let w=v+1<<12;for(let i=17;i>=12;i--)if(w>>i&1)w^=0x1f25<<i-12;w|=v+1<<12;for(let i=0;i<18;i++){const b=w>>i&1;Q[Math.floor(i/3)][n-11+i%3]=b;Q[n-11+i%3][Math.floor(i/3)]=b}}
      let s=0,dk=0;const line=g=>{for(let a=0;a<n;a++){let run=0,last=-1,h=0;for(let b=0;b<n;b++){const x=g(a,b);if(x===last)run++;else{run=1;last=x}if(run===5)s+=3;else if(run>5)s++;h=(h<<1|x)&2047;if(b>=10&&(h===1488||h===93))s+=40}}};line((a,b)=>Q[a][b]);line((a,b)=>Q[b][a]);
      for(let r=0;r<n;r++)for(let c=0;c<n;c++){dk+=Q[r][c];if(r&&c&&Q[r][c]===Q[r-1][c]&&Q[r][c]===Q[r][c-1]&&Q[r][c]===Q[r-1][c-1])s+=3}s+=Math.floor(Math.abs(dk*20-n*n*10)/(n*n))*10;if(s<bp){bp=s;best=Q}}
    return best}})();
function qrPath(m,o=4){let d='';m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]){let w=1;while(r[x+w])w++;d+=`M${x+o} ${y+o}h${w}v1h-${w}z`;x+=w}});return d}
const qrSvg=t=>{const m=qrMake(t),n=m.length+8;return `<svg class="vq-svg" viewBox="0 0 ${n} ${n}" role="img" aria-label="Mã QR nhận tiền" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${qrPath(m)}" fill="#1c1f45"/></svg>`};

/* ---- màn QR ---- */
const vqGroup=a=>/^\d{8,}$/.test(a)?a.replace(/(\d{4})(?=\d)/g,'$1 '):a;
const QRI='<svg class="qri" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/><path d="M8 8h3v3H8zM13.5 8H16v2.5M8 13.5h2.5V16M13.5 13.5H16V16h-2.5z"/></svg>';
function vqForm(a={}){return `<label class="f">Ngân hàng</label><select class="inp" id="vqB"><option value="">Chọn ngân hàng</option>${VQB.map(([b,n])=>`<option value="${b}" ${a.b===b?'selected':''} data-notr>${esc(n)}</option>`).join('')}</select>
  <label class="f">Số tài khoản</label><input class="inp num" id="vqA" value="${esc(a.a||'')}" maxlength="24" inputmode="text" autocomplete="off" autocapitalize="characters" placeholder="VD: 0123456789">
  <label class="f">Tên chủ tài khoản</label><input class="inp" id="vqN" value="${esc(a.n||'')}" maxlength="40" autocomplete="off" autocapitalize="characters" placeholder="VD: TRAN THI THU">`}
function vqRead(){const b=$('#vqB').value,a=$('#vqA').value.replace(/[\s.-]+/g,'').toUpperCase(),n=vqAscii($('#vqN').value).replace(/[^A-Za-z ]+/g,' ').replace(/\s+/g,' ').trim().toUpperCase();
  if(!b){toast('Chọn ngân hàng của cậu trước');return null}if(!/^[A-Z0-9]{4,19}$/.test(a)){toast('Số tài khoản chưa đúng');return null}return{b,a,n}}
function qrSheet(o={}){const x={amt:Math.max(0,Math.round(o.amt||0)),msg:vqMsg(o.msg||''),who:o.who||'',say:o.say||'',i:0};
  openSheet({title:'QR nhận tiền',x,html:()=>{const L=vqAccs();if(!L.length)return `<div class="vq-hi"><span>${bunnySVG('happy',season())}</span><p><b>Điền tài khoản một lần</b>Lần sau bấm là có mã, bạn bè quét khỏi phải gõ số tài khoản.</p></div>${vqForm()}<button class="btn" data-act="vqSave">Tạo mã QR</button><p class="note">Chỉ cần số tài khoản, app không hỏi mật khẩu hay mã OTP. Thông tin này nằm trong sổ của cậu, không gửi cho ai.</p>`;
      const a=L[Math.min(x.i,L.length-1)];
      return `${L.length>1?`<div class="chips vq-as">${L.map((c,i)=>`<button class="${c===a?'on':''}" data-act="vqPick" data-i="${i}" data-notr>${esc(vqBank(c.b))} ··${esc(c.a.slice(-4))}</button>`).join('')}</div>`:''}
      <div class="vq"><span class="vq-b" aria-hidden="true">${bunnySVG('happy',season())}</span><div id="vqC">${vqCard(x,a)}</div></div>
      <div class="two vq-in"><div><label class="f">Số tiền</label><input class="inp num" id="vqM" inputmode="decimal" value="${x.amt?x.amt.toLocaleString('vi-VN'):''}" placeholder="Để trống cũng được"></div><div><label class="f">Nội dung</label><input class="inp" id="vqT" maxlength="25" value="${esc(x.msg)}" placeholder="VD: An trua"></div></div>
      <div class="two"><button class="btn" data-act="vqShare">${navigator.canShare?'Gửi ảnh QR':'Tải ảnh QR'}</button><button class="btn ghost" data-act="vqCopy">Chép số tài khoản</button></div>
      <button class="vq-ed" data-act="vqAccs">Sửa hoặc thêm tài khoản</button>`},
    bind:()=>{const m=$('#vqM'),t=$('#vqT');if(!m)return;const up=()=>{const v=parseMoney(m.value);x.amt=isNaN(v)?0:Math.max(0,Math.round(v));x.msg=vqMsg(t.value);const L=vqAccs();$('#vqC').innerHTML=vqCard(x,L[Math.min(x.i,L.length-1)])};m.addEventListener('input',up);t.addEventListener('input',up)}})}
function vqCard(x,a){return `<div class="vq-q">${qrSvg(vqText({b:a.b,a:a.a,amt:x.amt,msg:x.msg}))}</div><div class="vq-a num">${x.amt?fmt(x.amt):'Người gửi tự nhập số tiền'}</div>${a.n?`<b class="vq-n" data-notr>${esc(a.n)}</b>`:''}<span class="vq-k" data-notr>${esc(vqBank(a.b))} · <span class="num">${esc(vqGroup(a.a))}</span></span>${x.msg?`<span class="vq-m">Nội dung: <b data-notr>${esc(x.msg)}</b></span>`:''}`}
function vqAccSheet(){openSheet({title:'Tài khoản nhận tiền',html:()=>`${vqAccs().map((a,i)=>`<div class="lrow vq-r"><i class="ri">🏦</i><span data-notr><b>${esc(vqBank(a.b))}</b><small class="num">${esc(vqGroup(a.a))}${a.n?' · '+esc(a.n):''}</small></span>${i?`<button class="ib" data-act="vqTop" data-i="${i}" aria-label="Đưa lên đầu">↑</button>`:''}<button class="ib" data-act="vqEdit" data-i="${i}" aria-label="Sửa">✎</button></div>`).join('')||empty('Chưa có tài khoản nào.')}<p class="note">Tài khoản đầu tiên được dùng khi tạo mã.</p><button class="btn ghost" data-act="vqEdit">+ Thêm tài khoản</button>`})}
function vqEditSheet(i){const a=i==null?null:vqAccs()[i];openSheet({title:a?'Sửa tài khoản':'Thêm tài khoản',i:a?i:null,html:()=>`${vqForm(a||{})}<button class="btn" data-act="vqSave">Lưu</button>${a?'<button class="btn red" data-act="vqDel">Xoá tài khoản này</button>':''}`})}
/* ảnh để gửi qua Zalo, Messenger: thẻ dọc 1080×1440 */
async function vqImage(x,a){try{await Promise.all([document.fonts.load('900 64px Nunito','0₫ẫ'),document.fonts.load('700 40px Nunito','ẫ')])}catch(e){}
  const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),cs=getComputedStyle(document.documentElement),col=(k,d)=>(cs.getPropertyValue(k)||'').trim()||d;
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,col('--g1','#9db8ff'));bg.addColorStop(1,col('--g2','#ff9dbd'));g.fillStyle=bg;g.fillRect(0,0,W,H);g.globalAlpha=.16;g.fillStyle='#fff';[[120,180,190],[980,120,150],[1010,1290,230],[70,1240,170]].forEach(([x0,y0,r])=>{g.beginPath();g.arc(x0,y0,r,0,7);g.fill()});g.globalAlpha=1;
  try{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(bunnySVG('happy',season()).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" '));await im.decode();g.drawImage(im,W/2-150,36,300,300)}catch(e){}
  g.fillStyle='#fff';g.shadowColor='rgba(60,50,120,.25)';g.shadowBlur=60;g.shadowOffsetY=22;g.beginPath();g.roundRect(90,262,900,1040,64);g.fill();g.shadowColor='transparent';
  const m=qrMake(vqText({b:a.b,a:a.a,amt:x.amt,msg:x.msg})),n=m.length+8,s=Math.floor(700/n),o=Math.round((W-n*s)/2),y0=292;g.fillStyle='#1c1f45';m.forEach((r,y)=>r.forEach((v,k)=>{if(v)g.fillRect(o+(k+4)*s,y0+(y+4)*s,s,s)}));
  const T=(t,y,f,cl,mx=820)=>{g.font=f+' Nunito, system-ui, sans-serif';g.fillStyle=cl;g.textAlign='center';let z=t;while(g.measureText(z).width>mx&&z.length>4)z=z.slice(0,-2)+'…';g.fillText(z,W/2,y)};let y=y0+n*s+44;
  T(x.amt?fmt(x.amt):TL('Người gửi tự nhập số tiền'),y,x.amt?'900 80px':'800 44px','#d4497a');y+=66;if(a.n){T(a.n,y,'900 42px','#2b2f57');y+=50}T(vqBank(a.b)+' · '+vqGroup(a.a),y,'700 36px','#5b618c');y+=50;if(x.msg)T(TL('Nội dung:')+' '+x.msg,y,'700 34px','#5b618c');
  T(TL('Quét bằng app ngân hàng để chuyển'),1372,'800 38px','#ffffff');return new Promise(r=>c.toBlob(r,'image/png'))}
const vqCur=()=>{const s=top();if(!s||!s.x)return null;const L=vqAccs();return{x:s.x,a:L[Math.min(s.x.i||0,L.length-1)]}};
async function shareImg(b,name,text){const f=new File([b],name,{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],...(text?{text}:{})});return true}}catch(e){if(e&&e.name==='AbortError')return true}
  const u=URL.createObjectURL(b);try{const l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();toast('Đang tải ảnh về máy…')}catch(e){}setTimeout(()=>URL.revokeObjectURL(u),30000);return false}
Object.assign(A,{
  qrOpen(){qrSheet()},
  qrDebt(el){const d=S.debts.find(x=>x.id===el.dataset.id);if(d)qrSheet({amt:remainOf(d),who:d.person,msg:d.person+' tra tien'})},
  qrOwe(el){const n=el.dataset.n;qrSheet({amt:+el.dataset.v||0,who:n,msg:n+' tra '+(el.dataset.m||'chia bill')})},
  vqPick(el){const s=top();s.x.i=+el.dataset.i;showSheet()},
  vqSave(){const a=vqRead();if(!a)return;const L=vqAccs(),s=top();if(s.i!=null)L[s.i]=a;else{const k=L.findIndex(c=>c.b===a.b&&c.a===a.a);k>=0?L[k]=a:L.push(a)}prefSet('bank',L);snd('save');if(s.title==='QR nhận tiền')showSheet();else popSheet();toast('Đã lưu tài khoản ✓')},
  vqAccs(){vqAccSheet()},vqEdit(el){vqEditSheet(el.dataset.i==null?null:+el.dataset.i)},
  vqTop(el){const L=vqAccs(),i=+el.dataset.i;L.unshift(L.splice(i,1)[0]);prefSet('bank',L);showSheet()},
  vqDel(){const s=top(),i=s.i;ask('Xoá tài khoản này khỏi app?','Xoá',()=>{const L=vqAccs();L.splice(i,1);prefSet('bank',L);stack.splice(-2,2);showSheet()})},
  vqCopy(){const c=vqCur();if(!c||!c.a)return;const ok=()=>toast('Đã chép '+vqGroup(c.a.a)+' ✓');try{navigator.clipboard.writeText(c.a.a).then(ok,()=>prompt('Chép thủ công:',c.a.a))}catch(e){prompt('Chép thủ công:',c.a.a)}},
  async vqShare(){const c=vqCur();if(!c||!c.a)return;try{const b=await vqImage(c.x,c.a);await shareImg(b,'qr-nhan-tien'+(c.x.who?'-'+vqMsg(c.x.who).toLowerCase().replace(/ /g,'-'):'')+'.png',c.x.say||(c.x.who&&c.x.amt?lang==='en'?`Hi ${c.x.who}, here’s the ${fmt(c.x.amt)}. Scan the code to pay 🐰`:`${c.x.who} ơi, khoản ${fmt(c.x.amt)} nè, quét mã là chuyển được nha 🐰`:''))}catch(e){toast('Chưa tạo được ảnh, thử lại nhé')}}});

/* ===== 41-so-mung.js ===== */
/* ===== v7: Sáu ô trong Tiện ích + Sổ mừng (lì xì, đám cưới, sinh nhật…) =====
   Mỗi dòng trong S.gifts: ai (person), chiều (in = người ta mừng cậu, out = cậu mừng người ta), dịp (occ), số tiền hoặc món quà, ngày. */
const TOOLS=[['debt','ledger','Sổ nợ'],['split','split','Chia bill'],['trip','suitcase','Chuyến đi'],['gift','lixi','Sổ mừng'],['goal','jar','Hũ'],['ch','trophy','Thử thách']];
function toolSub(k){
  if(k==='debt'){const o=S.debts.filter(d=>!d.closed),s=x=>o.filter(d=>d.dir===x).reduce((a,d)=>a+remainOf(d),0),i=s('in'),e=s('out');return i?['Được trả '+fmtS(i),'i']:e?['Cần trả '+fmtS(e),'e']:['Không nợ ai','']}
  if(k==='split'){const v=Object.values(meBal()).reduce((a,x)=>a+x,0);return v>0?['Được trả '+fmtS(v),'i']:v<0?['Cần trả '+fmtS(-v),'e']:[S.groups.length?'Sòng phẳng':'Tạo nhóm','']}
  if(k==='trip')return tripSub();
  if(k==='gift'){const t=tetInfo();if(t&&t.n>=0&&t.n<=60)return[t.n?`Tết còn ${t.n} ngày`:'Mùng 1 Tết','e'];const n=new Set(S.gifts.map(g=>gKey(g.person))).size;return[n?n+' người':'Lì xì, cưới…','']}
  if(k==='goal')return[S.goals.length?S.goals.length+' hũ':'Tạo hũ',''];
  const n=S.challenges.filter(c=>{try{return chInfo(c).st==='on'}catch(e){return false}}).length;return[n?n+' đang chạy':'Thử ngay','']}
function toolGrid(){return `<div class="tl" role="tablist" aria-label="Tiện ích">${TOOLS.map(([k,ic,t])=>{const[s,c]=toolSub(k);return `<button class="tl-b ${ui.dtab===k?'on':''}" role="tab" aria-selected="${ui.dtab===k}" data-act="dtab" data-t="${k}"><span class="tl-i">${KWI.kwSvg(ic,{spark:false})}</span><b>${t}</b><small class="${c}">${esc(s)}</small></button>`}).join('')}</div>`}
vDebt=function(){return `<div class="tl-top">${muCardHtml()}<button class="tl-qr" data-act="qrOpen">${QRI}<span>QR nhận tiền</span></button></div>${toolGrid()}<div class="tl-c">${({split:vSplit,goal:vGoals,ch:vChallenges,gift:vGifts,trip:vTrips}[ui.dtab]||vDebts)()}</div>`};

/* ---- dịp ---- */
const OCC=[['lixi','🧧','Lì xì'],['cuoi','💒','Đám cưới'],['sinhnhat','🎂','Sinh nhật'],['daythang','🍼','Đầy tháng'],['tangia','🏡','Tân gia'],['totnghiep','🎓','Tốt nghiệp'],['hieu','🕯️','Phúng viếng'],['khac','🎁','Dịp khác']];
const occOf=k=>OCC.find(o=>o[0]===k)||OCC[7];
const occAmt=k=>k==='lixi'?[10e3,20e3,50e3,100e3,200e3,500e3]:k==='cuoi'?[300e3,500e3,1e6,2e6]:[100e3,200e3,300e3,500e3,1e6];
const gKey=n=>deac(n).replace(/\s+/g,' ').trim();
const gSum=(L,d)=>L.reduce((s,g)=>s+(g.dir===d?g.amount:0),0);
const gWhat=g=>g.title||occOf(g.occ)[2];
const gW=g=>g.title?`<bdi data-notr>${esc(g.title)}</bdi>`:`<bdi>${TL(occOf(g.occ)[2])}</bdi>`;   // tên dịp do người dùng đặt thì không dịch
const gNote=g=>{const o=occOf(g.occ)[2].toLowerCase(),p=g.person,out=g.dir==='out';return g.occ==='lixi'?(out?'Lì xì '+p:p+' lì xì'):g.occ==='hieu'?(out?'Phúng viếng '+p:p+' phúng viếng'):g.occ==='khac'?(out?'Mừng '+p:p+' mừng'):out?`Mừng ${o} ${p}`:`${p} mừng ${o}`};
/* danh mục cho khoản ghi kèm vào sổ chi tiêu */
function gCat(g){const ty=g.dir==='out'?'expense':'income',L=cats(ty),c=L.find(c=>/qua|hieu|mung|le tet|bieu/.test(deac(c.name)));return(c||cat(brain(g.dir==='out'?'mừng cưới':'được lì xì',g.amount,ty).categoryId)||{}).id||(L.slice(-1)[0]||{}).id||''}
/* gộp theo người */
function gPeople(L){const M=new Map();for(const g of L){const k=gKey(g.person);let p=M.get(k);if(!p)M.set(k,p={k,name:g.person,L:[],in:0,out:0,last:''});p.L.push(g);p[g.dir]+=g.amount;if(g.date>=p.last){p.last=g.date;p.name=g.person}}
  for(const p of M.values()){p.L.sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:b.createdAt-a.createdAt);const li=p.L.find(g=>g.dir==='in'&&g.occ!=='lixi');p.owe=li&&!p.L.some(g=>g.dir==='out'&&g.occ!=='lixi'&&g.date>=li.date)?li:null}
  return[...M.values()].sort((a,b)=>a.last<b.last?1:a.last>b.last?-1:a.name.localeCompare(b.name,'vi'))}

/* ---- Tết ---- */
const canChi=y=>['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'][y%10]+' '+['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'][y%12];
function tetInfo(){const td=today(),y=+td.slice(0,4);for(const k of[y,y+1]){const d=TET[k];if(d&&addDays(d,20)>=td)return{y:k,d,n:daysTo(d)}}return null}
const tetL=y=>{const d=TET[y];if(!d)return[];const a=addDays(d,-25),b=addDays(d,25);return S.gifts.filter(g=>g.occ==='lixi'&&g.date>=a&&g.date<=b)};
const tetPlan=y=>{const m=prefGet('mung',{});return(m.p&&m.p[y])||null};
const tetArt=memoOnce(()=>`<svg viewBox="0 0 150 120" aria-hidden="true"><g transform="translate(94 66) rotate(14)"><rect x="-24" y="-34" width="48" height="66" rx="8" fill="#ffd86b"/><rect x="-24" y="-34" width="48" height="66" rx="8" fill="none" stroke="#fff" stroke-opacity=".5"/></g><g transform="translate(76 64) rotate(-8)"><rect x="-25" y="-35" width="50" height="70" rx="8" fill="#ff5966"/><path d="M-25 -24q25 22 50 0v-3a8 8 0 0 0-8-8h-34a8 8 0 0 0-8 8z" fill="#e63e50"/><circle cy="-11" r="8.5" fill="#ffd86b"/><path d="M-3.4 -14.4h6.8v6.8h-6.8z" fill="none" stroke="#c9821f" stroke-width="1.8"/><path d="M-15 14h30M-10 21h20" stroke="#ffd86b" stroke-width="2.6" stroke-linecap="round"/></g>${[[18,96,.95,0],[34,106,.7,30],[126,22,1.05,10],[138,40,.7,50],[112,12,.6,20]].map(([x,y,k,r])=>FLW(x,y,k,'#ffd24a','#e8702d',r)).join('')}</svg>`);
function memoOnce(f){let v;return()=>v||(v=f())}
function tetCard(){const t=tetInfo();if(!t||t.n>60)return '';const L=tetL(t.y),out=gSum(L,'out'),inn=gSum(L,'in'),P=tetPlan(t.y),q=P?P.reduce((s,r)=>s+r.c*r.v,0):0,pv=tetL(t.y-1),po=gSum(pv,'out');
  return `<div class="tet"><span class="tet-a">${tetArt()}</span><small>${canChi(t.y)} ${t.y}</small><h3>${t.n>0?`<b class="num">${t.n}</b> ngày nữa là Tết`:t.n===0?'Hôm nay mùng 1 Tết!':`Mùng ${1-t.n} Tết`}</h3>
  ${q?`<div class="tet-p"><span>Đã lì xì <b class="num">${fmtS(out)}</b> / ${fmtS(q)}</span><div class="track"><i style="width:${Math.min(100,out/q*100).toFixed(1)}%"></i></div></div>`:out||inn?`<p>Đã lì xì <b class="num">${fmtS(out)}</b>${inn?` · được lì xì <b class="num">${fmtS(inn)}</b>`:''}</p>`:`<p>${po?`Tết trước cậu lì xì ${fmtS(po)}. `:''}Tính trước cần bao nhiêu phong bao, đổi bao nhiêu tiền mới.</p>`}
  <div class="tet-b"><button data-act="tetPlan">${q?'Xem dự tính':'Tính tiền lì xì'}</button><button data-act="gAdd" data-o="lixi">＋ Ghi lì xì</button></div></div>`}
function tetSheet(){const t=tetInfo();if(!t)return;const x={y:t.y,R:(tetPlan(t.y)||[{n:'Các bé',c:10,v:50e3},{n:'Ông bà, ba mẹ',c:2,v:500e3}]).map(r=>({...r}))};
  const DN=[10e3,20e3,50e3,100e3,200e3,500e3],sum=()=>x.R.reduce((s,r)=>s+r.c*r.v,0),need=()=>{const m={};x.R.forEach(r=>{if(r.c>0)m[r.v]=(m[r.v]||0)+r.c});return Object.entries(m).sort((a,b)=>b[0]-a[0]).map(([v,c])=>`<span class="pill"><b class="num">${c}</b> tờ ${fmtS(+v)}</span>`).join('')},foot=()=>{$('#tpS').textContent=fmt(sum());$('#tpN').innerHTML=need()||'<span class="note">Chưa có gì để đổi</span>'};
  openSheet({title:'Lì xì Tết '+t.y,x,html:()=>`<p class="note" style="margin-top:0">Mỗi dòng là một nhóm người. Tổng ở dưới thành quỹ lì xì Tết này.</p>${x.R.map((r,i)=>`<div class="tp"><input class="inp" data-tp="n" data-i="${i}" value="${esc(r.n)}" maxlength="24" placeholder="VD: Các cháu" aria-label="Nhóm"><input class="inp num" data-tp="c" data-i="${i}" value="${r.c||''}" inputmode="numeric" maxlength="3" placeholder="0" aria-label="Số phong bao"><select class="inp" data-tp="v" data-i="${i}" aria-label="Mệnh giá">${DN.map(v=>`<option value="${v}" ${v===r.v?'selected':''}>${fmtS(v)}</option>`).join('')}</select><button class="ib" data-act="tpDel" data-i="${i}" aria-label="Bỏ dòng này">✕</button></div>`).join('')}
    <button class="btn ghost" data-act="tpAdd">+ Thêm nhóm</button><div class="tp-s"><span>Cần chuẩn bị</span><b class="num" id="tpS">${fmt(sum())}</b></div><div class="ct" style="margin-top:12px">Tiền mới cần đổi</div><div class="pills" id="tpN">${need()}</div><button class="btn" data-act="tpSave">Lưu dự tính</button>`,
    bind:()=>$$('[data-tp]').forEach(e=>e.addEventListener('input',()=>{const r=x.R[+e.dataset.i],k=e.dataset.tp;r[k]=k==='n'?e.value:Math.max(0,parseInt(e.value,10)||0);foot()}))})}

/* ---- trang Sổ mừng ---- */
function vGifts(){const f=ui.gf=ui.gf||{q:'',o:''},all=S.gifts,used=OCC.filter(o=>all.some(g=>g.occ===o[0]));
  if(!all.length)return tetCard()+`<div class="card g0"><span>${KWI.kwSvg('lixi')}</span><h3>Ai mừng cậu bao nhiêu, nhớ hết trong đây</h3><p class="note">Đám cưới, sinh nhật, lì xì, tân gia. Lần sau tới dịp của người ta, gõ tên là biết ngày trước họ mừng cậu bao nhiêu.</p><button class="btn" data-act="gAdd">Ghi khoản mừng đầu tiên</button></div>`;
  return `${tetCard()}<input class="inp srch" id="gq" type="search" placeholder="${noico?'':'🔎 '}Gõ tên, vd: Nam" value="${esc(f.q)}" aria-label="Tìm theo tên">
  ${used.length>1?`<div class="chips g-o"><button class="${f.o?'':'on'}" data-act="gOcc" data-o="">Tất cả</button>${used.map(o=>`<button class="${f.o===o[0]?'on':''}" data-act="gOcc" data-o="${o[0]}">${o[1]} ${o[2]}</button>`).join('')}</div>`:''}<div id="gL">${gList()}</div><button class="btn" data-act="gAdd">+ Ghi khoản mừng</button>`}
function gList(){const f=ui.gf||{q:'',o:''},q=gKey(f.q||''),L=S.gifts.filter(g=>(!f.o||g.occ===f.o)&&(!q||gKey(g.person+' '+g.title+' '+g.note).includes(q))),P=gPeople(L);
  return `<div class="dsum"><div class="ds in"><span>Người ta mừng cậu</span><b class="num">${fmt(gSum(L,'in'))}</b></div><div class="ds out"><span>Cậu mừng người ta</span><b class="num">${fmt(gSum(L,'out'))}</b></div></div>
  <div class="list">${P.length?P.map(p=>`<button class="drow" data-act="gPer" data-k="${esc(p.k)}">${avatar(p.name)}<div class="tm"><b data-notr>${esc(p.name)}</b><span>${occOf(p.L[0].occ)[1]} ${gW(p.L[0])} · ${fmtD(p.last)}</span>${p.owe?`<span class="due soon">${TL('Chưa mừng lại')}</span>`:''}</div><div class="r g-r">${p.in?`<b class="amt num inc">+${fmtS(p.in)}</b>`:''}${p.out?`<b class="amt num exp">−${fmtS(p.out)}</b>`:''}${!p.in&&!p.out?'<small>quà</small>':''}</div></button>`).join(''):empty(q?'Chưa có ai tên như vậy trong sổ.':'Chưa có khoản nào.')}</div>`}
function gPer(k){openSheet({title:'Sổ mừng',k,html:()=>{const p=gPeople(S.gifts).find(x=>x.k===k);if(!p)return empty('Chưa có khoản nào với người này.');const li=p.L.find(g=>g.dir==='in'&&g.occ!=='lixi')||p.L.find(g=>g.dir==='in');
  return `<div class="dhead">${avatar(p.name,64)}<h3 data-notr>${esc(p.name)}</h3></div><div class="dsum"><div class="ds in"><span>Mừng cậu</span><b class="num">${fmt(p.in)}</b></div><div class="ds out"><span>Cậu mừng lại</span><b class="num">${fmt(p.out)}</b></div></div>
  ${li?`<div class="g-tip"><span>${occOf(li.occ)[1]}</span><p>Lần gần nhất được mừng: <b>${gW(li)}</b>, ${fmtD(li.date)}, <b class="num">${li.amount?fmt(li.amount):esc(li.note||'quà')}</b>.${p.owe?' Cậu chưa mừng lại lần nào từ đó.':''}</p></div>`:''}
  <div class="ct" style="margin-top:14px">Từng lần</div><div class="list">${p.L.map(g=>`<button class="drow" data-act="gEdit" data-id="${esc(g.id)}"><span class="ge" style="font-size:20px">${occOf(g.occ)[1]}</span><div class="tm"><b>${gW(g)}</b><span>${TL(g.dir==='in'?'mừng cậu':'cậu mừng')} · ${fmtD(g.date)}${g.note?` · <bdi data-notr>${esc(g.note)}</bdi>`:''}</span></div><div class="r">${g.amount?`<b class="amt num ${g.dir==='in'?'inc':'exp'}">${g.dir==='in'?'+':'−'}${fmt(g.amount)}</b>`:'<small>quà</small>'}</div></button>`).join('')}</div>
  <button class="btn" data-act="gAdd" data-p="${esc(p.name)}">+ Ghi lần mừng</button>`}})}
/* ---- thêm, sửa ---- */
function giftEdit(g,pre={}){const has=g&&g.txId&&S.transactions.some(t=>t.id===g.txId),x=g?{...g,tx:!!has}:{id:null,person:'',dir:'out',occ:'cuoi',title:'',amount:0,date:today(),note:'',walletId:'',txId:'',tx:true,n:0,...pre};if(!x.walletId)x.walletId=defWal();
  openSheet({title:g?'Sửa khoản mừng':'Khoản mừng mới',x,html:()=>`<div class="seg ty"><button class="e ${x.dir==='out'?'on':''}" data-act="gDir" data-t="out">Tớ mừng người ta</button><button class="i ${x.dir==='in'?'on':''}" data-act="gDir" data-t="in">Người ta mừng tớ</button></div>
  <label class="f">Dịp gì</label><div class="g-oc">${OCC.map(o=>`<button class="${x.occ===o[0]?'on':''}" data-act="gO" data-o="${o[0]}"><i>${o[1]}</i>${o[2]}</button>`).join('')}</div>
  <label class="f">Tên người</label><input class="inp" id="gP" list="gpl" value="${esc(x.person)}" placeholder="VD: Nam, cô Lan, bé Na" maxlength="40" autocomplete="off"><datalist id="gpl">${people().map(n=>`<option value="${esc(n)}">`).join('')}</datalist><div id="gH"></div>
  <label class="f">Số tiền</label><input class="inp num" id="gA" inputmode="decimal" value="${x.amount?Math.round(x.amount).toLocaleString('vi-VN'):''}" placeholder="VD: 500k"><div class="chips g-am">${occAmt(x.occ).map(v=>`<button data-act="gAm" data-v="${v}">${fmtS(v)}</button>`).join('')}</div>
  <div class="two"><div><label class="f">Ngày</label><input class="inp" type="date" id="gD" value="${x.date}"></div><div><label class="f">Tên dịp</label><input class="inp" id="gT" value="${esc(x.title)}" maxlength="50" placeholder="VD: Cưới Nam và Hà"></div></div>
  <label class="f">Ghi chú</label><input class="inp" id="gN" value="${esc(x.note)}" maxlength="80" placeholder="VD: kèm nồi chiên không dầu">
  <div class="tog">Ghi luôn vào sổ chi tiêu<button class="${x.tx?'on':''}" data-act="gTx" aria-label="Bật/tắt"></button></div>${x.tx?`<select class="inp" id="gW" aria-label="Ví">${wals().map(w=>`<option value="${esc(w.id)}" ${x.walletId===w.id?'selected':''}>${esc(w.emoji+' '+w.name)}</option>`).join('')}</select>`:''}
  ${g?`<button class="btn red" data-act="gDel" data-id="${esc(g.id)}">Xoá khoản này</button>`:''}<div class="stick ${g?'':'sv2'}">${g?'':'<button class="btn ghost" data-act="gSave" data-m="1">Lưu, ghi tiếp</button>'}<button class="btn" data-act="gSave">${!g&&x.n?'Lưu và đóng':'Lưu'}</button></div>`,
  sync:()=>{x.person=$('#gP').value.replace(/\s+/g,' ').trim();const a=parseMoney($('#gA').value);x.amount=isNaN(a)?NaN:Math.round(a);x.date=$('#gD').value||today();x.title=$('#gT').value.trim();x.note=$('#gN').value.trim();const w=$('#gW');if(w)x.walletId=w.value},
  bind:()=>{const h=()=>{const k=gKey($('#gP').value),e=$('#gH');if(!e)return;const p=k&&gPeople(S.gifts.filter(y=>y.id!==x.id)).find(y=>y.k===k),l=p&&p.L.find(y=>y.dir==='in');e.innerHTML=l?`<div class="g-tip"><span>${occOf(l.occ)[1]}</span><p><b data-notr>${esc(p.name)}</b> từng mừng cậu <b class="num">${l.amount?fmt(l.amount):esc(l.note||'quà')}</b>, ${gW(l)}, ${fmtD(l.date)}</p>${l.amount&&x.dir==='out'&&!g?`<button data-act="gAm" data-v="${l.amount}">Mừng lại ${fmtS(l.amount)}</button>`:''}</div>`:''};$('#gP').addEventListener('input',h);h()}})}
function giftSave(x){const id=x.id||uid(),row={id,person:x.person,dir:x.dir,occ:x.occ,title:x.title,amount:x.amount||0,date:x.date,note:x.note,walletId:x.walletId,txId:'',createdAt:x.createdAt||Date.now()};
  batch(()=>{const old=x.txId?S.transactions.find(t=>t.id===x.txId):null;if(x.tx&&row.amount>0){row.txId=x.txId||'gift_'+id;const same=old&&(old.type==='expense')===(x.dir==='out');put('transactions',{id:row.txId,date:row.date,type:x.dir==='out'?'expense':'income',amount:row.amount,categoryId:same?old.categoryId:gCat(row),walletId:row.walletId,note:gNote(row),recurringId:'',receipt:old?old.receipt||'':'',createdAt:old?old.createdAt:Date.now()})}else if(old)drop('transactions',old.id);put('gifts',row)});return row}
/* sửa khoản ghi kèm ở Lịch sử thì Sổ mừng đổi theo */
{const _p=put;put=function(table,row){if(table==='transactions'&&row){const g=S.gifts.find(x=>x.txId===row.id),dir=row.type==='income'?'in':'out';if(g&&(g.amount!==row.amount||g.date!==row.date||g.dir!==dir))return batch(()=>{_p(table,row);_p('gifts',{...g,amount:row.amount,date:row.date,dir,walletId:row.walletId})})}return _p(table,row)}}
/* nhận ra câu gõ nhanh kiểu “mừng cưới Nam 500k”, “bà ngoại lì xì 200k” để gợi ý ghi vào Sổ mừng */
const GOCC=[['lixi',/li xi|mung tuoi/],['cuoi',/(?:dam |le )?cuoi|dam hoi|an hoi|dinh hon/],['sinhnhat',/sinh nhat/],['daythang',/day thang|thoi noi/],['tangia',/tan gia/],['totnghiep',/tot nghiep/],['hieu',/phung vieng|phung dieu|dam (?:ma|tang|hieu|gio)/]];
function giftOf(r){if(!r||!r.amount||!r.note)return null;const n=nfc(r.note).trim(),t=deac(n);if(/(?:^| )(?:mua|banh|tiec|vay|nhan|chup|anh|thiep|dat|thue|to chuc|trang tri|bao li xi|ao)(?: |$)/.test(t)&&!/^(?:di )?(?:mung|dam)/.test(t))return null;
  for(const[occ,re]of GOCC){const m=new RegExp('(?:^| )(?:'+re.source+')(?= |$)').exec(t);if(!m)continue;const pre=/^(.+?)\s+(?:mừng|tặng|gửi|đi|cho)\s*$/i.exec(n.slice(0,m.index)),by=pre&&!/^(?:di|gui|mung|tang|dua|cho|tien|qua)$/.test(deac(pre[1]))&&!n.slice(m.index+m[0].length).trim()?pre[1]:'';   // “cô Lan mừng cưới”: người ta mừng mình
    const out=!by&&r.type==='expense';let a=out?m.index+m[0].length:0,b=out?n.length:m.index,p=n.slice(a,b);
    p=out?p.replace(/^\s*(?:cho|tặng|của|nhà|con)\s+/i,''):p.replace(/^\s*(?:được|nhận|tiền)\s+/i,'').replace(/\s*(?:gửi|cho|mừng|tặng|chuyển|đi)+\s*$/i,'');if(out&&!p.trim())p=n.slice(0,m.index).replace(/^\s*(?:đi|mừng|gửi|đưa|tiền|quà|phong bì|cho)(?:\s+(?:mừng|tiền|cho))*\s*/i,'');
    p=p.replace(/[^\p{L}\s.'’-]/gu,' ').replace(/\s+/g,' ').trim();if(p.split(' ').length>5)p='';return{occ,dir:out?'out':'in',person:p?capFirst(p):''}}return null}
Object.assign(A,{
  gOcc(el){ui.gf.o=el.dataset.o;render()},gPer(el){gPer(el.dataset.k)},
  gAdd(el){const d=el.dataset,l=S.gifts.slice().sort((a,b)=>b.createdAt-a.createdAt)[0];giftEdit(null,{...(d.p?{person:d.p}:{}),occ:d.o||(l&&Date.now()-l.createdAt<36e5?l.occ:tetInfo()&&Math.abs(tetInfo().n)<=6?'lixi':'cuoi')})},
  gEdit(el){const g=S.gifts.find(x=>x.id===el.dataset.id);if(g)giftEdit(g)},
  gDir(el){const s=top();s.sync();s.x.dir=el.dataset.t;showSheet()},gO(el){const s=top();s.sync();s.x.occ=el.dataset.o;const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y},gTx(){const s=top();s.sync();s.x.tx=!s.x.tx;const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y},
  gAm(el){const i=$('#gA');i.value=(+el.dataset.v).toLocaleString('vi-VN');i.dispatchEvent(new Event('input',{bubbles:true}));snd('tap')},
  gSave(el){const s=top();s.sync();const x=s.x;if(!x.person)return toast('Nhập tên người');if(isNaN(x.amount))return toast('Số tiền chưa đúng, thử dạng 500k');if(!(x.amount>0)&&!x.note)return toast('Nhập số tiền, hoặc ghi món quà vào ghi chú');
    const r=giftSave(x);snd(r.dir==='in'?'income':'save');if(el.dataset.m){Object.assign(x,{person:'',amount:0,title:x.occ==='lixi'?'':x.title,note:'',n:x.n+1});showSheet();render();toast(`Đã ghi ${r.person} ✓`);const p=$('#gP');if(p)p.focus({preventScroll:true});return}
    popSheet();render();toast('Đã lưu vào Sổ mừng 🧧')},
  gDel(el){const g=S.gifts.find(x=>x.id===el.dataset.id);if(!g)return;const t=g.txId&&S.transactions.some(y=>y.id===g.txId);ask(`Xoá khoản mừng của <b>${esc(g.person)}</b>?${t?'<br><small>Khoản ghi kèm trong sổ chi tiêu cũng bị xoá.</small>':''}`,'Xoá',()=>{batch(()=>{if(t)drop('transactions',g.txId);drop('gifts',g.id)});stack.splice(-2,2);showSheet();render();toast('Đã xoá')})},
  tetPlan:tetSheet,tpAdd(){const s=top();s.x.R.push({n:'',c:0,v:50e3});showSheet()},tpDel(el){const s=top();s.x.R.splice(+el.dataset.i,1);showSheet()},
  tpSave(){const s=top(),m=prefGet('mung',{});m.p={...(m.p||{}),[s.x.y]:s.x.R.filter(r=>r.c>0).map(r=>({n:r.n.trim(),c:r.c,v:r.v}))};prefSet('mung',m);popSheet();render();toast('Đã lưu dự tính lì xì ✓')},
  qGift(){const r=F.q,g=giftOf(r);if(!g)return;const d={...g,amount:+F.amt||r.amount,date:F.date,walletId:F.wal,tx:true};closeSheet();giftEdit(null,d)}});
document.addEventListener('input',e=>{if(e.target.id==='gq'){ui.gf.q=e.target.value;const l=$('#gL');if(l)l.innerHTML=gList()}});

/* ===== 42-chuyen-di.js ===== */
/* ===== v7: Chuyến đi =====
   S.trips: tên, ngày đi, ngày về, ngân sách. Khoản chi ghi trong mấy ngày đó tự gom vào (trừ khoản định kỳ); ex = khoản bỏ ra, inc = khoản gom thêm (vé, phòng đặt trước).
   Đi cùng bạn: mỗi chuyến có một nhóm riêng trong Chia bill (groupId), chốt tiền bằng số lần chuyển ít nhất. */
const TKIND=[['bien','🏖️','Biển'],['nui','⛰️','Núi'],['pho','🏙️','Thành phố'],['que','🌾','Về quê'],['xa','✈️','Đi xa']];
const tKind=k=>TKIND.find(x=>x[0]===k)||TKIND[1];
/* đoán kiểu chuyến theo tên để chọn sẵn ảnh bìa */
const tGuess=n=>{const t=deac(n);return/bien|vung tau|nha trang|phu quoc|da nang|quy nhon|phan thiet|mui ne|ha long|con dao|cat ba|sam son|phu yen|ly son|hoi an|co to|cam ranh|lagi|cu lao|phu quy|ho tram|long hai|ho coc|binh ba|nam du|hon son|ha tien/.test(t)?'bien':/da lat|sa ?pa|ha giang|tam dao|moc chau|mai chau|ba na|cao bang|ta xua|mang den|nui|rung|trek|camp|cam trai/.test(t)?'nui':/que|mien tay|can tho|ben tre|an giang|ca mau|soc trang|my tho|\bnoi\b|\bngoai\b/.test(t)&&!/ha noi/.test(t)?'que':/thai lan|bangkok|nhat|tokyo|osaka|han quoc|seoul|singapore|dai loan|dai bac|bali|malaysia|trung quoc|hong ?kong|chau au|paris|\buc\b|\bmy\b(?! tho)|campuchia|(?<!cu )\blao\b/.test(t)?'xa':/ha noi|sai gon|ho chi minh|hue|thanh pho|tphcm|hcm/.test(t)?'pho':''};

/* ---- ảnh bìa vẽ sẵn, khung 360×160, chữ nằm góc trên trái ---- */
const VALI=(x,y,k,c='#ff9d5c')=>AT(x,y,k,`${SHD(15,2.4)}<path d="M-5 -27v-5a2.4 2.4 0 0 1 2.4-2.4h5.2A2.4 2.4 0 0 1 5 -32v5" fill="none" stroke="#7a5240" stroke-width="2.2"/><rect x="-14" y="-27" width="28" height="25" rx="4.6" fill="${c}"/><path d="M-8.5 -27v25M8.5 -27v25" stroke="#c9713c" stroke-width="2.6"/><rect x="-11.5" y="-24.5" width="7" height="2.4" rx="1.2" fill="#fff" opacity=".55"/><circle cx="-8" cy="-1" r="1.9" fill="#5a3b30"/><circle cx="8" cy="-1" r="1.9" fill="#5a3b30"/>`);
const TBONG=(x,y,k,f='')=>BONG(x,y,k,'','happy')+f;
const TART={
 bien:()=>[['#8fdcff','#cdf1ff','#fff3d2'],SUN(292,34,15)+CLOUD(214,40,.7)+CLOUD(334,66,.55)+`<rect y="92" width="360" height="40" fill="url(#ts)"/><path d="M0 98q12 -4 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/><path d="M20 110q10 -3 20 0t20 0M210 108q10 -3 20 0t20 0 20 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5"/>`
  +AT(196,102,.8,`<path d="M-16 0H18L12 8H-10Z" fill="#fff"/><path d="M-16 0H18l-1.6 2.4H-14.4Z" fill="#ff7f8f"/><path d="M1 -2V-34L-14 -5Z" fill="#fff"/><path d="M4 -2V-28L16 -5Z" fill="#ffd66b"/>`)+HILL([[-4,132],[60,121],[150,126],[240,120],[364,129]],'url(#tc)','#fff7df')+PALM(330,140,1.12,-1)+PALM(304,143,.78)
  +AT(238,142,.92,`${SHD(24,3)}<path d="M0 0V-44" stroke="#b98a5e" stroke-width="2.6"/><path d="M-30 -36Q-20 -60 0 -60T30 -36Q22 -41 15 -36Q8 -41 0 -36Q-8 -41 -15 -36Q-22 -41 -30 -36Z" fill="#ff7f8f"/><path d="M-15 -36Q-12 -54 0 -60Q12 -54 15 -36Q8 -41 0 -36Q-8 -41 -15 -36Z" fill="#fff"/>`)+TBONG(206,150,.48)+VALI(180,151,.8)+AT(268,151,.7,'<path d="M0 -8l2.6 5.2 5.8.8-4.2 4 1 5.8L0 5.2l-5.2 2.6 1-5.8-4.2-4 5.8-.8z" fill="#ff9d5c"/>'),LG('ts',['#4fc3e8','#7fdcef','#b8f0ee'])+LG('tc',['#ffe9b8','#ffd992','#f6c983'])+LG('plt',['#c98f5a','#a86f40'])],
 nui:()=>[['#bfe0ff','#e4f2ff','#fff0dc'],SUN(300,30,13,'#fff6cf')+CLOUD(236,34,.6)+MOUNT([[-4,112],[50,70],[92,98],[150,54],[204,94],[256,60],[306,96],[364,72]],'#a9c3ea')+MOUNT([[-4,120],[70,88],[128,112],[196,80],[262,110],[320,84],[364,106]],'#8fb2df')+'<path d="M-10 112Q60 100 130 110T270 106T370 112V122H-10Z" fill="#fff" opacity=".55"/>'+FOREST(122,'#7fb59a',5,30,20)
  +HILL([[-4,124],[80,114],[170,124],[270,113],[364,122]],'url(#h1)','#d8f5c0')+FIR(196,126,40,{snow:0})+FIR(336,126,62,{snow:0})+FIR(312,130,44,{snow:0})+CABIN(268,130,.7,{snow:0,roof:'#e0695f'})+HILL([[-4,138],[90,130],[190,139],[290,131],[364,137]],'url(#h2)','#c9efb0')+FIR(352,146,56,{snow:0})
  +[[150,146],[164,150],[176,145],[296,148],[310,144],[324,150],[136,151]].map(([x,y],i)=>FLW(x,y,.46+i%3*.08,['#ff9dc0','#ffd24a','#c9a6ff'][i%3],i%3===1?'#e8702d':'#ffd24a',i*25)).join('')+TBONG(222,152,.5)+VALI(250,152,.8,'#6fb4ff'),CABDEF+LG('h1',['#bfe8a0','#94d08a'])+LG('h2',['#a5dc8c','#74bf7c'])],
 pho:()=>{const r=X5RND(11),B=(x,w,h,c,l)=>{let s=`<rect x="${x}" y="${134-h}" width="${w}" height="${h}" rx="2.4" fill="${c}"/>`;for(let y=134-h+6;y<126;y+=9)for(let a=x+4;a<x+w-5;a+=7.4)s+=`<rect x="${N1(a)}" y="${N1(y)}" width="4" height="5" rx=".8" fill="${r()>.42?l:'#fff'}" opacity="${r()>.42?.95:.35}"/>`;return s};
  return[['#c4d4ff','#ffdfe9','#fff2d8'],SUN(306,40,14,'#fff0c0','#ffb98a')+CLOUD(230,30,.62)+CLOUD(330,72,.45)+[[4,26,40],[34,22,58],[60,30,34],[150,24,50],[178,30,72],[212,22,46],[238,30,64],[272,24,84],[300,28,52],[332,30,70]].map(([x,w,h])=>`<rect x="${x}" y="${134-h}" width="${w}" height="${h}" rx="2" fill="#b7b9ea" opacity=".75"/>`).join('')
   +B(166,30,56,'#8ea6f0','#ffe28a')+B(200,34,82,'#7c8fe6','#ffe9a8')+`<path d="M215 52l2-12 2 12z" fill="#7c8fe6"/>`+B(238,28,48,'#ff9db8','#fff0b0')+B(270,34,70,'#9a86e0','#ffe28a')+B(308,26,44,'#ffb98a','#fff3c4')+B(336,30,62,'#8ea6f0','#ffe9a8')+'<rect y="132" width="360" height="30" fill="url(#rd)"/><rect y="132" width="360" height="4" fill="#fff" opacity=".45"/>'+[10,62,114,166,218,270,322].map(x=>`<rect x="${x}" y="147" width="26" height="2.6" rx="1.3" fill="#fff" opacity=".8"/>`).join('')
   +AT(322,142,.86,`${SHD(26,3)}<path d="M-25 -4v-9q0-4 4-5l7-1q3-10 9-10H6q6 0 10 10l6 1.4q3.6 1 3.6 5V-4Z" fill="#ff7f8f"/><path d="M-12 -19.4q2.6-7 7-7h3v7.4zM.6 -26.4H5q4 0 7.4 7.4H.6z" fill="#dff1ff"/><circle cx="-14" cy="-4" r="5" fill="#3b3560"/><circle cx="-14" cy="-4" r="2" fill="#fff"/><circle cx="14" cy="-4" r="5" fill="#3b3560"/><circle cx="14" cy="-4" r="2" fill="#fff"/>`)+TBONG(200,152,.5)+VALI(228,152,.8,'#ffc34d'),LG('rd',['#a7a3d6','#8f8bc4'])]},
 que:()=>[['#bfe9ff','#e6f7ff','#fff5cf'],SUN(296,32,14)+CLOUD(220,30,.66)+CLOUD(342,60,.5)+HILL([[-4,104],[90,94],[190,103],[290,92],[364,100]],'#b9e3b4')+`<path d="M-4 106H364V160H-4Z" fill="url(#q1)"/>${[112,119,127,136].map((y,i)=>`<path d="M-4 ${y}Q90 ${y-3} 180 ${y}T364 ${y}" stroke="${i%2?'#a9d666':'#ffe58a'}" stroke-width="${2+i*.8}" fill="none" opacity=".85"/>`).join('')}`
  +AT(262,122,.8,`${SHD(38,4)}<rect x="-30" y="-27" width="60" height="27" rx="1.5" fill="#fff2d6"/><path d="M-39 -25L-24 -46H24L39 -25Z" fill="#e0695f"/><path d="M-34 -31H34M-29 -38H29" stroke="#c4524c" stroke-width="1.4"/><rect x="-7" y="-19" width="14" height="19" rx="1.4" fill="#8c5238"/>${[-23,13].map(x=>`<rect x="${x}" y="-18" width="10" height="10" rx="1" fill="#8fd0ff" stroke="#8c5238" stroke-width="1.4"/>`).join('')}`)+PALM(306,126,.84,-1)+PALM(224,124,.58)
  +AT(182,44,.9,`<path d="M0 -15L11 0L0 17L-11 0Z" fill="#ff7f8f"/><path d="M0 -15V17M-11 0H11" stroke="#fff" stroke-width="1.4"/><path d="M0 17q-5 7 0 13t-1 13" stroke="#ff9d5c" stroke-width="1.6" fill="none"/>`)+'<path d="M182 60Q204 104 218 124" stroke="#8a8fb8" stroke-width=".8" fill="none"/>'
  +HILL([[-4,146],[120,139],[230,147],[364,141]],'url(#q2)','#d8f2a0')+[0,1,2,3,4,5,6,7,8].map(i=>{const x=296+i*7.4;return `<path d="M${x} 153q-1 -12 3 -19" stroke="#8fbf4d" stroke-width="1.6" fill="none"/><path d="M${x+3} 134q4 1 4 6M${x+2} 138q-4 1 -4 5" stroke="#f2b93b" stroke-width="2.4" stroke-linecap="round" fill="none"/>`}).join('')+TBONG(214,152,.5)+VALI(186,152,.8,'#5fbd93'),LG('q1',['#cfe88a','#9fd06a'])+LG('q2',['#b7dc6e','#86bf5a'])+LG('plt',['#c98f5a','#a86f40'])],
 xa:()=>[['#9fd0ff','#d3e8ff','#ffe6f0'],SUN(316,30,13)+CLOUD(222,64,.7)+CLOUD(330,82,.62)+CLOUD(286,112,1.1)+CLOUD(168,118,1.2)+CLOUD(350,134,1.4)+CLOUD(230,146,1.5)+CLOUD(90,146,1.3,'#fff',.8)
  +'<path d="M20 150Q120 120 196 84" stroke="#fff" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>'+AT(256,66,1.18,`<g transform="rotate(-14)"><path d="M-8 -5L-26 -30h9L12 -6z" fill="#8fb6ff"/><path d="M-50 -4L-58 -22h9L-34 -5z" fill="#8fb6ff"/><path d="M-56 0c0-5 4-7 9-7H20c16 0 28 5 30 9-2 5-14 9-30 9h-62c-8 0-14-5-14-11z" fill="#fff"/><path d="M-56 0c0 6 6 11 14 11h62c16 0 28-4 30-9-24 5-80 5-106-2z" fill="#dbe7ff"/><path d="M-6 5L-24 32h9L14 6z" fill="#a9c6ff"/>${[-30,-20,-10,0,10,20].map(x=>`<circle cx="${x}" cy="-1" r="2.5" fill="#6f9df0"/>`).join('')}<path d="M36 -3q6 .6 10 3.6l-10 .8z" fill="#6f9df0"/><path d="M-44 -7h14" stroke="#ff9dbd" stroke-width="2.6"/></g>`)+TBONG(172,150,.5)+VALI(200,151,.82,'#ff7f9e'),'']};
const tArt=(()=>{const M={};return k=>{if(!TART[k])k='nui';if(M[k])return M[k];const[sk,b,df]=TART[k]();return M[k]='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice"><defs>${LG('sk',sk)}${df||''}</defs><rect width="360" height="160" fill="url(#sk)"/>${b}</svg>`)}})();

/* ---- tính toán ---- */
const tripHas=(t,x)=>x.type==='expense'&&(t.inc.includes(x.id)||x.date>=t.from&&x.date<=t.to&&!x.recurringId&&!t.ex.includes(x.id));
const tripTx=t=>S.transactions.filter(x=>tripHas(t,x));
const tripAt=d=>S.trips.filter(t=>t.from<=d&&d<=t.to).sort((a,b)=>b.createdAt-a.createdAt)[0]||null;
const tDays=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5)+1;
function tripInfo(t){return memo('trip:'+t.id,()=>{const L=tripTx(t).sort(byTime),td=today(),days=tDays(t.from,t.to),sp=L.reduce((s,x)=>s+x.amount,0),st=td<t.from?'before':td>t.to?'after':'on',day=st==='on'?tDays(t.from,td):st==='after'?days:0,left=st==='on'?days-day+1:st==='before'?days:0;
  const pre=L.filter(x=>x.date<t.from).reduce((s,x)=>s+x.amount,0),rest=t.budget-sp;return{L,days,sp,st,day,left,pre,rest,allow:t.budget&&left?Math.max(0,rest)/left:0,avg:(sp-pre)/Math.max(1,st==='on'?day:days)}})}
const tripSort=()=>S.trips.slice().sort((a,b)=>{const td=today(),o=t=>t.from<=td&&td<=t.to?0:t.from>td?1:2;return o(a)-o(b)||(o(a)===1?(a.from<b.from?-1:1):(a.from<b.from?1:-1))});
const tripWhen=t=>dmy(t.from)+(t.to!==t.from?' – '+dmy(t.to):'')+(t.to.slice(0,4)!==today().slice(0,4)?'/'+t.to.slice(0,4):'');
function tripSay(t,I){if(I.st==='before'){const n=daysTo(t.from);return n===1?'Mai đi rồi!':`Còn ${n} ngày nữa đi`}if(I.st==='on')return I.days>1?`Ngày ${I.day}/${I.days}`:'Hôm nay';return `${I.days} ngày · ${tripWhen(t)}`}
function tripSub(){const t=tripSort()[0];if(!t)return['Tạo chuyến',''];const I=tripInfo(t);return I.st==='after'?[S.trips.length+' chuyến','']:[I.st==='on'?tripSay(t,I):daysTo(t.from)===1?'Mai đi':`Còn ${daysTo(t.from)} ngày`,'i']}

/* ---- trang danh sách và thẻ ở trang chủ ---- */
function tripBar(t,I){if(!t.budget)return `<div class="t7-s"><b class="num">${fmt(I.sp)}</b><span>${I.st==='before'?'đã đặt trước':'đã tiêu'}</span></div>`;const p=I.sp/t.budget*100;
  return `<div class="t7-s"><b class="num">${fmt(I.sp)}</b><span>/ ${fmtS(t.budget)}</span></div><div class="track"><i class="${p>=100?'over':p>=80?'warn':''}" style="width:${Math.min(100,p).toFixed(1)}%"></i></div><p class="t7-n">${I.rest<0?`Vượt ngân sách ${fmtS(-I.rest)}`:I.st==='after'?`Còn dư ${fmtS(I.rest)}`:`Còn ${fmtS(I.rest)}, ${I.st==='on'&&I.left===1?'tiêu trong hôm nay':`mỗi ngày khoảng ${fmtS(I.allow)}`}`}</p>`}
function tripCard(t){const I=tripInfo(t);return `<button class="t7" data-act="tView" data-id="${esc(t.id)}"><span class="t7-c" style="background-image:url(&quot;${tArt(t.kind)}&quot;)"><b data-notr>${esc(t.name)}</b><small>${tripSay(t,I)}</small></span><span class="t7-b">${tripBar(t,I)}</span></button>`}
function vTrips(){const L=tripSort();if(!L.length)return `<div class="t7 t7-0"><span class="t7-c" style="background-image:url(&quot;${tArt('xa')}&quot;)"><b>Sắp đi đâu chơi?</b><small>Đặt ngân sách riêng cho chuyến đi</small></span><span class="t7-b"><p class="note" style="margin:0 0 10px">Mở một chuyến, khoản nào ghi trong mấy ngày đó tự gom vào. Đi chung với bạn thì về chốt tiền luôn, ai chuyển cho ai bao nhiêu có sẵn.</p><button class="btn" data-act="tNew">Tạo chuyến đầu tiên</button></span></div>`;
  return L.map(tripCard).join('')+'<button class="btn" data-act="tNew">+ Chuyến đi mới</button>'}
function tripHome(){const td=today(),t=S.trips.filter(t=>t.from<=addDays(td,14)&&addDays(t.to,4)>=td).sort((a,b)=>{const o=t=>t.from<=td&&td<=t.to?0:t.from>td?1:2;return o(a)-o(b)||(a.from<b.from?-1:1)})[0];return t?tripCard(t):''}

/* ---- xem một chuyến ---- */
const tripGrp=t=>S.groups.find(g=>g.id===t.groupId);
function tripView(id,tab){openSheet({title:lang==='en'?'Trip':'Chuyến đi',id,tab:tab||'me',html(){const t=S.trips.find(x=>x.id===id);if(!t)return empty('Chuyến này đã bị xoá.');const I=tripInfo(t),s=top()||this;
  return `<div class="t7-c big" style="background-image:url(&quot;${tArt(t.kind)}&quot;)"><b data-notr>${esc(t.name)}</b><small>${tripSay(t,I)}${I.st!=='after'?' · '+tripWhen(t):''}</small></div><div class="t7-b in">${tripBar(t,I)}</div>
  <div class="seg">${[['me','Tiền của cậu'],['all','Cả nhóm']].map(([k,l])=>`<button class="${s.tab===k?'on':''}" data-act="tTab" data-t="${k}">${l}</button>`).join('')}</div>${s.tab==='all'?tripAll(t):tripMe(t,I)}
  <div class="two"><button class="btn ghost" data-act="tEdit" data-id="${esc(id)}">Sửa chuyến</button><button class="btn ghost" style="color:var(--pinkInk)" data-act="tDel" data-id="${esc(id)}">Xoá chuyến</button></div>`}})}
function tripMe(t,I){const by={};I.L.forEach(x=>(by[x.date]=by[x.date]||[]).push(x));const ds=Object.keys(by).sort().reverse(),bc={};I.L.forEach(x=>bc[x.categoryId]=(bc[x.categoryId]||0)+x.amount);const C=Object.entries(bc).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=C.length?C[0][1]:1,big=I.L.slice().sort((a,b)=>b.amount-a.amount)[0],dt=ds.filter(d=>d>=t.from).map(d=>[d,by[d].reduce((s,x)=>s+x.amount,0)]).sort((a,b)=>b[1]-a[1])[0];
  const off=S.transactions.filter(x=>t.ex.includes(x.id)),D=d=>d<t.from?'Trước chuyến đi':d>t.to?'Sau chuyến đi':`Ngày ${tDays(t.from,d)}`;
  return `${I.L.length>2?`<div class="kpis t7-kp"><div class="kpi"><span>Trung bình mỗi ngày</span><b class="num">${fmtS(I.avg)}</b></div><div class="kpi"><span>Khoản lớn nhất</span><b class="num">${fmtS(big.amount)}</b><small data-notr>${esc(big.note||cat(big.categoryId).name)}</small></div>${dt&&I.days>1?`<div class="kpi"><span>Ngày tiêu nhiều nhất</span><b class="num">${fmtS(dt[1])}</b><small>Ngày ${tDays(t.from,dt[0])}</small></div>`:''}${I.pre?`<div class="kpi"><span>Đặt trước</span><b class="num">${fmtS(I.pre)}</b></div>`:''}</div>
    <div class="ct" style="margin-top:14px">Tiêu vào đâu</div>${C.map(([c,v])=>`<div class="t7-k"><span>${catIco(cat(c),1)}${esc(cat(c).name)}</span><div class="track"><i style="width:${(v/mx*100).toFixed(1)}%"></i></div><b class="num">${fmtS(v)}</b></div>`).join('')}`:''}
  <button class="btn" data-act="tAdd" data-id="${esc(t.id)}">+ Ghi khoản cho chuyến này</button><button class="btn ghost" data-act="tPick" data-id="${esc(t.id)}">Gom thêm khoản đã ghi (vé, phòng…)</button>
  ${ds.length?ds.map(d=>`<div class="dh"><span>${D(d)} · ${dlabel(d)}</span><span class="num">−${fmtS(by[d].reduce((s,x)=>s+x.amount,0))}</span></div><div class="list">${by[d].map(x=>`<div class="t7-x">${txRow(x,false)}<button class="ib" data-act="tOut" data-id="${esc(t.id)}" data-x="${esc(x.id)}" aria-label="Không tính vào chuyến">✕</button></div>`).join('')}</div>`).join(''):`<p class="note">${I.st==='before'?'Chưa có khoản nào. Tới ngày đi, ghi chi tiêu như bình thường là tự vào đây.':'Chưa có khoản chi nào trong mấy ngày này.'}</p>`}
  ${off.length?`<div class="ct" style="margin-top:14px">Không tính vào chuyến</div><div class="list t7-off">${off.map(x=>`<div class="t7-x">${txRow(x,false)}<button class="ib" data-act="tIn" data-id="${esc(t.id)}" data-x="${esc(x.id)}" aria-label="Tính lại">↺</button></div>`).join('')}</div>`:''}`}

/* ---- cả nhóm: ai trả gì, chốt tiền ---- */
const isStl=b=>String(b.id).startsWith('stl_');
function netOf(gid){const m={};S.bills.filter(b=>b.groupId===gid).forEach(b=>billOwes(b).forEach(o=>{if(o.paid)return;m[o.from]=(m[o.from]||0)-o.amount;m[o.to]=(m[o.to]||0)+o.amount}));return m}
/* ít lần chuyển nhất: người nợ nhiều nhất trả cho người được nhận nhiều nhất, lặp tới khi sòng phẳng */
function planOf(gid){const m=netOf(gid),C=[],D=[],out=[];for(const n in m){if(m[n]>0)C.push([n,m[n]]);else if(m[n]<0)D.push([n,-m[n]])}
  for(let i=0;i<D.length;i++){const j=C.findIndex(c=>c[1]===D[i][1]);if(j>=0){out.push({from:D[i][0],to:C[j][0],amount:D[i][1]});C.splice(j,1);D.splice(i--,1)}}   // khớp chẵn thì ghép luôn
  while(D.length&&C.length){C.sort((a,b)=>b[1]-a[1]);D.sort((a,b)=>b[1]-a[1]);const v=Math.min(C[0][1],D[0][1]);if(v>0)out.push({from:D[0][0],to:C[0][0],amount:v});C[0][1]-=v;D[0][1]-=v;if(C[0][1]<=0)C.shift();if(D[0][1]<=0)D.shift()}
  return out.sort((a,b)=>(b.to===ME)-(a.to===ME)||(b.from===ME)-(a.from===ME)||b.amount-a.amount)}
const nm=n=>n===ME?TL('cậu'):n;
function planHtml(gid,msg){const P=planOf(gid);return P.length?P.map(o=>`<div class="settle t7-t">${avatar(o.from,30)}<span><b data-notr>${esc(o.from===ME?TL('Cậu'):o.from)}</b> chuyển cho <b data-notr>${esc(nm(o.to))}</b><em class="num">${fmt(o.amount)}</em></span>${o.to===ME?`<button class="qrb" data-act="qrOwe" data-n="${esc(o.from)}" data-v="${o.amount}" data-m="${esc(msg)}" aria-label="QR nhận tiền từ ${esc(o.from)}">${QRI}QR</button>`:''}<button data-act="stlDo" data-g="${esc(gid)}" data-f="${esc(o.from)}" data-t="${esc(o.to)}" data-v="${o.amount}">Đã chuyển</button></div>`).join(''):''}
function tripAll(t){const g=tripGrp(t);if(!g)return `<div class="g-tip"><span>👯</span><p>Đi chung với bạn thì thêm tên vào đây. App ghi ai trả khoản nào rồi tính giúp ai chuyển cho ai.</p></div><button class="btn" data-act="tEdit" data-id="${esc(t.id)}" data-m="1">Thêm người đi cùng</button>`;
  const B=S.bills.filter(b=>b.groupId===g.id).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:b.createdAt-a.createdAt),R=B.filter(b=>!isStl(b)),tot=R.reduce((s,b)=>s+b.total,0),P=planOf(g.id),paid={},sh={};R.forEach(b=>{for(const[n,v]of Object.entries(payersOf(b)))paid[n]=(paid[n]||0)+v;for(const[n,v]of Object.entries(b.shares))sh[n]=(sh[n]||0)+v});
  const mine=tripTx(t).filter(x=>!B.some(b=>b.txId===x.id));
  return `<div class="t7-g"><div><small>Cả nhóm tiêu</small><b class="num">${fmt(tot)}</b></div><div><small>Mỗi người khoảng</small><b class="num">${fmt(tot/g.members.length)}</b></div></div>
  <div class="ct" style="margin-top:14px">Chốt tiền</div>${P.length?`<p class="note" style="margin-top:0">Chỉ cần ${P.length} lần chuyển là xong.</p>${planHtml(g.id,t.name)}<button class="btn ghost" data-act="tShare" data-id="${esc(t.id)}">Gửi bảng chốt tiền cho nhóm</button>`:`<p class="note">${R.length?'Sòng phẳng hết rồi 🎉':'Chưa có khoản chung nào.'}</p>`}
  <div class="ct" style="margin-top:14px">Từng người</div>${g.members.map(n=>`<div class="shr">${avatar(n,32)}<div class="tm"><b data-notr>${esc(n===ME?TL('Cậu'):n)}</b><span class="num">${TL(`Đã trả ${fmtS(paid[n]||0)} · phần phải chịu ${fmtS(sh[n]||0)}`)}</span></div></div>`).join('')}
  ${mine.length?`<button class="btn" data-act="tSplit" data-id="${esc(t.id)}">Chia khoản cậu đã trả (${mine.length})</button>`:''}<button class="btn ${mine.length?'ghost':''}" data-act="tBill" data-g="${esc(g.id)}" data-id="${esc(t.id)}">+ Thêm khoản chung</button>
  <div class="ct" style="margin-top:14px">Khoản chung</div>${B.length?`<div class="list">${B.map(b=>billRow(b)).join('')}</div>`:'<p class="note">Ví dụ Nam trả tiền xe cho cả nhóm, thêm vào đây.</p>'}`}
const billRow=b=>`<button class="drow" data-act="billView" data-id="${esc(b.id)}"><span class="ge" style="font-size:20px">${isStl(b)?'💸':'🧾'}</span><div class="tm"><b data-notr>${esc(b.title)}</b><span>${fmtD(b.date)} · ${isStl(b)?TL('đã chuyển khoản'):esc(TL(payerText(b)))}</span></div><div class="r"><b class="num">${fmt(b.total)}</b>${!isStl(b)&&b.shares[ME]?`<small class="num">phần cậu ${fmtS(b.shares[ME])}</small>`:''}</div></button>`;
function tripText(t){const g=tripGrp(t),P=planOf(g.id),R=S.bills.filter(b=>b.groupId===g.id&&!isStl(b)),tot=R.reduce((s,b)=>s+b.total,0),n=x=>x===ME?(PROF.name&&PROF.name!=='Cậu'?PROF.name:'mình'):x;
  if(lang==='en'){const m=x=>x===ME?(PROF.name&&PROF.name!=='Cậu'?PROF.name:'me'):x;return `${tKind(t.kind)[1]} ${t.name} (${tripWhen(t)})\nThe group spent ${fmt(tot)}, about ${fmt(tot/g.members.length)} each\n\n${P.map(o=>`• ${capFirst(m(o.from))} → ${m(o.to)}: ${fmt(o.amount)}`).join('\n')}`}
  return `${tKind(t.kind)[1]} ${t.name} (${tripWhen(t)})\nCả nhóm tiêu ${fmt(tot)}, mỗi người khoảng ${fmt(tot/g.members.length)}\n\n${P.map(o=>`• ${capFirst(n(o.from))} chuyển ${n(o.to)}: ${fmt(o.amount)}`).join('\n')}`}
/* chọn khoản của mình để chia cho cả nhóm */
function tripSplit(t){const g=tripGrp(t),used=new Set(S.bills.map(b=>b.txId)),L=tripTx(t).filter(x=>!used.has(x.id)).sort(byTime),on=new Set();if(!g)return;
  openSheet({title:'Chia khoản cậu đã trả',on,t,html:()=>`<p class="note" style="margin-top:0">Chọn những khoản cậu trả cho cả nhóm. App chia đều ${g.members.length} người, sổ của cậu chỉ còn giữ phần của cậu.</p>${L.map(x=>`<button class="t7-ck ${on.has(x.id)?'on':''}" data-act="tCk" data-x="${esc(x.id)}"><i></i><span><b data-notr>${esc(x.note||cat(x.categoryId).name)}</b><small>${dlabel(x.date)}</small></span><b class="num">${fmt(x.amount)}</b></button>`).join('')||empty('Không còn khoản nào để chia.')}<div class="stick"><button class="btn" data-act="tSplitDo">${on.size?`Chia ${on.size} khoản`:'Chọn khoản để chia'}</button></div>`})}
function tripPick(t){let q='';const a=addDays(t.from,-120),on=new Set();openSheet({title:'Gom thêm khoản đã ghi',on,t,html:()=>`<p class="note" style="margin-top:0">Vé xe, vé máy bay, tiền phòng đặt trước ngày đi: chọn để tính vào chuyến.</p><input class="inp srch" id="tpQ" type="search" placeholder="Tìm khoản, vd: vé" value="${esc(q)}"><div id="tpL">${list()}</div><div class="stick"><button class="btn" data-act="tPickDo">${on.size?`Gom ${on.size} khoản`:'Chọn khoản để gom'}</button></div>`,bind:()=>{$('#tpQ').oninput=e=>{q=e.target.value;$('#tpL').innerHTML=list()}}});
  function list(){const k=bankNorm(q.trim()),L=S.transactions.filter(x=>x.type==='expense'&&x.date>=a&&x.date<=addDays(t.to,30)&&!tripHas(t,x)&&(!k||bankNorm(x.note+' '+cat(x.categoryId).name).includes(k))).sort(byTime).slice(0,60);return L.map(x=>`<button class="t7-ck ${on.has(x.id)?'on':''}" data-act="tCk" data-x="${esc(x.id)}"><i></i><span><b data-notr>${esc(x.note||cat(x.categoryId).name)}</b><small>${dlabel(x.date)}</small></span><b class="num">${fmt(x.amount)}</b></button>`).join('')||empty('Không thấy khoản nào.')}}

/* ---- tạo, sửa ---- */
function tripEdit(t,foc){const g=t&&tripGrp(t),x=t?{...t,mem:g?[...g.members]:[ME],hand:true}:{id:null,name:'',kind:'nui',from:today(),to:addDays(today(),2),budget:0,groupId:'',ex:[],inc:[],note:'',mem:[ME],hand:false};
  openSheet({title:t?'Sửa chuyến':'Chuyến đi mới',x,html:()=>`<div class="t7-c big" id="tC" style="background-image:url(&quot;${tArt(x.kind)}&quot;)"><b id="tCn" data-notr>${esc(x.name||(lang==='en'?'New trip':'Đi đâu nè?'))}</b></div><div class="t7-ks">${TKIND.map(k=>`<button class="${x.kind===k[0]?'on':''}" data-act="tKind" data-k="${k[0]}">${k[1]} ${k[2]}</button>`).join('')}</div>
  <label class="f">Tên chuyến</label><input class="inp" id="tN" value="${esc(x.name)}" maxlength="40" placeholder="VD: Đà Lạt 3 ngày" autocomplete="off">
  <div class="two"><div><label class="f">Ngày đi</label><input class="inp" type="date" id="tF" value="${x.from}"></div><div><label class="f">Ngày về</label><input class="inp" type="date" id="tT" value="${x.to}"></div></div>
  <label class="f">Ngân sách của cậu</label><input class="inp num" id="tB" inputmode="decimal" value="${x.budget?Math.round(x.budget).toLocaleString('vi-VN'):''}" placeholder="VD: 3tr, để trống cũng được">
  <label class="f">Đi cùng ai</label><div class="mem">${x.mem.map((n,i)=>`<span data-notr>${esc(n===ME?(lang==='en'?'Me':'Tôi (cậu)'):n)}${n===ME?'':`<button data-act="tRm" data-i="${i}" aria-label="Bỏ">✕</button>`}</span>`).join('')}</div>
  <div class="chatbar"><input class="inp" id="tM" list="ppl3" placeholder="Thêm tên bạn…" maxlength="30" autocomplete="off"><datalist id="ppl3">${people().map(n=>`<option value="${esc(n)}">`).join('')}</datalist><button class="send" data-act="tAddM" aria-label="Thêm">＋</button></div>
  ${x.mem.length<2&&S.groups.some(q=>!String(q.id).startsWith('tg_'))?`<div class="chips" style="margin-top:8px">${S.groups.filter(q=>!String(q.id).startsWith('tg_')).slice(0,6).map(q=>`<button data-act="tFrom" data-id="${esc(q.id)}" data-notr>${esc((q.emoji||'🍕')+' '+q.name)}</button>`).join('')}</div>`:''}
  <p class="note">Đi một mình thì khỏi thêm. Có bạn thì app tạo sẵn một nhóm để chia tiền.</p><button class="btn" data-act="tSave">${t?'Lưu':'Tạo chuyến'}</button>`,
  sync:()=>{x.name=$('#tN').value.trim();x.from=$('#tF').value||today();x.to=$('#tT').value||x.from;const b=parseMoney($('#tB').value);x.budget=b},
  bind:()=>{const n=$('#tN');n.addEventListener('input',()=>{$('#tCn').textContent=n.value.trim()||(lang==='en'?'New trip':'Đi đâu nè?');if(!x.hand){const k=tGuess(n.value);if(k&&k!==x.kind){x.kind=k;$('#tC').style.backgroundImage=`url("${tArt(k)}")`;$$('.t7-ks button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))}}});
    $('#tF').addEventListener('change',e=>{const T=$('#tT');if(e.target.value&&T.value<e.target.value)T.value=e.target.value});$('#tM').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();A.tAddM()}};if(foc){foc=false;setTimeout(()=>{const m=$('#tM');if(m)m.scrollIntoView({block:'center'})},60)}}})}
function tripSave(x){const id=x.id||uid(),gid='tg_'+id,old=S.groups.find(g=>g.id===(x.groupId||gid)),has=x.mem.length>1;
  batch(()=>{if(has)put('groups',{...(old||{}),id:old?old.id:gid,name:x.name,emoji:tKind(x.kind)[1],members:x.mem,createdAt:old?old.createdAt:Date.now()});
    put('trips',{id,name:x.name,kind:x.kind,from:x.from,to:x.to<x.from?x.from:x.to,budget:x.budget||0,groupId:has?(old?old.id:gid):(old?old.id:''),ex:x.ex,inc:x.inc,note:x.note||'',createdAt:x.createdAt||Date.now()})});return id}
/* trong màn thêm giao dịch: ngày nằm trong chuyến thì hiện công tắc “Tính vào Đà Lạt” */
function tripDraw(){const e=$('#fTrip');if(!e)return;const d=F.date,t=(F.type==='expense'||F.multi)?tripAt(d):null;if(!t){e.innerHTML='';return}const cur=F.id&&S.transactions.find(x=>x.id===F.id);if(F.tripOn===undefined)F.tripOn=cur&&cur.date>=t.from&&cur.date<=t.to?tripHas(t,cur):!F.rec;
  e.innerHTML=`<button type="button" class="t7-in ${F.tripOn?'on':''}" data-act="fTrip" role="switch" aria-checked="${!!F.tripOn}"><i>${tKind(t.kind)[1]}</i><span>Tính vào chuyến <b data-notr>${esc(t.name)}</b></span><em></em></button>`}
function tripMark(rows){for(const r of rows){const t=r.type==='expense'&&tripAt(r.date);if(!t)continue;const on=F.tripOn!==false,ex=t.ex.filter(i=>i!==r.id),inc=t.inc.filter(i=>i!==r.id);if(!on)ex.push(r.id);else if(r.recurringId)inc.push(r.id);if(ex.join()!==t.ex.join()||inc.join()!==t.inc.join())put('trips',{...t,ex,inc})}}
const tripSet=(id,f)=>{const t=S.trips.find(x=>x.id===id);if(!t)return;const n={...t,ex:[...t.ex],inc:[...t.inc]};f(n);put('trips',n);const y=$('#sheetBody').scrollTop;refreshSheet();$('#sheetBody').scrollTop=y;render()};
Object.assign(A,{
  tNew(){tripEdit()},tView(el){tripView(el.dataset.id)},tTab(el){top().tab=el.dataset.t;const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y},
  tEdit(el){const t=S.trips.find(x=>x.id===el.dataset.id);if(t)tripEdit(t,el.dataset.m)},
  tKind(el){const s=top();s.x.kind=el.dataset.k;s.x.hand=true;$('#tC').style.backgroundImage=`url("${tArt(s.x.kind)}")`;$$('.t7-ks button').forEach(b=>b.classList.toggle('on',b===el));snd('tap')},
  tAddM(){const s=top();s.sync();const i=$('#tM'),v=i.value.replace(/\s+/g,' ').trim();if(!v)return;if(/^(tôi|tớ|mình)$/i.test(v)||s.x.mem.some(n=>n.toLowerCase()===v.toLowerCase()))return toast('Tên này có rồi');s.x.mem.push(v.slice(0,30));const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y;const n=$('#tM');if(n)n.focus({preventScroll:true})},
  tRm(el){const s=top();s.sync();const n=s.x.mem[+el.dataset.i],g=S.groups.find(q=>q.id===s.x.groupId);if(g&&S.bills.some(b=>b.groupId===g.id&&(n in b.shares||n in payersOf(b))))return toast(n+' đang có tên trong khoản chung, chưa bỏ được');s.x.mem.splice(+el.dataset.i,1);const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y},
  tFrom(el){const s=top(),g=S.groups.find(q=>q.id===el.dataset.id);if(!g)return;s.sync();s.x.mem=[...g.members];const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y},
  tSave(){const s=top();s.sync();const x=s.x,m=$('#tM');if(m&&m.value.trim()){A.tAddM();s.sync()}if(!x.name)return toast('Đặt tên cho chuyến đi');if(isNaN(x.budget))return toast('Ngân sách chưa đúng, thử dạng 3tr');if(x.to<x.from)return toast('Ngày về phải sau ngày đi');if(tDays(x.from,x.to)>120)return toast('Chuyến dài quá 120 ngày, xem lại ngày nhé');
    const nw=!x.id,id=tripSave(x);popSheet();render();snd(nw?'win':'save');toast(nw?'Đã mở chuyến '+x.name+' 🧳':'Đã lưu');if(nw)tripView(id)},
  tDel(el){const t=S.trips.find(x=>x.id===el.dataset.id);if(!t)return;ask(`Xoá chuyến <b>${esc(t.name)}</b>?<br><small>Các khoản chi vẫn giữ nguyên trong sổ.${tripGrp(t)?' Nhóm và hoá đơn chung vẫn nằm trong Chia bill.':''}</small>`,'Xoá',()=>{drop('trips',t.id);closeSheet();render();toast('Đã xoá chuyến')})},
  tAdd(el){const t=S.trips.find(x=>x.id===el.dataset.id),td=today(),d=td<t.from?td:td>t.to?t.to:td;txSheet(null,{date:d,date0:d,lock:{date:true},...(d<t.from?{tripPre:t.id}:{})})},
  tOut(el){tripSet(el.dataset.id,n=>{const i=el.dataset.x;n.inc=n.inc.filter(k=>k!==i);const x=S.transactions.find(k=>k.id===i);if(x&&x.date>=n.from&&x.date<=n.to&&!x.recurringId)n.ex.push(i)});toast('Đã bỏ khỏi chuyến')},
  tIn(el){tripSet(el.dataset.id,n=>{n.ex=n.ex.filter(k=>k!==el.dataset.x)})},
  tPick(el){const t=S.trips.find(x=>x.id===el.dataset.id);if(t)tripPick(t)},tSplit(el){const t=S.trips.find(x=>x.id===el.dataset.id);if(t)tripSplit(t)},
  tCk(el){const s=top(),i=el.dataset.x;s.on.has(i)?s.on.delete(i):s.on.add(i);el.classList.toggle('on');const b=$('.stick .btn'),n=s.on.size,p=s.title==='Gom thêm khoản đã ghi';if(b)b.textContent=n?`${p?'Gom':'Chia'} ${n} khoản`:p?'Chọn khoản để gom':'Chọn khoản để chia';snd('tap')},
  tPickDo(){const s=top();if(!s.on.size)return toast('Chọn ít nhất một khoản');const t=S.trips.find(x=>x.id===s.t.id);put('trips',{...t,inc:[...new Set([...t.inc,...s.on])],ex:t.ex.filter(i=>!s.on.has(i))});const n=s.on.size;popSheet();render();toast(`Đã gom ${n} khoản vào chuyến ✓`)},
  tSplitDo(){const s=top(),g=tripGrp(s.t);if(!s.on.size)return toast('Chọn ít nhất một khoản');batch(()=>{for(const i of s.on){const x=S.transactions.find(k=>k.id===i);if(!x)continue;saveBill({id:null,groupId:g.id,title:x.note||cat(x.categoryId).name,date:x.date,total:x.amount,payer:ME,payers:{[ME]:x.amount},shares:equalShares(x.amount,g.members,ME),paid:[],txId:x.id,mine:true,catId:x.categoryId})}});const n=s.on.size;popSheet();render();snd('save');toast(`Đã chia ${n} khoản cho cả nhóm ✓`)},
  tBill(el){const t=S.trips.find(x=>x.id===el.dataset.id),td=today();billEdit(el.dataset.g,null,{date:td<t.from?td:td>t.to?t.to:td})},
  stlDo(el){const d=el.dataset,v=+d.v;put('bills',{id:'stl_'+uid(),groupId:d.g,title:lang==='en'?`${d.f===ME?'You':d.f} → ${nm(d.t)}`:`${d.f===ME?'Cậu':d.f} chuyển cho ${nm(d.t)}`,date:today(),total:v,payer:d.f,payers:{[d.f]:v},shares:{[d.t]:v},paid:[],txId:'',createdAt:Date.now()});const y=$('#sheetBody').scrollTop;refreshSheet();$('#sheetBody').scrollTop=y;render();snd('income');toast('Đã ghi nhận ✓')},
  async tShare(el){const t=S.trips.find(x=>x.id===el.dataset.id),s=tripText(t);try{if(navigator.share){await navigator.share({text:s});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(s);toast('Đã chép bảng chốt tiền, dán vào nhóm chat nhé')}catch(e){prompt('Chép thủ công:',s)}},
  fTrip(){F.tripOn=!F.tripOn;tripDraw();snd('tap')}});

/* ===== 43-avatar.js ===== */
/* ===== v7: ảnh đại diện chọn từ máy =====
   Ảnh được cắt vuông 224×224 ngay trên máy rồi cất trong PROF.img, và đi theo sổ ở S.prefs › 'me' để máy kia cũng thấy. */
function meApply(){document.documentElement.style.setProperty('--me',meImg()?`url("${PROF.img}")`:'none')}
function meStore(p,at){PROF={...p,at};LS.set('ct_profile',PROF);meApply()}
const meRow=()=>({name:PROF.name||'Cậu',emoji:PROF.emoji||'bunny',...(PROF.img?{img:PROF.img}:{})});
/* máy khác vừa đổi tên hoặc ảnh thì lấy về; máy này đã có tên từ bản cũ mà sổ chưa ghi thì gửi lên một lần */
function meSync(){const r=S.prefs.find(x=>x.id==='me');if(r&&r.createdAt>(PROF.at||0)){const v=prefGet('me',null);if(v&&typeof v==='object')meStore({name:String(v.name||'Cậu').slice(0,30),emoji:String(v.emoji||'bunny'),...(v.img?{img:String(v.img)}:{})},r.createdAt)}
  else if(!r&&!PROF.at&&(PROF.name!=='Cậu'||PROF.emoji!=='bunny')&&cfg){PROF.at=1;LS.set('ct_profile',PROF);put('prefs',{id:'me',v:JSON.stringify(meRow()),createdAt:1})}}
{const _r=render;render=function(){if(cfg)meSync();return _r.apply(this,arguments)}}
meApply();
/* đặt lại app thì ảnh và tên cũng phải đi theo */
{const _w=wipeLocal;wipeLocal=function(){_w();for(const k of ['ct_profile','ct_nghe','ct_votip','ct_savewal'])LS.del(k);PROF={name:'Cậu',emoji:'bunny'};meApply()}}

profileSheet=function(){const x={pick:PROF.emoji,img:PROF.img||'',name:PROF.name||''};openSheet({title:'Hồ sơ',x,html:()=>`<div class="dhead"><label class="me-b"><span class="u08-av">${x.pick==='img'&&x.img?`<i class="me-p" style="background-image:url(&quot;${x.img}&quot;)"></i>`:x.pick==='bunny'||x.pick==='img'?bunnySVG('happy',season()):`<span>${esc(x.pick)}</span>`}</span><em aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.4-2.2h5.2L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.3"/></svg></em><input type="file" id="meF" accept="image/*" hidden aria-label="Chọn ảnh từ máy"></label></div>
  <label class="btn ghost me-f" for="meF">Chọn ảnh từ máy</label>
  <label class="f">Hoặc chọn hình có sẵn</label><div class="emopick">${x.img?`<button type="button" class="${x.pick==='img'?'on':''}" data-act="prE" data-e="img" aria-label="Ảnh của cậu"><i class="me-p" style="background-image:url(&quot;${x.img}&quot;)"></i></button>`:''}${EMOS.map(e=>`<button type="button" class="${x.pick===e?'on':''}" data-act="prE" data-e="${e}" aria-label="${e==='bunny'?'Bông':e}">${e==='bunny'?'🐇':e}</button>`).join('')}</div>
  <label class="f">Tên hiển thị</label><input class="inp" id="prN" value="${esc(x.name)}" maxlength="30" placeholder="VD: Thư"><p class="note">Bông sẽ gọi cậu bằng tên này. Ảnh chỉ nằm trong sổ của cậu.</p>${x.img?'<button class="vq-ed" data-act="meRm">Xoá ảnh đã chọn</button>':''}<button class="btn" data-act="prSave">Lưu</button>`,
  bind:()=>{const f=$('#meF');if(f)f.onchange=()=>{const v=f.files&&f.files[0];f.value='';x.name=$('#prN').value;if(v)cropSheet(v,u=>{x.img=u;x.pick='img'})}}})};
/* ---- căn ảnh: kéo để chọn góc, chụm hai ngón hoặc kéo thanh để phóng to ---- */
function cropSheet(file,done){if(file.type&&!/^image\//.test(file.type))return toast('File này không phải ảnh');const url=URL.createObjectURL(file),im=new Image();
  im.onerror=()=>{URL.revokeObjectURL(url);toast('Không mở được ảnh này, thử ảnh khác nhé')};
  im.onload=()=>{const w=im.naturalWidth,h=im.naturalHeight,S0=Math.min(300,innerWidth-72),b=Math.max(S0/w,S0/h),v={z:1,x:0,y:0};if(!w||!h)return im.onerror();let el=null;
    const fit=()=>{const mx=Math.max(0,(w*b*v.z-S0)/2),my=Math.max(0,(h*b*v.z-S0)/2);v.x=Math.max(-mx,Math.min(mx,v.x));v.y=Math.max(-my,Math.min(my,v.y));if(el)el.style.transform=`translate(-50%,-50%) translate(${v.x.toFixed(1)}px,${v.y.toFixed(1)}px) scale(${v.z.toFixed(4)})`},
      zoom=z=>{const o=v.z;v.z=Math.max(1,Math.min(5,z));v.x*=v.z/o;v.y*=v.z/o;fit();const r=$('#crZ');if(r&&document.activeElement!==r)r.value=Math.round(v.z*100)};
    openSheet({title:'Căn ảnh',html:()=>`<div class="crp" id="crP" style="width:${S0}px;height:${S0}px"><img src="${url}" alt="" draggable="false" style="width:${(w*b).toFixed(1)}px;height:${(h*b).toFixed(1)}px"><i></i></div><div class="crz"><span aria-hidden="true">－</span><input type="range" id="crZ" min="100" max="400" value="${Math.round(v.z*100)}" aria-label="Phóng to"><span aria-hidden="true">＋</span></div><p class="note" style="text-align:center">Kéo ảnh để chọn góc, chụm hai ngón để phóng to</p><button class="btn" data-act="crOk">Dùng ảnh này</button>`,
      bind:()=>{const P=$('#crP'),T=new Map();let d0=0,z0=1;el=P.querySelector('img');fit();$('#crZ').oninput=e=>{const o=v.z;v.z=e.target.value/100;v.x*=v.z/o;v.y*=v.z/o;fit()};const dist=()=>{const[a,c]=[...T.values()];return Math.hypot(a[0]-c[0],a[1]-c[1])};
        P.onpointerdown=e=>{e.preventDefault();P.setPointerCapture(e.pointerId);T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size===2){d0=dist();z0=v.z}};
        P.onpointermove=e=>{const p=T.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];if(T.size===1){v.x+=n[0]-p[0];v.y+=n[1]-p[1]}T.set(e.pointerId,n);if(T.size===2&&d0)zoom(z0*dist()/d0);else fit()};
        P.onpointerup=P.onpointercancel=e=>{T.delete(e.pointerId);d0=0};P.onwheel=e=>{e.preventDefault();zoom(v.z*(e.deltaY<0?1.08:.926))}},
      ok:()=>{const N=224,mk=n=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.imageSmoothingQuality='high';return[c,g]},M=N*4,[c1,g1]=mk(M),k=M/S0,W=w*b*v.z*k,H=h*b*v.z*k;g1.fillStyle='#fff';g1.fillRect(0,0,M,M);g1.drawImage(im,M/2+v.x*k-W/2,M/2+v.y*k-H/2,W,H);
        const[c2,g2]=mk(N*2);g2.drawImage(c1,0,0,N*2,N*2);const[c3,g3]=mk(N);g3.drawImage(c2,0,0,N,N);let q=.86,u=c3.toDataURL('image/jpeg',q);while(u.length>36e3&&q>.35)u=c3.toDataURL('image/jpeg',q-=.1);URL.revokeObjectURL(url);done(u)}})};im.src=url}
Object.assign(A,{profile:()=>profileSheet(),
  prE(el){const s=top();s.x.name=$('#prN').value;s.x.pick=el.dataset.e;const y=$('#sheetBody').scrollTop;showSheet();$('#sheetBody').scrollTop=y;snd('tap')},
  meRm(){const s=top();s.x.name=$('#prN').value;s.x.img='';if(s.x.pick==='img')s.x.pick='bunny';showSheet()},
  crOk(){const s=top();if(!s||!s.ok)return;s.ok();popSheet();snd('pop')},
  prSave(){const x=top().x,at=Date.now();meStore({name:$('#prN').value.trim()||'Cậu',emoji:x.pick==='img'&&!x.img?'bunny':x.pick,...(x.img?{img:x.img}:{})},at);put('prefs',{id:'me',v:JSON.stringify(meRow()),createdAt:at});popSheet();render();toast('Đã lưu hồ sơ')}});

/* ===== 44-bong-v7.js ===== */
/* ===== v7: Bông biết Sổ mừng và Chuyến đi =====
   Có AI thì gửi kèm bản tóm tắt; không có AI hoặc mất mạng thì Bông tự trả lời mấy câu hay hỏi ngay trên máy. */
{const _a=aiContext;aiContext=function(){return{..._a(),
  soMung:gPeople(S.gifts).slice(0,60).map(p=>({nguoi:p.name,tongMungCau:p.in,tongCauMung:p.out,chuaMungLai:!!p.owe,cacLan:p.L.slice(0,4).map(g=>({ngay:g.date,dip:gWhat(g),ai:g.dir==='in'?'người đó mừng cậu':'cậu mừng người đó',tien:g.amount,ghiChu:g.note}))})),
  chuyenDi:tripSort().slice(0,6).map(t=>{const I=tripInfo(t);return{ten:t.name,ngayDi:t.from,ngayVe:t.to,tinhTrang:{before:'sắp đi',on:'đang đi',after:'đã xong'}[I.st],nganSach:t.budget,daTieu:I.sp,...(tripGrp(t)?{canChuyen:planOf(t.groupId).map(o=>({tu:o.from,den:o.to,tien:o.amount}))}:{})}})}}}
/* tên người có trong câu hỏi: câu có dấu thì so có dấu (để “năm nay” không bị nhận là bạn Nam), câu không dấu thì so không dấu */
function giftWho(text){const low=' '+nfc(text).toLowerCase().replace(/[^\p{L}\d ]+/gu,' ').replace(/\s+/g,' ')+' ',dia=low!==deac(low),x=dia?low:deac(low);return gPeople(S.gifts).filter(p=>x.includes(' '+(dia?nfc(p.name).toLowerCase():p.k)+' ')).sort((a,b)=>b.k.length-a.k.length)[0]||null}
function giftAsk(text){const t=deac(text);if(!S.gifts.length||!/mung|li xi|phong bi|phung/.test(t)||/\d/.test(t.replace(/20\d\d/g,'')))return null;
  if(/chua mung lai|con no|mung lai ai|ai chua/.test(t)){const L=gPeople(S.gifts).filter(p=>p.owe);return{reply:L.length?'Mấy người cậu chưa mừng lại nè:\n'+L.slice(0,8).map(p=>`• ${p.name}: từng mừng cậu ${p.owe.amount?fmt(p.owe.amount):p.owe.note||'quà'} (${gWhat(p.owe)}, ${fmtD(p.owe.date)})`).join('\n'):'Ai mừng cậu thì cậu cũng mừng lại hết rồi 🎈'}}
  if(!/bao nhieu|may|gi|chua|nao|\?/.test(t+(/\?/.test(text)?'?':'')))return null;
  const p=giftWho(text);if(p){const i=p.L.filter(g=>g.dir==='in'),o=p.L.filter(g=>g.dir==='out'),say=g=>`${g.amount?'**'+fmt(g.amount)+'**':g.note||'quà'} (${gWhat(g)}, ${fmtD(g.date)})`;
    return{reply:[i.length?`${p.name} từng mừng cậu ${i.slice(0,3).map(say).join(', ')}.`:`Sổ chưa ghi ${p.name} mừng cậu lần nào.`,o.length?`Cậu mừng ${p.name} ${o.slice(0,3).map(say).join(', ')}.`:'',p.owe?'Từ lần đó cậu chưa mừng lại.':''].filter(Boolean).join(' ')}}
  const T=tetInfo();if(/li xi|tet/.test(t)&&T){const y=/nam ngoai|tet truoc|nam truoc/.test(t)||T.n>20&&!/nay|nam nay/.test(t)&&!tetL(T.y).length?T.y-1:T.y,L=tetL(y),pl=tetPlan(y),q=pl?pl.reduce((s,r)=>s+r.c*r.v,0):0;if(L.length||q)return{reply:`Tết ${y} cậu lì xì **${fmt(gSum(L,'out'))}**${gSum(L,'in')?`, được lì xì ${fmt(gSum(L,'in'))}`:''}.${q?` Dự tính là ${fmt(q)}.`:''}`}}
  return null}
const TSKIP=/^(?:\d+|ngay|chuyen|di|ve|choi|cuoi|tuan|du|lich|nghi|le|mat|voi|cung|nhom|ban|be|gia|dinh|cong|ty|he|tet|thang|nam)$/;
function tripAsk(text){const t=' '+deac(text)+' ';if(!S.trips.length||!/bao nhieu|chot tien|ai (?:chuyen|tra|no)|con (?:lai|may|bao)|vuot|tieu/.test(t))return null;
  let tr=tripSort().find(x=>{const w=deac(x.name).split(/[^a-z0-9]+/).filter(k=>k&&!TSKIP.test(k));return w.length&&t.includes(' '+w.join(' ')+' ')});if(!tr&&/ chuyen (?:di|nay|vua|du lich) /.test(t))tr=tripSort()[0];if(!tr)return null;
  const I=tripInfo(tr),g=tripGrp(tr),P=g?planOf(g.id):[];return{reply:`${tKind(tr.kind)[1]} ${tr.name} (${tripWhen(tr)}): cậu ${I.st==='before'?'đã đặt trước':'tiêu'} **${fmt(I.sp)}**${tr.budget?` trên ngân sách ${fmtS(tr.budget)}, ${I.rest<0?'vượt '+fmtS(-I.rest):'còn '+fmtS(I.rest)}`:''}.${g?P.length?'\nChốt tiền:\n'+P.map(o=>`• ${o.from===ME?'Cậu':o.from} chuyển ${nm(o.to)} ${fmt(o.amount)}`).join('\n'):'\nCả nhóm sòng phẳng rồi 🎉':''}`}}
{const _l=localAsk;localAsk=function(text){return giftAsk(text)||tripAsk(text)||_l(text)}}

/* ===== 45-en-v7.js ===== */
/* ===== v7: tiếng Anh cho nói để ghi, QR nhận tiền, Sổ mừng, Chuyến đi, ảnh đại diện, nhạc nền ===== */
Object.assign(EN,{'Rong Chơi':'Out and About','cậu':'you','Cậu':'You','Tôi (cậu)':'Me','Tôi':'Me','quà':'gift','trả':'pays','lãi':'interest','định kỳ':'recurring','tự ghi':'auto','Cho vay':'Lent','Đi vay':'Borrowed','Cho mượn':'Lent','Mượn':'Borrowed','Ứng trước cho':'Advanced to','Được ứng trước':'Got an advance','Khoản nợ':'Debt',
 /* sáu ô trong Tiện ích */
 'QR nhận tiền':'Payment QR','Chuyến đi':'Trips','Sổ mừng':'Gifts','Không nợ ai':'No debts','Sòng phẳng':'Settled','Tạo nhóm':'New group','Tạo chuyến':'Create trip','Tạo hũ':'New jar','Thử ngay':'Try one','Lì xì, cưới…':'Weddings, Tết…','Mùng 1 Tết':'Tết today','Mai đi':'Tomorrow',
 /* nói để ghi */
 'Nói để ghi':'Speak to add','Dừng nghe':'Stop listening','Nói xong':'Done speaking','Chờ em bật micro…':'Turning on the mic…','Em đang nghe nè':'I’m listening','Đang chép lại lời cậu…':'Writing that down…','Vài giây thôi':'Just a few seconds','Bấm micro trên bàn phím rồi nói, em vẫn hiểu nhé':'Tap the mic on your keyboard and speak, I’ll still understand','Trình duyệt này chưa nghe được. Bấm micro trên bàn phím rồi nói nhé':'This browser can’t listen. Tap the mic on your keyboard and speak','Mẹo: lần sau giữ nút + là nói được luôn':'Tip: next time, hold the + button to speak',
 'Cậu chưa cho app dùng micro. Bật lại trong phần quyền của trang nhé':'The app isn’t allowed to use the mic. Turn it on in the site permissions','Không thấy micro trên máy này':'No microphone found on this device','Nghe giọng nói cần có mạng':'Speech needs an internet connection','Em chưa nghe thấy gì, cậu nói lại nhé':'I didn’t hear anything, please try again','Chưa mở được micro, cậu thử lại nhé':'Couldn’t open the mic, please try again','Trạm Bông chưa có phần nghe, em dùng bộ nghe của máy':'The Bông server can’t listen yet, using your device instead','Trạm Bông chưa có phần nghe. Bấm micro trên bàn phím rồi nói nhé':'The Bông server can’t listen yet. Tap the mic on your keyboard and speak','Đang không có mạng, em chưa chép lại được':'You’re offline, so I couldn’t write that down','Chưa gọi được Trạm Bông, cậu thử lại nhé':'Couldn’t reach the Bông server, please try again','Trạm Bông chưa có khoá Gemini':'The Bông server has no Gemini key yet',
 /* QR nhận tiền */
 'Mã QR nhận tiền':'Payment QR code','Điền tài khoản một lần':'Enter your account once','Lần sau bấm là có mã, bạn bè quét khỏi phải gõ số tài khoản.':'Next time the code is one tap away, and friends scan instead of typing your account number.','Ngân hàng':'Bank','Chọn ngân hàng':'Choose a bank','Số tài khoản':'Account number','Tên chủ tài khoản':'Account holder','Tạo mã QR':'Create QR code','Chỉ cần số tài khoản, app không hỏi mật khẩu hay mã OTP. Thông tin này nằm trong sổ của cậu, không gửi cho ai.':'Only the account number is needed, never a password or OTP. It stays in your own data and is not sent to anyone.','Chọn ngân hàng của cậu trước':'Choose your bank first','Số tài khoản chưa đúng':'That account number doesn’t look right',
 'Người gửi tự nhập số tiền':'The sender types the amount','Quét bằng app ngân hàng để chuyển':'Scan with a Vietnamese bank app to pay','Nội dung':'Message','Nội dung:':'Message:','Gửi ảnh QR':'Send QR image','Tải ảnh QR':'Save QR image','Chép số tài khoản':'Copy account number','Sửa hoặc thêm tài khoản':'Edit or add an account','Đã lưu tài khoản ✓':'Account saved ✓','Để trống cũng được':'Can be left empty','VD: An trua':'e.g. Lunch','VD: 0123456789':'e.g. 0123456789','VD: TRAN THI THU':'e.g. TRAN THI THU','Tài khoản nhận tiền':'Receiving accounts','Tài khoản đầu tiên được dùng khi tạo mã.':'The first account is used for new codes.','+ Thêm tài khoản':'+ Add account','Thêm tài khoản':'Add account','Sửa tài khoản':'Edit account','Xoá tài khoản này':'Delete this account','Xoá tài khoản này khỏi app?':'Remove this account from the app?','Chưa có tài khoản nào.':'No accounts yet.','Đưa lên đầu':'Move to top','Đang tải ảnh về máy…':'Saving the image…','Chưa tạo được ảnh, thử lại nhé':'Couldn’t create the image, please try again',
 /* Sổ mừng */
 'Lì xì':'Lucky money','Đám cưới':'Wedding','Sinh nhật':'Birthday','Đầy tháng':'New baby','Tân gia':'New home','Tốt nghiệp':'Graduation','Phúng viếng':'Funeral','Dịp khác':'Other','Người ta mừng cậu':'Given to you','Cậu mừng người ta':'You gave','Chưa mừng lại':'Not returned yet','mừng cậu':'gave you','cậu mừng':'you gave','Mừng cậu':'Gave you','Cậu mừng lại':'You gave back','Từng lần':'Each time','+ Ghi lần mừng':'+ Add a gift','+ Ghi khoản mừng':'+ Add a gift','Ghi khoản mừng đầu tiên':'Add the first gift','🔎 Gõ tên, vd: Nam':'🔎 Search a name, e.g. Nam','Gõ tên, vd: Nam':'Search a name, e.g. Nam','Tìm theo tên':'Search by name','Chưa có ai tên như vậy trong sổ.':'Nobody by that name here.','Chưa có khoản nào.':'Nothing yet.','Chưa có khoản nào với người này.':'Nothing with this person yet.',
 'Ai mừng cậu bao nhiêu, nhớ hết trong đây':'Remember who gave you what','Đám cưới, sinh nhật, lì xì, tân gia. Lần sau tới dịp của người ta, gõ tên là biết ngày trước họ mừng cậu bao nhiêu.':'Weddings, birthdays, lucky money, new homes. When it’s their turn, type the name to see how much they gave you.','Lần gần nhất được mừng:':'Last time they gave you a gift:','. Cậu chưa mừng lại lần nào từ đó.':'. You haven’t given back since.','Sửa khoản mừng':'Edit gift','Khoản mừng mới':'New gift','Tớ mừng người ta':'I gave','Người ta mừng tớ':'They gave me','Dịp gì':'Occasion','Tên người':'Name','Tên dịp':'Event name','Ghi luôn vào sổ chi tiêu':'Also log it in my spending','Xoá khoản này':'Delete this','Lưu, ghi tiếp':'Save, add another','Lưu và đóng':'Save and close','VD: Nam, cô Lan, bé Na':'e.g. Nam, Aunt Lan','VD: Cưới Nam và Hà':'e.g. Nam’s wedding','VD: kèm nồi chiên không dầu':'e.g. plus an air fryer','VD: 500k':'e.g. 500k',
 'từng mừng cậu':'once gave you','Nhập tên người':'Enter a name','Số tiền chưa đúng, thử dạng 500k':'That amount doesn’t look right, try 500k','Chưa đúng, thử 800k hoặc 1,5tr':'Not quite, try 800k or 1,5tr','Nhập số tiền, hoặc ghi món quà vào ghi chú':'Enter an amount, or write the gift in the note','Đã lưu vào Sổ mừng 🧧':'Saved to Gifts 🧧','Xoá khoản mừng của':'Delete the gift for','Khoản ghi kèm trong sổ chi tiêu cũng bị xoá.':'The linked entry in your spending goes too.','Đã xoá':'Deleted',
 'ngày nữa là Tết':'days until Tết','Hôm nay mùng 1 Tết!':'Happy Tết!','Tính trước cần bao nhiêu phong bao, đổi bao nhiêu tiền mới.':'Work out how many red envelopes and how much new cash you need.','Tính tiền lì xì':'Plan lucky money','Xem dự tính':'View the plan','＋ Ghi lì xì':'＋ Add lucky money','Đã lì xì':'Given','· được lì xì':'· received','Mỗi dòng là một nhóm người. Tổng ở dưới thành quỹ lì xì Tết này.':'One line per group of people. The total becomes this year’s lucky money budget.','+ Thêm nhóm':'+ Add a group','Cần chuẩn bị':'You’ll need','Tiền mới cần đổi':'New notes to get','Chưa có gì để đổi':'Nothing to exchange yet','Lưu dự tính':'Save the plan','VD: Các cháu':'e.g. Nieces and nephews','Số phong bao':'Envelopes','Mệnh giá':'Note value','Bỏ dòng này':'Remove this line','Đã lưu dự tính lì xì ✓':'Lucky money plan saved ✓',
 /* Chuyến đi */
 'Chuyến đi sắp tới hoặc đang đi':'Your next or current trip','Tính vào chuyến':'Count towards','Mai đi rồi!':'Leaving tomorrow!','đã tiêu':'spent','đã đặt trước':'booked ahead','Sắp đi đâu chơi?':'Going somewhere?','Đặt ngân sách riêng cho chuyến đi':'Give the trip its own budget','Mở một chuyến, khoản nào ghi trong mấy ngày đó tự gom vào. Đi chung với bạn thì về chốt tiền luôn, ai chuyển cho ai bao nhiêu có sẵn.':'Open a trip and everything you log on those days is gathered into it. Going with friends? The app works out who pays whom.','Tạo chuyến đầu tiên':'Create your first trip','+ Chuyến đi mới':'+ New trip','Chuyến đi mới':'New trip','Sửa chuyến':'Edit trip','Xoá chuyến':'Delete trip','Chuyến này đã bị xoá.':'This trip was deleted.','Cả nhóm':'Group','Trung bình mỗi ngày':'Average per day','Đặt trước':'Booked ahead','Tiêu vào đâu':'Where it went','+ Ghi khoản cho chuyến này':'+ Add an expense to this trip','Gom thêm khoản đã ghi (vé, phòng…)':'Add earlier expenses (tickets, rooms…)','Trước chuyến đi':'Before the trip','Sau chuyến đi':'After the trip','Không tính vào chuyến':'Not counted','Tính lại':'Count it again',
 'Chưa có khoản nào. Tới ngày đi, ghi chi tiêu như bình thường là tự vào đây.':'Nothing yet. Once the trip starts, log expenses as usual and they land here.','Chưa có khoản chi nào trong mấy ngày này.':'No expenses on these days.','Cả nhóm tiêu':'Group spent','Mỗi người khoảng':'About each','Chốt tiền':'Settle up','chuyển cho':'→','Đã chuyển':'Paid','Gửi bảng chốt tiền cho nhóm':'Send the tally to the group','Từng người':'Each person','+ Thêm khoản chung':'+ Add a shared bill','Khoản chung':'Shared bills','Chưa có khoản chung nào.':'No shared bills yet.','Ví dụ Nam trả tiền xe cho cả nhóm, thêm vào đây.':'For example, if Nam paid for the car, add it here.','Đi chung với bạn thì thêm tên vào đây. App ghi ai trả khoản nào rồi tính giúp ai chuyển cho ai.':'Travelling with friends? Add their names. The app tracks who paid what and works out who pays whom.','Thêm người đi cùng':'Add travel buddies','đã chuyển khoản':'transferred',
 'Chia khoản cậu đã trả':'Split what you paid','Chọn khoản để chia':'Pick what to split','Không còn khoản nào để chia.':'Nothing left to split.','Gom thêm khoản đã ghi':'Add earlier expenses','Vé xe, vé máy bay, tiền phòng đặt trước ngày đi: chọn để tính vào chuyến.':'Tickets, flights, rooms booked before the trip: pick them to count them in.','Chọn khoản để gom':'Pick what to add','Tìm khoản, vd: vé':'Search, e.g. ticket','Không thấy khoản nào.':'Nothing found.','Chọn ít nhất một khoản':'Pick at least one','Đã bỏ khỏi chuyến':'Removed from the trip','Đã ghi nhận ✓':'Recorded ✓','Đã chép bảng chốt tiền, dán vào nhóm chat nhé':'Tally copied, paste it into your group chat','Các khoản chi vẫn giữ nguyên trong sổ.':'Your expenses stay in the book.','Các khoản chi vẫn giữ nguyên trong sổ. Nhóm và hoá đơn chung vẫn nằm trong Chia bill.':'Your expenses stay in the book. The group and shared bills stay in Split bills.','Đã xoá chuyến':'Trip deleted',
 '🏖️ Biển':'🏖️ Beach','⛰️ Núi':'⛰️ Mountains','🏙️ Thành phố':'🏙️ City','🌾 Về quê':'🌾 Hometown','✈️ Đi xa':'✈️ Abroad','Tên chuyến':'Trip name','Ngày đi':'From','Ngày về':'To','Ngân sách của cậu':'Your budget','Đi cùng ai':'Who’s going','Đi một mình thì khỏi thêm. Có bạn thì app tạo sẵn một nhóm để chia tiền.':'Going solo? Leave it. With friends, the app sets up a group to split costs.','VD: Đà Lạt 3 ngày':'e.g. 3 days in Da Lat','VD: 3tr, để trống cũng được':'e.g. 3tr, can be left empty','Thêm tên bạn…':'Add a friend’s name…','Đặt tên cho chuyến đi':'Give the trip a name','Ngân sách chưa đúng, thử dạng 3tr':'That budget doesn’t look right, try 3tr','Ngày về phải sau ngày đi':'The end date must be after the start','Chuyến dài quá 120 ngày, xem lại ngày nhé':'That’s over 120 days, please check the dates','Tên này có rồi':'That name is already there',
 /* ảnh đại diện */
 'Chọn ảnh từ máy':'Choose a photo','Hoặc chọn hình có sẵn':'Or pick one of these','Ảnh của cậu':'Your photo','Bông sẽ gọi cậu bằng tên này. Ảnh chỉ nằm trong sổ của cậu.':'Bông will call you by this name. The photo stays in your own data.','Xoá ảnh đã chọn':'Remove the photo','Căn ảnh':'Adjust photo','Kéo ảnh để chọn góc, chụm hai ngón để phóng to':'Drag to move, pinch to zoom','Phóng to':'Zoom','Dùng ảnh này':'Use this photo','Đã lưu hồ sơ':'Profile saved','File này không phải ảnh':'That file isn’t an image','Không mở được ảnh này, thử ảnh khác nhé':'Couldn’t open that image, try another one','VD: Thư':'e.g. An',
 /* nhạc nền, sao lưu, đồng bộ */
 'Trên iPhone, gạt nút im lặng là tắt hiệu ứng âm thanh, nhạc nền vẫn nghe được. Android có thêm rung nhẹ khi lưu.':'On iPhone, the silent switch mutes sound effects while the music keeps playing. Android also vibrates lightly when saving.',
 'Một file chứa toàn bộ: giao dịch, ví, chuyển ví, danh mục, ngân sách, khoản định kỳ, sổ nợ, chia bill, chuyến đi, sổ mừng, hũ, thử thách và cài đặt giao diện. Không chứa mã PIN, link Apps Script hay đăng nhập Google.':'One file with everything: transactions, wallets, wallet moves, categories, budgets, recurring items, debts, split bills, trips, gifts, jars, challenges and look settings. It doesn’t include your PIN, Apps Script link or Google sign-in.',
 /* sổ nợ, chia bill: mấy màn trước đây còn tiếng Việt */
 'Chi tiết khoản nợ':'Debt details','cậu đang nợ':'you owe','đang nợ cậu':'owes you','Lịch sử trả':'Payments','Chưa có lần trả nào.':'No payments yet.','+ Ghi lần trả':'+ Log a payment','Đánh dấu xong':'Mark as settled','Mở lại':'Reopen','Xoá khoản nợ':'Delete debt','Khoản này đã bị xoá.':'This one was deleted.','Tiền gốc':'Principal','Tiền lãi':'Interest','Sửa khoản nợ':'Edit debt','Khoản nợ mới':'New debt','Người ta nợ tớ':'They owe me','Tớ nợ người ta':'I owe them','Loại':'Type','Số tiền gốc':'Principal','Tiền lãi (tuỳ chọn)':'Interest (optional)','Hạn trả':'Due date','Tính vào số dư ví':'Apply to a wallet','Không tính vào ví':'Don’t touch any wallet','VD: Nam':'e.g. Nam','VD: 200k':'e.g. 200k','VD: 50k hoặc 5%':'e.g. 50k or 5%','VD: mượn đóng học phí':'e.g. borrowed for tuition','Khoản nợ không tính vào thống kê chi tiêu. Chọn ví nếu muốn số dư ví thay đổi theo.':'Debts don’t count as spending. Pick a wallet if its balance should change.','Số tiền chưa đúng, thử dạng 200k':'That amount doesn’t look right, try 200k','Tiền lãi chưa đúng, thử 50k hoặc 5%':'That interest doesn’t look right, try 50k or 5%','Tiền lãi chưa đúng':'That interest doesn’t look right','Đã lưu vào sổ nợ 📒':'Saved to Debts 📒','Số tiền chưa đúng':'That amount doesn’t look right','Đã trả hết, xong nợ 🎉':'Fully paid 🎉','Đã ghi lần trả ✓':'Payment logged ✓','Đã mở lại':'Reopened','Đã đánh dấu xong ✓':'Marked as settled ✓','Xoá khoản nợ này và toàn bộ lịch sử trả?':'Delete this debt and all its payments?','VD: chuyển khoản':'e.g. bank transfer','Còn lại:':'Left:','Lưu lần trả':'Save payment','✓ Đã xong':'✓ Settled','Hạn hôm nay':'Due today','Hạn ngày mai':'Due tomorrow','Không có khoản nợ nào. Nhẹ cả người 🎈':'No debts. What a relief 🎈','Chưa có khoản nào trả xong.':'Nothing settled yet.',
 'Nhóm':'Group','Nhóm mới':'New group','Công nợ với cậu':'Between you and them','nợ cậu':'owes you','Cậu nợ':'You owe','Xong ✓':'Done ✓','Sòng phẳng hết rồi 🎉':'All settled 🎉','Giữa các bạn khác':'Between the others','+ Thêm hoá đơn':'+ Add a bill','Hoá đơn':'Bills','Chưa có hoá đơn.':'No bills yet.','Sửa nhóm':'Edit group','Xoá nhóm':'Delete group','Nhóm đã bị xoá.':'This group was deleted.','Tên nhóm':'Group name','VD: Hội Đà Lạt':'e.g. The Đà Lạt crew','Thành viên':'Members','Lưu nhóm':'Save group','Đặt tên nhóm':'Give the group a name','Thêm ít nhất 1 người bạn nữa':'Add at least one more friend','Đã lưu nhóm 🍕':'Group saved 🍕','Xoá nhóm và toàn bộ hoá đơn của nhóm?':'Delete the group and all its bills?','Các khoản chi đã ghi vào chi tiêu vẫn giữ nguyên.':'Expenses already logged stay as they are.','Đã xoá nhóm':'Group deleted','Chưa có nhóm nào. Tạo nhóm để chia tiền đi ăn, đi chơi.':'No groups yet. Create one to split meals and outings.',
 'Sửa hoá đơn':'Edit bill','Tên hoá đơn':'Bill name','VD: Lẩu Thái tối thứ 7':'e.g. Saturday hotpot','Tổng tiền':'Total','VD: 1,2tr':'e.g. 1,2tr','Ai trả tiền?':'Who paid?','Một người trả':'One person','Nhiều người trả':'Several people','Cách chia':'How to split','Chia đều':'Equally','Theo từng người':'By person','Ghi phần của tớ vào chi tiêu':'Log my share as spending','Lưu hoá đơn':'Save bill','Mỗi người':'Each','Chọn người tham gia':'Pick who’s in','Đã chia':'Split','thiếu':'short','dư':'over','Gõ số tiền hoặc phần trăm, ví dụ 50%':'Type an amount or a percentage, e.g. 50%','Đặt tên hoá đơn':'Give the bill a name','Nhập tổng tiền':'Enter the total','Nhập số tiền mỗi người đã trả':'Enter what each person paid','Đã lưu hoá đơn 🧾':'Bill saved 🧾','Hoá đơn đã bị xoá.':'This bill was deleted.','Phần của cậu đã được ghi vào chi tiêu.':'Your share is logged as spending.','Người trả':'Paid it','✓ Đã trả':'✓ Paid','Chưa trả':'Not paid','Xoá hoá đơn':'Delete bill','Khoản chi phần của cậu cũng sẽ bị xoá.':'The expense for your share goes too.'});
ENRX.unshift(
 [/^(\S+) (Lì xì|Đám cưới|Sinh nhật|Đầy tháng|Tân gia|Tốt nghiệp|Phúng viếng|Dịp khác)$/,(m,e,o)=>e+' '+EN[o]],
 [/^v([\d.]+) · Rong Chơi$/,'v$1 · Out and About'],
 [/^Ngày (\d+)\/(\d+)$/,'Day $1 of $2'],[/^Ngày (\d+)$/,'Day $1'],[/^Ngày (\d\d\/\d\d\/\d{4})$/,'$1'],[/^(\d+) ngày$/,(m,n)=>n+(n==='1'?' day':' days')],[/^(\d+) hũ$/,(m,n)=>n+(n==='1'?' jar':' jars')],[/^(\d+) chuyến$/,(m,n)=>n+(n==='1'?' trip':' trips')],[/^(\d+) đang chạy$/,'$1 active'],[/^(\d+) người$/,(m,n)=>n+(n==='1'?' person':' people')],[/^(\d+) hoá đơn$/,(m,n)=>n+(n==='1'?' bill':' bills')],[/^Còn (\d+) ngày$/,'In $1 days'],[/^Còn (\d+) ngày nữa đi$/,'Leaving in $1 days'],[/^Tết còn (\d+) ngày$/,'Tết in $1 days'],[/^Mùng (\d+) Tết$/,'Day $1 of Tết'],[/^(?:Canh|Tân|Nhâm|Quý|Giáp|Ất|Bính|Đinh|Mậu|Kỷ) (Thân|Dậu|Tuất|Hợi|Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi) (\d{4})$/,(m,c,y)=>'Year of the '+{Thân:'Monkey',Dậu:'Rooster',Tuất:'Dog',Hợi:'Pig',Tý:'Rat',Sửu:'Buffalo',Dần:'Tiger',Mão:'Cat',Thìn:'Dragon',Tỵ:'Snake',Ngọ:'Horse',Mùi:'Goat'}[c]+' '+y],
 [/^Được trả (?!lại)(.+)$/,'Owed $1'],[/^Cần trả (.+)$/,'You owe $1'],[/^Được trả lại (.+)$/,'You get back $1'],[/^Cậu cần trả (.+)$/,'You owe $1'],[/^Cậu đã trả$/,'You paid'],[/^(.+) đã trả$/,(m,a)=>a.replace(/\bCậu\b/,'You')+' paid'],[/^đã trả (.+)$/,'paid $1'],[/^Đã trả (\S+)$/,'Paid $1'],[/^phần phải chịu (.+)$/,'owes $1'],[/^phần cậu (.+)$/,'your share $1'],[/^Phần (.+)$/,'Share $1'],[/^Quá hạn (\d+) ngày$/,(m,n)=>n+(n==='1'?' day':' days')+' overdue'],[/^Hạn (\d.+)$/,'Due $1'],
 [/^Còn ([^,]+(?:,\d+\S*)?), mỗi ngày khoảng (.+)$/,'$1 left, about $2 a day'],[/^Còn (.+), tiêu trong hôm nay$/,'$1 left for today'],[/^Còn dư (.+)$/,'$1 left over'],[/^Vượt ngân sách ([\d.,]+\S*)$/,'Over budget by $1'],
 [/^(\. \d+ ngày còn lại cậu tiêu nhẹ tay nha\.|\.)? ?(\d+) khoản lớn một lần \((.+)\) chỉ tính một lần\.$/,(m,a,n,v)=>(a&&a!=='.'?a.replace(/^\. (\d+) .+$/,'. $1 days left, go easy. '):a||'')+(n==='1'?'1 big one-off ('+v+') is counted once.':n+' big one-offs ('+v+') are counted once.')],
 [/^Chỉ cần (\d+) lần chuyển là xong\.$/,(m,n)=>n==='1'?'One transfer and you’re done.':'Only '+n+' transfers and you’re done.'],[/^Chia khoản cậu đã trả \((\d+)\)$/,'Split what you paid ($1)'],[/^Chọn những khoản cậu trả cho cả nhóm\. App chia đều (\d+) người, sổ của cậu chỉ còn giữ phần của cậu\.$/,'Pick what you paid for the group. It is split $1 ways and your book keeps only your share.'],[/^Chia (\d+) khoản$/,'Split $1'],[/^Gom (\d+) khoản$/,'Add $1'],[/^Đã gom (\d+) khoản vào chuyến ✓$/,'Added $1 to the trip ✓'],[/^Đã chia (\d+) khoản cho cả nhóm ✓$/,'Split $1 with the group ✓'],[/^Đã mở chuyến (.+) 🧳$/,'Trip “$1” is open 🧳'],[/^(.+) đang có tên trong khoản chung, chưa bỏ được$/,'$1 is in a shared bill, so can’t be removed yet'],
 [/^Tết trước cậu lì xì (.+)\. Tính trước cần bao nhiêu phong bao, đổi bao nhiêu tiền mới\.$/,'You gave $1 last Tết. Work out how many red envelopes and how much new cash you need.'],[/^Lì xì Tết (\d{4})$/,'Lucky money, Tết $1'],[/^tờ (.+)$/,'× $1'],[/^Mừng lại (.+)$/,'Give back $1'],[/^Đã ghi (.+) ✓$/,'Saved $1 ✓'],[/^Mừng (.+) lần trước (.+)$/,'Last time $1: $2'],
 [/^Nói kiểu: “(.+)”$/,'Say it like: “$1”'],[/^QR nhận tiền từ (.+)$/,'Payment QR for $1'],[/^Đã chép ([\d ]+) ✓$/,'Copied $1 ✓'],[/^Hoá đơn mới · (.+)$/,'New bill · $1'],[/^(.+) trả cậu$/,'$1 pays you'],[/^Cậu trả (.+)$/,'You pay $1'],[/^còn lại \/ (.+)$/,'left of $1'],[/^Xoá lần trả (.+)\?$/,'Delete the $1 payment?'],[/^Đã thanh toán xong với (.+) ✓$/,'Settled with $1 ✓'],[/^Khoản chi trong sổ trở lại đủ (.+)\.$/,'The expense goes back to the full $1.'],
 [/^Tổng các phần \((.+)\) chưa bằng tổng tiền \((.+)\)$/,'Shares add up to $1, but the total is $2'],[/^Tổng tiền đã trả \((.+)\) chưa bằng tổng hoá đơn \((.+)\)$/,'Payments add up to $1, but the bill is $2'],
 [/^🧧 Ghi vào Sổ mừng: mừng (.+)$/,'🧧 Add to Gifts: for $1'],[/^🧧 Ghi vào Sổ mừng: (.+) mừng cậu$/,'🧧 Add to Gifts: from $1']);

/* ===== 99-start.js ===== */
/* ---------- khởi động ---------- */
let afterLogin=null;   // v3.3: việc cần làm tiếp sau khi đăng nhập Google lại (vd mở màn xoá dữ liệu)
function postLogin(){if(afterLogin==='wipe'){afterLogin=null;setTimeout(gWipeSheet,350)}}
function start(){
  if(cfg&&cfg.mode==='demo'){cfg=null;['ct_cfg','ct_state','ct_queue'].forEach(k=>LS.del(k));S=blank();Q=[]}
  applySeason();if(lang==='en')setTimeout(()=>trAll(document.body),0);
  status=cfg?(cloud()?(qWait()?'pending':'ok'):cfg.mode):'local';
  const gc=gOn()?gCatch():null;
  if(gc&&gc.ok&&(!cfg||cfg.mode!=='google'))return gSetup();
  if(gc&&!gc.ok&&(!cfg||cfg.mode!=='google'))setTimeout(()=>toast(gc.error==='access_denied'?'Cậu chưa cho phép quyền nên chưa đăng nhập được':'Đăng nhập Google chưa thành công, thử lại nhé'),600);
  if(gc){if(gc.ok&&cfg&&cfg.mode==='google'&&LS.get('ct_gafter','')==='wipe')afterLogin='wipe';LS.del('ct_gafter')}
  // v3.4: Google đòi xác nhận sau khi người dùng chạm đồng bộ → mở màn chọn tài khoản
  const tap=LS.get('ct_gtap',0);LS.del('ct_gtap');
  if(gc&&!gc.ok&&cfg&&cfg.mode==='google'&&tap&&Date.now()-tap<120000&&/required|consent/.test(gc.error||''))return gAuth(false);
  // v3.4: mở app là hiện ngay dữ liệu trên máy. Chỉ tự chuyển qua Google khi còn thay đổi chưa gửi lên.
  if(cfg&&cfg.mode==='google'&&gOn()&&!gc&&!gTok()&&Q.length&&navigator.onLine&&Date.now()-LS.get('ct_gbounce',0)>120000)return gAuth(true);
  if(!cfg){G={step:'welcome',buf:'',first:'',err:''};return gate()}
  ensureRecurring();vaultRescue();
  if(pin&&cfg.mode!=='demo'){G={step:'unlock',buf:'',first:'',err:''};gate();sync()}else{document.body.classList.remove('gated');render();sync();postLogin()}
}
start();
}
