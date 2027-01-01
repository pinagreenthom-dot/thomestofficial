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

Đất nung hiện dùng ở: chữ nghiêng trong tên sản phẩm, gạch ngang trước eyebrow, gạch chân khi hover, ngôi sao ở phần Nguồn gốc, nền vùng chọn chữ.

## 2. Ảnh

- **Tuyệt đối không phủ lớp màu, gradient hay làm tối lên ảnh hoặc video.** Ảnh hiện nguyên bản.
- Chữ đặt trên ảnh chỉ khi vùng ảnh bên dưới đủ trơn và tự đủ tương phản. Ví dụ ở hero: chữ kem trên tường gạch đạt trung bình 5,5 : 1, logo 4 : 1. Nếu không đạt thì đưa chữ ra ngoài ảnh (như ba ảnh Thơm, Sạch, An và thanh điều khiển TVC).
- Không bo góc ảnh, không viền, không đổ bóng.
- Ảnh lifestyle ưu tiên chất liệu tự nhiên: gạch đất nung, gỗ, trái cây, ánh sáng ban ngày.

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
- Nút vuông góc, không bo tròn, cao tối thiểu 44–56px.
- Vùng bấm tối thiểu 44 × 44px.

## 6. Chuyển động

- **Không dùng chuyển động.** Không animation, không transition, không phóng to/thu nhỏ khi hover, không cuộn mượt.
- Thay đổi trạng thái (hover nút, mở menu, thanh điều hướng đổi màu) diễn ra tức thì.
- TVC vẫn tự phát khi cuộn tới, vì đó là nội dung video chứ không phải hiệu ứng giao diện.

## 7. Thiết bị

- Màn hình ngang (máy tính, iPad ngang, điện thoại ngang): ảnh hero tràn khung, lùi sang trái 12vw, cao theo đúng tỉ lệ ảnh nên không bao giờ cắt đáy ảnh (hero có thể dài hơn màn hình). Chữ đặt trên mảng tường gạch bên phải.
- Màn hình dọc (điện thoại, iPad dọc): ảnh hero ở trên, logo vẫn nằm trên ảnh; tiêu đề ở dải nền rừng bên dưới.
- Từ 900px trở xuống và điện thoại nằm ngang: thanh điều hướng gọn (Menu, logo giữa, Giỏ hàng).
