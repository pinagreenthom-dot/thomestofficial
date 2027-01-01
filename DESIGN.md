# Thomest design system

Tinh thần: **thiên nhiên, sang trọng**. Ít chi tiết, nhiều khoảng thở, ảnh thật được để nguyên.
Mọi token nằm ở đầu `public/style.css` (`:root`). Sửa màu hay khoảng cách ở đó, không viết mã màu trực tiếp trong các phần khác.

## 1. Màu

Chỉ dùng 3 màu thương hiệu.

| Token | Mã | Tên | Vai trò |
|---|---|---|---|
| `--forest` | `#1C3E38` | Rừng | Chữ chính, nút, nền các mảng tối (Nguồn gốc, chân trang, dải chữ hero trên màn hình dọc) |
| `--cream` | `#EEE8D5` | Kem | Nền trang, chữ trên nền rừng |
| `--clay` | `#A56446` | Đất nung | Điểm nhấn, dùng ít |

Sắc độ dẫn xuất, chỉ pha từ 3 màu trên, không thêm màu mới:

| Token | Mã | Dùng cho |
|---|---|---|
| `--forest-deep` | `#132B27` | Trạng thái hover của nút rừng |
| `--cream-deep` | `#E5DCC4` | Nền phần Mua hàng, để tách khỏi nền kem |
| `--sand` | `#EBDBCC` | Nền phần đoạn kết, trùng màu mép ảnh bóng hoa để ảnh liền với nền |
| `--line` | rừng 20% | Đường kẻ trên nền kem |
| `--line-dark` | kem 30% | Đường kẻ trên nền rừng |

**Tỉ lệ:** khoảng 60% kem, 30% rừng, 10% đất nung.

**Độ tương phản (WCAG):**

| Cặp | Tỉ lệ | Được dùng cho |
|---|---|---|
| Rừng trên kem | 9,6 : 1 | Mọi cỡ chữ |
| Kem trên rừng | 9,6 : 1 | Mọi cỡ chữ |
| Đất nung trên kem | 3,8 : 1 | Chỉ chữ lớn từ 24px, hoặc chi tiết trang trí (gạch ngang, gạch chân, ngôi sao) |
| Kem trên đất nung | 3,8 : 1 | Chỉ chữ lớn từ 24px |
| Rừng trên đất nung | 2,5 : 1 | **Không dùng** |

Đất nung hiện dùng ở: chữ nghiêng trong tên sản phẩm, gạch ngang trước eyebrow, gạch chân khi hover, nền vùng chọn chữ.

## 2. Ảnh

- **Tuyệt đối không phủ lớp màu, gradient hay làm tối lên ảnh hoặc video.** Ảnh hiện nguyên bản.
- Chữ đặt trên ảnh chỉ khi vùng ảnh bên dưới đủ trơn và tự đủ tương phản. Ví dụ ở hero: chữ rừng trên mảng tường kem góc trái đạt trung bình 7,4 : 1, chỗ kém nhất trên 4,9 : 1. Ảnh sáng thì dùng chữ rừng, ảnh tối thì dùng chữ kem. Nếu không đạt thì đưa chữ ra ngoài ảnh (như thanh điều khiển TVC nằm dưới video).
- Không bo góc ảnh, không viền, không đổ bóng.
- Tinh thần ảnh: **tĩnh lặng và chăm sóc nhà**. Ánh sáng tự nhiên hoặc đèn vàng dịu, tông ấm trung tính (gỗ, đá, gốm, vải), cây lá, bóng nắng. Không ảnh đông người, không màu gắt.
- Ảnh nền đã dùng: bậu cửa sổ đầy nắng nền kem (hero), lá tối mờ (phần TVC, chữ kem đạt tối thiểu 5,7 : 1 ở mọi khung màn hình), bóng bàn tay cầm hoa trên tường be (đoạn kết, giữ nguyên khung 4 : 3, không cắt; chữ rừng trên nửa trái đạt tối thiểu 7,2 : 1).
- Ảnh minh họa Tầm nhìn / Sứ mệnh: gian bếp gỗ đèn ấm, gian bếp đá và gỗ, lá xô thơm. Dùng khung dọc 2 : 3 (ảnh lá 3 : 4), xếp so le, không đặt chữ lên.

## 3. Logo

- Logo Thomest đặt **thẳng trên ảnh hero**, ở giữa thanh điều hướng, không có khung hay nền. Màu logo theo ảnh: ảnh hero hiện tại sáng nên logo và menu màu rừng.
- Khi cuộn qua ảnh, thanh điều hướng chuyển ngay sang nền kem, logo giữ màu rừng và giữ nguyên cỡ.
- Chỉ đặt logo lên vùng ảnh trơn (tường, trời, mặt bàn), không đè lên sản phẩm hay chi tiết rối.
- Không kéo méo, không đổi màu ngoài kem và rừng, không thêm hiệu ứng.
- Cỡ chuẩn web: rộng 160px (cao 30px) trên máy tính, 122px (cao 23px) từ 900px trở xuống, 117px trên điện thoại nằm ngang.

## 4. Chữ

| Vai trò | Font | Ghi chú |
|---|---|---|
| Tiêu đề | Feature Display Light, có nghiêng | Chữ hoa thường, khoảng cách chữ -0,02em |
| Nội dung | Inter 400, 16–17px | Dòng 1,6 |
| Eyebrow | Inter 13px, IN HOA, giãn 0,16em | Luôn có gạch ngang đất nung 32px phía trước |
| Câu tiếng Anh ngắn | SS Flora | Không dùng cho tiếng Việt (font thiếu dấu) |

Chữ nghiêng dùng để nhấn một hai từ trong tiêu đề, không nghiêng cả câu.

