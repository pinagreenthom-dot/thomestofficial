# Thomest design system

Tinh thần: **thiên nhiên, sang trọng**. Ít chi tiết, nhiều khoảng thở, ảnh thật được để nguyên.
Mọi token nằm ở đầu `public/style.css` (`:root`). Sửa màu hay khoảng cách ở đó, không viết mã màu trực tiếp trong các phần khác.

## 1. Màu

Chỉ dùng 3 màu thương hiệu.

| Token | Mã | Tên | Vai trò |
|---|---|---|---|
| `--forest` | `#1C3E38` | Rừng | Chữ chính, nút, nền các mảng tối (Nguồn gốc, chân trang, dải chữ hero trên màn hình dọc) |
| `--cream` | `#EEE8D5` | Kem | Nền trang, chữ trên nền rừng, logo đặt trên ảnh |
| `--clay` | `#A56446` | Đất nung | Điểm nhấn, dùng ít |

Sắc độ dẫn xuất, chỉ pha từ 3 màu trên, không thêm màu mới:

| Token | Mã | Dùng cho |
|---|---|---|
| `--forest-deep` | `#132B27` | Trạng thái hover của nút rừng |
| `--cream-deep` | `#E5DCC4` | Nền phần Mua hàng, để tách khỏi nền kem |
| `--sage` | `#D9D7C5` (kem pha 10% rừng) | Nền chờ của phần đoạn kết, trùng tông vùng sáng của ảnh bóng hoa |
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
- Chữ đặt trên ảnh chỉ khi vùng ảnh bên dưới đủ trơn và tự đủ tương phản. Ví dụ ở hero: chữ kem trên tường gạch đạt trung bình 5,5 : 1, logo 4 : 1. Nếu không đạt thì đưa chữ ra ngoài ảnh (như thanh điều khiển TVC nằm dưới video).
- Không bo góc ảnh, không viền, không đổ bóng.
- Tinh thần ảnh: **tĩnh lặng và chăm sóc nhà**. Ánh sáng tự nhiên hoặc đèn vàng dịu, tông ấm trung tính (gỗ, đá, gốm, vải), cây lá, bóng nắng. Không ảnh đông người, không màu gắt.
- Ảnh nền đã dùng: tường gạch đất nung (hero), rừng tối (phần TVC, chữ kem đạt tối thiểu 9 : 1 sau khi cắt bỏ dải trời ở mép trên), bóng bàn tay cầm hoa (đoạn kết, chữ rừng đạt tối thiểu 4,1 : 1, 99% diện tích trên 4,6 : 1).
- Ảnh minh họa Tầm nhìn / Sứ mệnh: gian bếp gỗ đèn ấm, gian bếp đá và gỗ, lá xô thơm. Dùng khung dọc 2 : 3 (ảnh lá 3 : 4), xếp so le, không đặt chữ lên.

## 3. Logo

- Logo Thomest đặt **thẳng trên ảnh hero**, ở giữa thanh điều hướng, màu kem, không có khung hay nền.
- Khi cuộn qua ảnh, thanh điều hướng chuyển ngay sang nền kem và logo sang màu rừng, giữ nguyên cỡ.
- Chỉ đặt logo lên vùng ảnh trơn (tường, trời, mặt bàn), không đè lên sản phẩm hay chi tiết rối.
- Không kéo méo, không đổi màu ngoài kem và rừng, không thêm hiệu ứng.
- Cỡ: 150–236px trên máy tính, 104–150px trên điện thoại.

## 4. Chữ

| Vai trò | Font | Ghi chú |
|---|---|---|
| Tiêu đề | Feature Display Light, có nghiêng | Chữ hoa thường, khoảng cách chữ -0,02em |
| Nội dung | Inter 400, 16–17px | Dòng 1,6 |
| Eyebrow | Inter 13px, IN HOA, giãn 0,16em | Luôn có gạch ngang đất nung 32px phía trước |
| Câu tiếng Anh ngắn | SS Flora | Không dùng cho tiếng Việt (font thiếu dấu) |

Chữ nghiêng dùng để nhấn một hai từ trong tiêu đề, không nghiêng cả câu.

## 5. Bố cục và khoảng cách

- Lề hai bên `--pad`: 20–56px. Khoảng cách giữa các phần `--gap`: 88–184px.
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

- Mức lấn `--lap`: 96–200px (18% chiều cao màn hình), đạt đủ sau khi phần sau đi thêm 60% chiều cao màn hình, rồi hai phần cuộn cùng nhau. Áp dụng cho mọi phần từ Về Thomest trở đi và chân trang.
- Đáy mỗi phần chừa thêm đúng `--lap` khoảng trống để phần sau lấn vào mà không che nội dung.
- Nội dung của phần mới (eyebrow, tiêu đề, ảnh, thẻ sản phẩm, các bước) hiện dần: mờ sang rõ, trượt lên 36px trong 1,1 giây, các mục trong danh sách trễ nhau 0,12 giây.
- Đường cong `--ease` (`cubic-bezier(.16,1,.3,1)`). Bấm menu thì cuộn mượt tới phần đó.
- Không phóng to hay thu nhỏ ảnh, không hiệu ứng khi tải trang.
- Người dùng bật giảm chuyển động: tắt hết (không lấn, không hiện dần, không cuộn mượt).
- Mỗi phần phải có nền đặc (kem, kem đậm hoặc rừng) để che được phần phía trước.

## 8. Thứ tự trang

1. Hero: ảnh tường gạch, logo trên ảnh.
2. Về Thomest: câu trích căn giữa màn hình; Tầm nhìn (ảnh bếp gỗ trái, chữ phải) và Sứ mệnh (chữ trái kèm ảnh lá, ảnh bếp đá phải) xếp so le trên lưới 12 cột.
3. Nguồn gốc: nền ảnh rừng, TVC bên trái, 4 bước xếp dọc bên phải.
4. Sản phẩm: 3 thẻ.
5. Mua hàng.
6. Đoạn kết "From Homecare to Selfcare": chữ đặt thẳng trên ảnh bóng hoa, trên điện thoại vẫn giữ chữ trên ảnh và dịch khung ảnh để thấy bàn tay cầm hoa.
7. Chân trang.

## 9. Thiết bị

- Màn hình ngang (máy tính, iPad ngang, điện thoại ngang): ảnh hero tràn khung, lùi sang trái 12vw, cao theo đúng tỉ lệ ảnh nên không bao giờ cắt đáy ảnh (hero có thể dài hơn màn hình). Chữ đặt trên mảng tường gạch bên phải.
- Màn hình dọc (điện thoại, iPad dọc): ảnh hero ở trên, logo vẫn nằm trên ảnh; tiêu đề ở dải nền rừng bên dưới.
- Từ 900px trở xuống và điện thoại nằm ngang: thanh điều hướng gọn (Menu, logo giữa, Giỏ hàng).
