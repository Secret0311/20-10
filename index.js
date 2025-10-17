// index.js

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------
    // KHAI BÁO BIẾN
    // ----------------------
    const initialScreen = document.getElementById('initial-screen');
    const bunnyImage = document.getElementById('bunny-image');
    const mainScreen = document.getElementById('main-screen');
    const flowerRainArea = document.getElementById('flower-rain-area');
    const popupBox = document.getElementById('popup-box');
    const popupMessageContent = document.getElementById('popup-message-content');
    const nextPageLink = document.getElementById('next-page-link');
    const wishCounter = document.getElementById('current-count');
    
    const messages = [
        "Chúc em 20-10 ngày tươi đẹp và luôn rạng ngời! 💐",
        "Cười lên nhé! Hôm nay là một ngày tuyệt vời và hạnh phúc! 😄",
        "Em là người đặc biệt, đáng yêu và là nguồn cảm hứng của anh! ❤️",
        "Chúc em luôn may mắn, thành công trong mọi việc em làm! ✨",
        "Em luôn là chính mình,là người tuyệt vời nhất! 🥰"
    ];
    
    let receivedWishes = 0;
    const requiredWishes = 5;
    let availableMessages = [...messages]; // Sao chép để chọn ngẫu nhiên không lặp lại

    // ----------------------
    // 1. LOGIC CHUYỂN MÀN HÌNH (THỎ -> MƯA HOA)
    // ----------------------
    bunnyImage.addEventListener('click', () => {
        initialScreen.classList.add('hidden');
        mainScreen.classList.remove('hidden');
        startFlowerRain(50); // Tạo 50 bông hoa rơi
    });
    
    // ----------------------
    // 2. TẠO HIỆU ỨNG MƯA HOA
    // ----------------------
    function startFlowerRain(numFlowers) {
        for (let i = 0; i < numFlowers; i++) {
            createFlower();
        }
    }
    
    function createFlower() {
        const flower = document.createElement('div');
        flower.classList.add('falling-flower');
        
        // Vị trí ngang ngẫu nhiên
        const startX = Math.random() * 100; 
        flower.style.left = `${startX}vw`;
        
        // Thời gian animation ngẫu nhiên (để rơi không đồng đều)
        const duration = Math.random() * 8 + 6; // 6 đến 14 giây
        const delay = Math.random() * 10; // Độ trễ ban đầu
        
        flower.style.animationDuration = `${duration}s`;
        flower.style.animationDelay = `-${delay}s`; // Dùng delay âm để hoa đã bắt đầu rơi
        
        // Gán sự kiện click
        flower.addEventListener('click', handleFlowerClick);

        flowerRainArea.appendChild(flower);
    }
    
    // ----------------------
    // 3. XỬ LÝ SỰ KIỆN CLICK HOA
    // ----------------------
    function handleFlowerClick(event) {
        // Nếu đã đủ 5 lời chúc, không làm gì nữa
        if (receivedWishes >= requiredWishes) return;
        
        // Loại bỏ bông hoa vừa được click
        event.target.removeEventListener('click', handleFlowerClick);
        event.target.style.opacity = '0'; // Tắt hoa đã click
        
        receivedWishes++;
        wishCounter.textContent = receivedWishes;

        // Chọn một lời chúc ngẫu nhiên và không lặp lại
        const randomIndex = Math.floor(Math.random() * availableMessages.length);
        const wish = availableMessages.splice(randomIndex, 1)[0]; // Cắt và lấy lời chúc
        
        // Hiển thị Pop-up
        popupMessageContent.textContent = wish;
        popupBox.classList.remove('hidden');
        
        // Tự động đóng pop-up sau 3 giây
        setTimeout(() => {
            popupBox.classList.add('hidden');
        }, 3000);
        
        // Kiểm tra điều kiện chuyển trang
        if (receivedWishes === requiredWishes) {
            // Sau khi pop-up cuối cùng đóng, hiện nút chuyển trang
            setTimeout(() => {
                nextPageLink.classList.remove('hidden');
                // Tùy chọn: Dừng mưa hoa hoặc đổi màu nền
            }, 3500);
        }
    }

    // ----------------------
    // 4. Xử lý nhạc nền
    // ----------------------
    document.addEventListener('click', () => {
        const music = document.getElementById('background-music');
        if (music && music.paused) {
            music.play().catch(e => console.log("Autoplay blocked:", e));
        }
    });
});