## 5. Bố cục và khoảng cách

- Lề hai bên `--pad`: 20–56px. Khoảng đệm trên và dưới của mọi phần dùng chung `--gap`: 72–144px (9vw); đáy mỗi phần cộng thêm `--lap` cho phần sau lấn vào. Câu trích Về Thomest căn giữa theo chiều ngang, trên và dưới cũng chỉ cách `--gap`.
- Đường kẻ mảnh 1px thay cho khung và hộp.
- Vùng bấm tối thiểu 44 × 44px.

## 6. Nút

Hai loại, hai cỡ. **Kích thước cố định, không co giãn theo độ dài chữ.** Chữ trên nút phải vừa khung; chữ dài hơn thì viết ngắn lại, không nới nút.

| Loại | Nền sáng (kem) | Trên ảnh hoặc nền rừng (`.on-dark`) | Dùng cho |
|---|---|---|---|
| Primary `.btn-primary` | Nền rừng, chữ kem. Hover: rừng đậm | Nền kem, chữ rừng. Hover: trong suốt, viền và chữ kem | Hành động chính, mỗi khu vực tối đa một nút |
| Secondary `.btn-secondary` | Trong suốt, viền 1px rừng, chữ rừng. Hover: nền rừng, chữ kem | Viền và chữ kem. Hover: nền kem, chữ rừng | Hành động phụ, lặp lại (Thêm vào giỏ) |

| Cỡ | Rộng × cao | Chữ | Dùng cho |
|---|---|---|---|
| M (mặc định) | 180 × 48px | Inter 15px | Xem sản phẩm, Thêm vào giỏ |
| L `.btn-l` | 280 × 56px | Inter 16px | Nút chốt cuối luồng: Nhắn Thomest trên Facebook |

- Vuông góc, không bo tròn, không đổ bóng, không icon.
- Trên màn hẹp hơn nút, nút thu về đúng bề rộng màn (`max-width:100%`), không rộng ra theo chữ.
- Chuyển màu khi hover: 0,3 giây.

## 7. Chuyển động

Chuyển cảnh giữa các phần: **không ghim phần nào**. Phần đang xem cuộn lên bình thường, cùng lúc phần sau đi lên nhanh hơn, nên mép trên của nó trượt lên lấn vào đáy phần đang xem.

- Mức lấn `--lap`: 96–200px (18% chiều cao màn hình), đạt đủ sau khi phần sau đi thêm 60% chiều cao màn hình, rồi hai phần cuộn cùng nhau. Áp dụng cho mọi phần từ Nguồn gốc trở đi và chân trang. Phần Về Thomest không lấn lên hero, để ảnh hero luôn hiện trọn đáy hai chai.
- Đáy mỗi phần chừa thêm đúng `--lap` khoảng trống để phần sau lấn vào mà không che nội dung.
- Chuyển cảnh tính theo chiều cao màn hình đã chốt, không theo thanh địa chỉ co giãn trên điện thoại, để các phần không giật khi thanh địa chỉ ẩn hiện.
- Không đặt `will-change` cố định cho các phần cao; trình duyệt chỉ tách lớp khi phần đó đang trượt, để tiết kiệm bộ nhớ trên iPhone.
- Nội dung của phần mới (eyebrow, tiêu đề, ảnh, thẻ sản phẩm, các bước) hiện dần: mờ sang rõ, trượt lên 36px trong 1,1 giây, các mục trong danh sách trễ nhau 0,12 giây.
- Đường cong `--ease` (`cubic-bezier(.16,1,.3,1)`). Bấm menu thì cuộn mượt tới phần đó.
- Không phóng to hay thu nhỏ ảnh, không hiệu ứng khi tải trang.
- Người dùng bật giảm chuyển động: tắt hết (không lấn, không hiện dần, không cuộn mượt).
- Mỗi phần phải có nền đặc (kem, kem đậm hoặc rừng) để che được phần phía trước.

## 8. Thứ tự trang

1. Hero: ảnh hai chai trên bậu cửa sổ, logo trên ảnh, chữ ở mảng tường trống góc trên bên trái.
2. Về Thomest: câu trích căn giữa màn hình; Tầm nhìn (ảnh bếp gỗ trái, chữ phải) và Sứ mệnh (chữ trái kèm ảnh lá, ảnh bếp đá phải) xếp so le trên lưới 12 cột.
3. Nguồn gốc: nền ảnh lá tối mờ, TVC bên trái, 4 bước xếp dọc bên phải.
4. Sản phẩm: 3 thẻ.
5. Mua hàng.
6. Đoạn kết "From Homecare to Selfcare": ảnh bóng hoa giữ nguyên khung, chữ đặt thẳng trên nửa trái ảnh; từ 900px trở xuống chữ nằm trên nền `--sand`, ảnh đặt ngay bên dưới.
7. Chân trang.

## 9. Thiết bị

- Màn hình ngang (máy tính, iPad ngang, điện thoại ngang): ảnh hero tràn đúng bề ngang, cao theo đúng tỉ lệ ảnh (không cắt, không phóng to) để hai chai giữ cỡ vừa; hero có thể thấp hơn màn hình. Chữ rừng đặt trên mảng tường trống góc trên bên trái, rộng tối đa 27vw để không chạm chai bên trái.
- Màn hình dọc (điện thoại, iPad dọc): ảnh hero cắt dọc quanh hai chai ở trên, logo vẫn nằm trên ảnh; tiêu đề chữ kem ở dải nền rừng bên dưới.
- Từ 900px trở xuống và điện thoại nằm ngang: thanh điều hướng gọn (Menu, logo giữa, Giỏ hàng).
