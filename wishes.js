(() => {
  const params = new URLSearchParams(location.search);
  const expectedKey = window.INVITE_CONFIG?.wishesCode;
  if (!expectedKey || params.get('key') !== expectedKey) {
    document.body.innerHTML = '<main class="wishes-page"><p class="empty-wishes">هذه الصفحة متاحة للعروسين فقط.</p></main>';
    return;
  }

  const list = document.getElementById('wishesList');
  const clearButton = document.getElementById('clearWishes');

  async function getWishes() {
    const response = await fetch(
      `${window.INVITE_CONFIG.supabaseUrl}/rest/v1/wedding_wishes?select=id,name,message,created_at&order=created_at.desc`,
      {
        headers: {
          apikey: window.INVITE_CONFIG.supabasePublishableKey,
          Authorization: `Bearer ${window.INVITE_CONFIG.supabasePublishableKey}`
        }
      }
    );
    if (!response.ok) throw new Error(await response.text());
    return response.json();
  }

  async function render() {
    list.innerHTML = '<p class="empty-wishes">جاري تحميل التهاني...</p>';
    try {
      const wishes = await getWishes();
      list.innerHTML = '';
      if (!wishes.length) {
        list.innerHTML = '<p class="empty-wishes">لا توجد تهاني حتى الآن.</p>';
        return;
      }

      wishes.forEach((wish) => {
        const card = document.createElement('article');
        card.className = 'wish-card';

        const name = document.createElement('h3');
        name.textContent = wish.name;

        const message = document.createElement('p');
        message.textContent = wish.message;

        const date = document.createElement('time');
        date.dateTime = wish.created_at;
        date.textContent = new Intl.DateTimeFormat('ar-EG', {
          dateStyle: 'long',
          timeStyle: 'short'
        }).format(new Date(wish.created_at));

        card.append(name, message, date);
        list.appendChild(card);
      });
    } catch (error) {
      console.error(error);
      list.innerHTML = '<p class="empty-wishes">تعذر تحميل التهاني. تأكد من إعداد الجدول والصلاحيات.</p>';
    }
  }

  clearButton.addEventListener('click', () => {
    alert('مسح التهاني من قاعدة البيانات غير مفعل حالياً.');
  });

  render();
})();
