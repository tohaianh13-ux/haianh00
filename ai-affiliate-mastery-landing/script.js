// ==========================================================================
// AI AFFILIATE MASTERY - INTERACTIVE SCRIPTS & CHECKOUT PAYMENT INTEGRATION
// ==========================================================================

// 💡 CẤU HÌNH THÔNG TIN TÀI KHOẢN NGÂN HÀNG CỦA BẠN TẠI ĐÂY:
const BANK_CONFIG = {
    bankId: "MB",               // Mã ngân hàng VietQR (MB Bank)
    bankName: "MB BANK (NH Quân Đội)",
    accountNo: "0387139596",    // Số tài khoản chính thức
    accountName: "TO HAI ANH",  // Tên chủ tài khoản
    amount: "1490000",          // Số tiền thanh toán (VNĐ)
    amountFormatted: "1.490.000 VNĐ",
    memoPrefix: "AIAFF"          // Cú pháp chuyển khoản: AIAFF [Số điện thoại]
};

document.addEventListener('DOMContentLoaded', () => {

    // 1. COUNTDOWN TIMER (Top Bar & Main Pricing Box)
    let totalSeconds = 14 * 60 + 35;

    const topHours = document.getElementById('topHours');
    const topMins = document.getElementById('topMins');
    const topSecs = document.getElementById('topSecs');

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateTimers() {
        if (totalSeconds <= 0) {
            totalSeconds = 15 * 60;
        }

        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        const formattedMins = mins < 10 ? '0' + mins : mins;
        const formattedSecs = secs < 10 ? '0' + secs : secs;
        const formattedHrs = hrs < 10 ? '0' + hrs : hrs;

        if (topHours && topMins && topSecs) {
            topHours.textContent = formattedHrs;
            topMins.textContent = formattedMins;
            topSecs.textContent = formattedSecs;
        }

        if (hoursEl && minutesEl && secondsEl) {
            hoursEl.textContent = formattedHrs;
            minutesEl.textContent = formattedMins;
            secondsEl.textContent = formattedSecs;
        }

        totalSeconds--;
    }

    setInterval(updateTimers, 1000);
    updateTimers();

    // 2. FAQ ACCORDION TOGGLE
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
    }

    // 3. LIVE SOCIAL PROOF TICKER
    const notifications = [
        { name: "Nguyễn Văn H. (Hà Nội)", time: "2 phút trước", seats: 23 },
        { name: "Trần Thị Mai (Đà Nẵng)", time: "Vừa xong", seats: 22 },
        { name: "Lê Quốc Cường (TP.HCM)", time: "5 phút trước", seats: 21 },
        { name: "Phạm Hồng Nhung (Hải Phòng)", time: "3 phút trước", seats: 20 },
        { name: "Hoàng Đức Anh (Cần Thơ)", time: "Vừa xong", seats: 19 }
    ];

    let notifIndex = 0;
    const popup = document.getElementById('liveNotification');
    const popName = document.getElementById('popName');
    const seatsLeft = document.getElementById('seatsLeft');

    function showNextNotification() {
        if (!popup || !popName) return;

        const current = notifications[notifIndex];
        popName.textContent = current.name;
        
        const popText = popup.querySelector('.popup-text');
        if (popText) {
            popText.innerHTML = `Vừa đăng ký giữ suất <strong>Ưu đãi 50%</strong> (${current.time})`;
        }

        if (seatsLeft) {
            seatsLeft.textContent = current.seats;
        }

        popup.classList.add('show');

        setTimeout(() => {
            popup.classList.remove('show');
        }, 4000);

        notifIndex = (notifIndex + 1) % notifications.length;
    }

    setTimeout(() => {
        showNextNotification();
        setInterval(showNextNotification, 9000);
    }, 3000);

    // 4. LEAD FORM SUBMISSION & PAYMENT MODAL TRIGGER
    const leadForm = document.getElementById('leadForm');
    const successModal = document.getElementById('successModal');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('fullName').value.trim();
            const phone = document.getElementById('phone').value.trim();

            const submitBtn = leadForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ĐANG TẠO MÃ THANH TOÁN...';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;

                // Update Payment Modal UI with User Data & VietQR
                setupPaymentModal(fullName, phone);

                if (successModal) {
                    successModal.classList.add('show');
                }

                // Start 10-minute Payment Countdown
                startPaymentTimer();
            }, 800);
        });
    }
});

