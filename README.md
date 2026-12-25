# TH01 - Ứng dụng ghi chú đa màn hình MY DIARY

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- MSSV: CD-CNTT18A03
- Lớp: CD-CNTT18A
- Môn học: Lập trình ứng dụng di động
- Bài thực hành: TH01 - Giao diện ứng dụng ghi chú đa màn hình
- Tên ứng dụng: MY DIARY
- GitHub: [dianh2456](https://github.com/dianh2456)
- Repository: https://github.com/dianh2456/TH01-MyDiary-DuyAnh

## 2. Giới thiệu bài thực hành

Trong bài thực hành TH01, em xây dựng một ứng dụng ghi chú cá nhân bằng React Native và Expo.

Ứng dụng có tên là MY DIARY, được sử dụng để ghi lại những công việc cần làm, kế hoạch học tập, ý tưởng và những hoạt động trong cuộc sống hằng ngày.

Em lựa chọn giao diện có màu sắc nhẹ nhàng, sử dụng các thẻ ghi chú nhiều màu để dễ dàng phân biệt từng nội dung. Các ghi chú được sắp xếp theo dạng lưới để người dùng có thể xem được nhiều thông tin trên màn hình điện thoại.

Ngoài các chức năng cơ bản theo yêu cầu của bài thực hành, ứng dụng còn có chức năng tìm kiếm, phân loại và ghim ghi chú quan trọng.

## 3. Mục tiêu thực hiện

- Xây dựng ứng dụng React Native có ba màn hình.
- Sử dụng các component cơ bản để thiết kế giao diện.
- Quản lý trạng thái bằng useState.
- Truyền dữ liệu giữa các component thông qua props.
- Xử lý sự kiện khi người dùng tương tác với ứng dụng.
- Tách các thành phần giao diện để có thể tái sử dụng.
- Kiểm tra dữ liệu nhập vào và xử lý các trường hợp không hợp lệ.
- Thực hành sử dụng trợ lý AI trên hệ thống PLAI.

## 4. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng ứng dụng di động |
| JavaScript | Xử lý logic của ứng dụng |
| Expo | Khởi tạo và chạy dự án |
| Expo Go | Chạy ứng dụng trên điện thoại |
| Visual Studio Code | Soạn thảo mã nguồn |
| Git và GitHub | Quản lý và lưu trữ mã nguồn |
| PLAI | Hỗ trợ học tập và nộp bài |

## 5. Các chức năng đã xây dựng

### 5.1. Màn hình danh sách ghi chú

- Hiển thị danh sách ghi chú bằng FlatList.
- Hiển thị số lượng ghi chú hiện có.
- Hiển thị số lượng ghi chú đã ghim.
- Tìm kiếm theo tiêu đề hoặc nội dung.
- Lọc ghi chú theo danh mục.
- Ghim ghi chú quan trọng lên đầu danh sách.
- Hiển thị thông báo khi danh sách trống.
- Chuyển sang màn hình thêm ghi chú.
- Chuyển sang màn hình chi tiết khi chọn một ghi chú.

### 5.2. Màn hình thêm và chỉnh sửa ghi chú

- Nhập tiêu đề và nội dung.
- Lựa chọn màu sắc cho ghi chú.
- Phân loại ghi chú theo học tập, cá nhân, ý tưởng và công việc.
- Kiểm tra tiêu đề và nội dung trước khi lưu.
- Thêm ghi chú mới vào danh sách.
- Chỉnh sửa thông tin của ghi chú đã có.
- Hủy thao tác và quay lại màn hình trước.

### 5.3. Màn hình chi tiết ghi chú

- Hiển thị tiêu đề và nội dung đầy đủ.
- Hiển thị ngày tạo và thời gian cập nhật.
- Hiển thị số lượng ký tự.
- Hiển thị trạng thái ghim.
- Cho phép chỉnh sửa ghi chú.
- Cho phép xóa ghi chú.
- Hiển thị hộp thoại xác nhận trước khi xóa.
- Quay về màn hình danh sách.

### 5.4. Phạm vi hoàn thành

Các chức năng chính của TH01 đã được triển khai trong mã nguồn.

Ứng dụng hiện quản lý dữ liệu bằng useState. Chức năng lưu dữ liệu lâu dài trên thiết bị chưa được triển khai trong bài này.

## 6. Cấu trúc thư mục dự án

```text
th01-notes/
├── images/
│   ├── 01-trang-chu.png
│   ├── 02-them-ghi-chu.png
│   ├── 03-danh-sach.png
│   ├── 04-chi-tiet.png
│   ├── 05-chinh-sua.png
│   ├── 06-tim-kiem.png
│   ├── 07-canh-bao.png
│   └── 08-xoa-ghi-chu.png
├── src/
│   ├── components/
│   │   └── NoteCard.js
│   ├── screens/
│   │   ├── NotesListScreen.js
│   │   ├── NoteDetailScreen.js
│   │   └── NoteFormScreen.js
│   └── ui.js
├── .gitignore
├── App.js
├── app.json
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

### Chức năng của các tập tin

| Tập tin | Chức năng |
|---|---|
| App.js | Quản lý trạng thái, dữ liệu và điều hướng |
| index.js | Khởi động ứng dụng |
| app.json | Cấu hình dự án Expo |
| package.json | Khai báo thư viện |
| NoteCard.js | Component hiển thị từng ghi chú |
| NotesListScreen.js | Màn hình danh sách |
| NoteDetailScreen.js | Màn hình chi tiết |
| NoteFormScreen.js | Màn hình thêm và chỉnh sửa |
| ui.js | Khai báo giao diện và các thành phần dùng chung |
| images | Lưu hình ảnh minh chứng |

## 7. Phân tích một số đoạn mã chính

### 7.1. Quản lý trạng thái

```javascript
const [notes, setNotes] = useState([]);
const [screen, setScreen] = useState('list');
const [selectedId, setSelectedId] = useState(null);

const nextId = useRef(1);
```

Em sử dụng useState để quản lý danh sách ghi chú, màn hình hiện tại và mã ghi chú đang được chọn.

Danh sách ghi chú được đặt trong App.js để các màn hình có thể sử dụng chung dữ liệu.

useRef được sử dụng để tạo mã riêng cho từng ghi chú trong phiên làm việc.

### 7.2. Thêm ghi chú

```javascript
const newNote = {
  id: nextId.current,
  ...data,
  pinned: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

nextId.current += 1;

setNotes((oldNotes) => [
  newNote,
  ...oldNotes,
]);
```

Khi người dùng lưu ghi chú, ứng dụng tạo một đối tượng mới chứa thông tin vừa nhập và thêm vào đầu danh sách.

### 7.3. Hiển thị danh sách bằng FlatList

```jsx
<FlatList
  data={filteredNotes}
  numColumns={columns}
  keyExtractor={(item) => String(item.id)}
  renderItem={({ item }) => (
    <NoteCard
      note={item}
      onOpen={onOpen}
      onPin={onPin}
    />
  )}
/>
```

Em sử dụng FlatList để hiển thị danh sách ghi chú và tách NoteCard thành một component riêng.

Mỗi ghi chú có một id riêng để React xác định các phần tử trong danh sách.

### 7.4. Điều hướng và truyền dữ liệu

```javascript
function openNote(id) {
  setSelectedId(id);
  setScreen('detail');
}
```

Khi người dùng chọn một ghi chú, ứng dụng lưu id của ghi chú đó và chuyển sang màn hình chi tiết.

```javascript
const selectedNote = notes.find(
  (item) => item.id === selectedId
);
```

Hàm find() giúp tìm đúng ghi chú cần hiển thị dựa trên id đã chọn.

### 7.5. Cập nhật ghi chú

```javascript
const updatedNote = {
  ...selectedNote,
  ...data,
  updatedAt: new Date().toISOString(),
};

setNotes((oldNotes) =>
  oldNotes.map((item) =>
    item.id === selectedId
      ? updatedNote
      : item
  )
);
```

Em sử dụng map() để tạo một danh sách mới, trong đó chỉ ghi chú có id phù hợp được cập nhật. Các ghi chú còn lại được giữ nguyên.

### 7.6. Tìm kiếm ghi chú

```javascript
const keyword = search.trim().toLowerCase();

const matchedSearch =
  item.title.toLowerCase().includes(keyword) ||
  item.content.toLowerCase().includes(keyword);
```

Người dùng có thể tìm kiếm ghi chú theo tiêu đề hoặc nội dung. Việc chuyển dữ liệu về chữ thường giúp quá trình tìm kiếm không phân biệt chữ hoa và chữ thường.

### 7.7. Ghim ghi chú

```javascript
function togglePin(id) {
  setNotes((oldNotes) =>
    oldNotes.map((item) =>
      item.id === id
        ? {
            ...item,
            pinned: !item.pinned,
          }
        : item
    )
  );
}
```

Chức năng này giúp người dùng đánh dấu những ghi chú quan trọng. Các ghi chú được ghim sẽ được ưu tiên hiển thị ở đầu danh sách.

### 7.8. Kiểm tra dữ liệu đầu vào

```javascript
if (title.trim() === '') {
  Alert.alert(
    'Thiếu tiêu đề',
    'Vui lòng nhập tiêu đề ghi chú.'
  );
  return;
}

if (content.trim() === '') {
  Alert.alert(
    'Thiếu nội dung',
    'Vui lòng nhập nội dung ghi chú.'
  );
  return;
}
```

Em sử dụng trim() để kiểm tra trường hợp người dùng bỏ trống hoặc chỉ nhập khoảng trắng.

Nếu dữ liệu chưa hợp lệ, ứng dụng sẽ hiển thị thông báo và dừng thao tác lưu.

### 7.9. Xóa ghi chú

```javascript
function deleteNote() {
  Alert.alert(
    'Xóa ghi chú',
    'Bạn có chắc chắn muốn xóa ghi chú này không?',
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
      },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: () => {
          setNotes((oldNotes) =>
            oldNotes.filter(
              (item) => item.id !== selectedId
            )
          );

          goHome();
        },
      },
    ]
  );
}
```

Ứng dụng yêu cầu xác nhận trước khi xóa để hạn chế việc người dùng vô tình xóa nhầm ghi chú.

## 8. Hướng dẫn cài đặt và chạy ứng dụng

### 8.1. Chuẩn bị môi trường

- Node.js
- Visual Studio Code
- Git
- Expo Go trên điện thoại Android hoặc iOS

### 8.2. Tải mã nguồn

```bash
git clone https://github.com/dianh2456/th01-notes.git
```

### 8.3. Di chuyển vào thư mục dự án

```bash
cd th01-notes
```

### 8.4. Cài đặt thư viện

```bash
npm install
```

### 8.5. Khởi động ứng dụng

```bash
npx expo start
```

Nếu cần xóa bộ nhớ đệm khi khởi động lại, sử dụng lệnh sau.

```bash
npx expo start -c
```

Trường hợp điện thoại và máy tính sử dụng hai mạng khác nhau, có thể sử dụng chế độ tunnel.

```bash
npx expo start --tunnel
```

### 8.6. Chạy trên điện thoại

- Mở Expo Go trên điện thoại Android hoặc sử dụng Camera trên iPhone.
- Quét mã QR được hiển thị trong Terminal.
- Chờ ứng dụng tải hoàn tất.
- Thực hiện các chức năng của ứng dụng.

## 9. Hình ảnh minh chứng

### 9.1. Giao diện ban đầu

Màn hình chính khi chưa có ghi chú.

<p align="center">
  <img src="images/01-trang-chu.png" width="300" alt="Trang chủ">
</p>

### 9.2. Thêm ghi chú mới

Người dùng nhập tiêu đề, nội dung, lựa chọn màu sắc và danh mục.

<p align="center">
  <img src="images/02-them-ghi-chu.png" width="300" alt="Thêm ghi chú">
</p>

### 9.3. Danh sách ghi chú

Các ghi chú được sắp xếp theo dạng lưới và sử dụng nhiều màu sắc khác nhau.

<p align="center">
  <img src="images/03-danh-sach.png" width="300" alt="Danh sách ghi chú">
</p>

### 9.4. Chi tiết ghi chú

Màn hình hiển thị đầy đủ thông tin của ghi chú được chọn.

<p align="center">
  <img src="images/04-chi-tiet.png" width="300" alt="Chi tiết ghi chú">
</p>

### 9.5. Chỉnh sửa ghi chú

Người dùng có thể thay đổi tiêu đề, nội dung, màu sắc và danh mục.

<p align="center">
  <img src="images/05-chinh-sua.png" width="300" alt="Chỉnh sửa ghi chú">
</p>

### 9.6. Tìm kiếm ghi chú

Danh sách được lọc dựa trên từ khóa người dùng nhập vào.

<p align="center">
  <img src="images/06-tim-kiem.png" width="300" alt="Tìm kiếm ghi chú">
</p>

### 9.7. Kiểm tra dữ liệu trống

Ứng dụng hiển thị thông báo khi người dùng chưa nhập tiêu đề.

<p align="center">
  <img src="images/07-canh-bao.png" width="300" alt="Cảnh báo nhập thiếu">
</p>

### 9.8. Xác nhận xóa ghi chú

Ứng dụng hiển thị hộp thoại xác nhận trước khi xóa dữ liệu.

<p align="center">
  <img src="images/08-xoa-ghi-chu.png" width="300" alt="Xác nhận xóa">
</p>

## 10. Kiểm thử ứng dụng

### 10.1. Môi trường thực hiện

- Hệ điều hành máy tính: Windows.
- Phần mềm lập trình: Visual Studio Code.
- Môi trường phát triển: React Native và Expo.
- Công cụ chạy thử: Expo Go trên điện thoại.

### 10.2. Các trường hợp kiểm thử

| STT | Nội dung | Cách thực hiện | Kết quả mong đợi |
|---|---|---|---|
| 1 | Khởi động | Quét mã QR | Hiển thị trang chủ |
| 2 | Thêm ghi chú | Nhập đủ dữ liệu và lưu | Ghi chú xuất hiện trong danh sách |
| 3 | Hiển thị danh sách | Tạo nhiều ghi chú | Hiển thị đầy đủ các ghi chú |
| 4 | Xem chi tiết | Chọn hai ghi chú khác nhau | Hiển thị đúng từng nội dung |
| 5 | Chỉnh sửa | Thay đổi tiêu đề và lưu | Chỉ ghi chú được chọn thay đổi |
| 6 | Tìm kiếm | Nhập từ khóa | Hiển thị kết quả phù hợp |
| 7 | Kiểm tra dữ liệu | Bỏ trống tiêu đề | Hiển thị cảnh báo |
| 8 | Xác nhận xóa | Nhấn nút Xóa | Hiển thị hộp thoại xác nhận |
| 9 | Hủy xóa | Chọn Hủy bỏ | Ghi chú được giữ nguyên |
| 10 | Đồng ý xóa | Chọn Đồng ý | Ghi chú được xóa khỏi danh sách |
| 11 | Ghim ghi chú | Nhấn biểu tượng ngôi sao | Ghi chú được đưa lên đầu |
| 12 | Danh sách trống | Xóa toàn bộ ghi chú thử nghiệm | Hiển thị thông báo chưa có ghi chú |

### 10.3. Kết quả thực hiện

Ứng dụng đã khởi động thành công trên điện thoại bằng Expo Go.

Các chức năng được kiểm tra thông qua quá trình sử dụng ứng dụng và đối chiếu với hình ảnh minh chứng tại mục 9. Những trường hợp chưa thực hiện cần được kiểm thử thêm trước khi xác nhận nộp bài.

## 11. Quá trình thực hành và sử dụng AI trên PLAI

### 11.1. Khó khăn trong quá trình làm bài

Trong quá trình xây dựng ứng dụng, em gặp lỗi cú pháp JSX liên quan đến các thẻ View, Text và Pressable.

Ban đầu, Visual Studio Code hiển thị khá nhiều lỗi khiến em khó xác định nguyên nhân. Em đã kiểm tra lại mã nguồn, cập nhật các tập tin và sử dụng mục Problems để theo dõi những lỗi còn tồn tại.

Sau khi xử lý, em khởi động lại Expo và chạy được ứng dụng trên điện thoại.

### 11.2. Nội dung đã hỏi Gemini trên PLAI

Sau khi chạy được ứng dụng, em đã sử dụng trợ lý AI trên PLAI để tìm hiểu thêm về cách quản lý trạng thái và truyền dữ liệu giữa các màn hình.

Nội dung câu hỏi của em tập trung vào những vấn đề sau.

- Cách kiểm tra việc quản lý state trong ứng dụng.
- Cách truyền id giữa các màn hình.
- Cách tránh chỉnh sửa hoặc xóa nhầm ghi chú.
- Cách kiểm tra dữ liệu trước khi lưu.

### 11.3. Những kiến thức tiếp thu được

Qua phần hướng dẫn của Gemini, em hiểu rõ hơn lý do nên quản lý danh sách ghi chú tại component cha để các màn hình sử dụng chung dữ liệu.

Em cũng hiểu thêm về cách sử dụng các phương thức xử lý mảng trong JavaScript.

- find() dùng để tìm ghi chú theo id.
- map() dùng để cập nhật ghi chú được chọn.
- filter() dùng để loại bỏ ghi chú cần xóa.
- trim() dùng để kiểm tra dữ liệu nhập vào sau khi loại bỏ khoảng trắng.

Ngoài ra, việc sử dụng Alert trước khi xóa giúp hạn chế trường hợp người dùng vô tình xóa mất dữ liệu.

### 11.4. Đối chiếu với mã nguồn

Trong ứng dụng của em, danh sách ghi chú được quản lý trong App.js. Các màn hình nhận dữ liệu và hàm xử lý thông qua props.

Gemini có đưa ra ví dụ sử dụng React Navigation để truyền id. Trong bài này, em sử dụng state để quản lý màn hình hiện tại và selectedId để xác định ghi chú đang được chọn.

Cách thực hiện này phù hợp với ứng dụng có ba màn hình và giúp em theo dõi được quá trình thay đổi dữ liệu.

Qua việc trao đổi với trợ lý AI và đối chiếu lại mã nguồn, em hiểu rõ hơn cách các chức năng hoạt động cũng như những trường hợp cần kiểm tra khi thêm, sửa và xóa ghi chú.

## 12. Hạn chế và hướng phát triển

Hiện tại, ứng dụng sử dụng useState để quản lý dữ liệu nên các ghi chú chỉ tồn tại trong phiên làm việc. Khi khởi động lại hoàn toàn ứng dụng, dữ liệu có thể bị mất.

Trong thời gian tới, em muốn phát triển thêm một số chức năng.

- Lưu dữ liệu bằng SQLite hoặc AsyncStorage.
- Bổ sung chế độ giao diện sáng và tối.
- Đính kèm hình ảnh vào ghi chú.
- Đặt lịch nhắc nhở công việc.
- Bổ sung chức năng sao lưu dữ liệu.

## 13. Kết luận

Qua bài thực hành TH01, em hiểu rõ hơn cách xây dựng giao diện ứng dụng bằng React Native, cách quản lý dữ liệu bằng useState và cách truyền dữ liệu giữa các component.

Trong quá trình thực hiện, em nhận thấy việc chia mã nguồn thành từng màn hình và component riêng giúp việc chỉnh sửa giao diện cũng như tìm lỗi trở nên thuận tiện hơn.

Bài thực hành cũng giúp em làm quen với việc chạy ứng dụng trên điện thoại, kiểm tra chức năng và quản lý mã nguồn bằng GitHub.

---

Sinh viên thực hiện: Nguyễn Lê Duy Anh