// 5. SETUP PAYMENT MODAL DATA
let paymentTimerInterval = null;

function setupPaymentModal(name, phone) {
    const bankNameDisplay = document.getElementById('bankNameDisplay');
    const accountNameDisplay = document.getElementById('accountNameDisplay');
    const accountNoDisplay = document.getElementById('accountNoDisplay');
    const payAmountDisplay = document.getElementById('payAmountDisplay');
    const transferMemoDisplay = document.getElementById('transferMemoDisplay');
    const qrImage = document.getElementById('qrImage');

    const memoText = `${BANK_CONFIG.memoPrefix} ${phone}`;

    if (bankNameDisplay) bankNameDisplay.textContent = BANK_CONFIG.bankName;
    if (accountNameDisplay) accountNameDisplay.textContent = BANK_CONFIG.accountName;
    if (accountNoDisplay) accountNoDisplay.textContent = BANK_CONFIG.accountNo;
    if (payAmountDisplay) payAmountDisplay.textContent = BANK_CONFIG.amountFormatted;
    if (transferMemoDisplay) transferMemoDisplay.textContent = memoText;

    // VietQR Generator API URL
    const qrUrl = `https://img.vietqr.io/image/${BANK_CONFIG.bankId}-${BANK_CONFIG.accountNo}-compact2.png?amount=${BANK_CONFIG.amount}&addInfo=${encodeURIComponent(memoText)}&accountName=${encodeURIComponent(BANK_CONFIG.accountName)}`;
    if (qrImage) qrImage.src = qrUrl;
}

// 6. PAYMENT COUNTDOWN TIMER (10 Mins)
function startPaymentTimer() {
    if (paymentTimerInterval) clearInterval(paymentTimerInterval);

    let secondsLeft = 10 * 60;
    const paymentTimerEl = document.getElementById('paymentTimer');

    paymentTimerInterval = setInterval(() => {
        if (secondsLeft <= 0) {
            clearInterval(paymentTimerInterval);
            if (paymentTimerEl) paymentTimerEl.textContent = "00:00";
            return;
        }

        const mins = Math.floor(secondsLeft / 60);
        const secs = secondsLeft % 60;
        const formattedMins = mins < 10 ? '0' + mins : mins;
        const formattedSecs = secs < 10 ? '0' + secs : secs;

        if (paymentTimerEl) {
            paymentTimerEl.textContent = `${formattedMins}:${formattedSecs}`;
        }

        secondsLeft--;
    }, 1000);
}

// 7. COPY TO CLIPBOARD FUNCTION
function copyText(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const textToCopy = element.innerText || element.textContent;
    copyToClipboard(textToCopy);
}

function copyTextValue(value) {
    copyToClipboard(value);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast();
    }).catch(err => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast();
    });
}

function showToast() {
    const toast = document.getElementById('copyToast');
    if (!toast) return;

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// 8. CLOSE MODAL
function closeModal() {
    const successModal = document.getElementById('successModal');
    if (successModal) {
        successModal.classList.remove('show');
    }
}

// 9. CONFIRM PAYMENT CLICK (Chuyển sang màn hình đối soát thực tế)
function confirmPayment() {
    closeModal();
    const statusModal = document.getElementById('statusModal');
    if (statusModal) {
        statusModal.classList.add('show');
    }
}

function closeStatusModal() {
    const statusModal = document.getElementById('statusModal');
    if (statusModal) {
        statusModal.classList.remove('show');
    }
}
