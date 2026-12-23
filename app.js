(() => {
  "use strict";

  const config = window.WEDDING_CONFIG;
  if (!config) return;

  const element = (id) => document.getElementById(id);
  const { couple, ceremony, copy, photos } = config;
  const names = `${couple.groom.name} · ${couple.bride.name}`;
  let statusTimer;

  function setText(id, value) {
    element(id).textContent = value;
  }

  function setLines(target, lines) {
    target.replaceChildren();
    lines.forEach((line, index) => {
      if (index > 0) target.append(document.createElement("br"));
      target.append(document.createTextNode(line));
    });
  }

  function notify(message) {
    const status = element("status-message");
    clearTimeout(statusTimer);
    status.textContent = message;
    status.classList.add("is-visible");
    statusTimer = setTimeout(() => status.classList.remove("is-visible"), 4000);
  }

  // 링크와 이미지에 실행 가능한 URL 스킴이 들어가지 않도록 제한합니다.
  function safeUrl(value, allowRelative = false) {
    if (!value || typeof value !== "string") return "";
    try {
      const url = new URL(value, document.baseURI);
      if (url.protocol === "https:") return url.href;
      if (allowRelative && url.origin === location.origin && ["http:", "file:"].includes(url.protocol)) return url.href;
    } catch {
      return "";
    }
    return "";
  }

  function setPhoto(image, photo) {
    image.src = safeUrl(photo.src, true);
    image.alt = photo.alt || "웨딩 사진";
    image.style.objectPosition = photo.position || "";
    if (photo.width && photo.height) {
      image.width = photo.width;
      image.height = photo.height;
    }
  }

  function formatCeremony() {
    const date = new Date(ceremony.dateTime);
    try {
      const parts = new Intl.DateTimeFormat("ko-KR", {
        timeZone: ceremony.timeZone,
        year: "numeric", month: "2-digit", day: "2-digit", weekday: "long",
        hour: "numeric", minute: "2-digit", hour12: true,
      }).formatToParts(date);
      const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
      const minutes = Number(values.minute) === 0 ? "" : ` ${Number(values.minute)}분`;
      const time = `${values.dayPeriod} ${Number(values.hour)}시${minutes}`;
      setText("cover-date", `${values.year}. ${values.month}. ${values.day}. ${values.weekday} ${time}`);
      setText("ceremony-date", `${values.year}년 ${Number(values.month)}월 ${Number(values.day)}일 ${values.weekday}`);
      setText("ceremony-time", time);
      element("cover-date").dateTime = date.toISOString();
      element("ceremony-date").dateTime = date.toISOString();
    } catch {
      setText("cover-date", "예식 일시 준비 중");
      setText("ceremony-date", "예식 일시 준비 중");
      setText("ceremony-time", "");
      element("cover-date").removeAttribute("datetime");
      element("ceremony-date").removeAttribute("datetime");
    }
  }

  function renderFamily(id, person, role) {
    const line = element(id);
    const parents = (person.parents || []).filter(Boolean).join(" · ");
    const prefix = parents ? `${parents}의 ${person.relationship}` : role;
    const name = document.createElement("strong");
    name.textContent = person.name;
    line.replaceChildren(document.createTextNode(`${prefix} `), name);
  }

  function configureLink(id, url, pendingMessage, external = false) {
    const link = element(id);
    link.href = url || "#";
    if (url) {
      link.removeAttribute("aria-disabled");
      if (external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    } else {
      link.setAttribute("aria-disabled", "true");
    }
    link.addEventListener("click", (event) => {
      if (!url) {
        event.preventDefault();
        notify(pendingMessage);
      }
    });
  }

  function renderMap() {
    const map = ceremony.map || {};
    const container = element("venue-map");
    const imageUrl = safeUrl(map.image, true);
    const embedUrl = safeUrl(map.embedUrl);
    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = map.imageAlt || "예식장 약도";
      image.loading = "lazy";
      image.decoding = "async";
      const link = document.createElement("a");
      link.className = "map-preview";
      link.href = safeUrl(map.fullImage, true) || imageUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const caption = document.createElement("span");
      caption.textContent = "약도 크게 보기";
      link.append(image, caption);
      container.replaceChildren(link);
    } else if (embedUrl) {
      const frame = document.createElement("iframe");
      frame.src = embedUrl;
      frame.title = `${ceremony.venue} 지도`;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups");
      container.replaceChildren(frame);
    } else {
      container.replaceChildren();
    }

    const query = encodeURIComponent((ceremony.address || "").trim());
    const naverUrl = safeUrl(map.naverUrl) || (query ? `https://map.naver.com/p/search/${query}` : "");
    const kakaoUrl = safeUrl(map.kakaoUrl) || (query ? `https://map.kakao.com/link/search/${query}` : "");
    configureLink("naver-map", naverUrl, "예식장 주소가 준비 중입니다.", true);
    configureLink("kakao-map", kakaoUrl, "예식장 주소가 준비 중입니다.", true);
  }

  function openDialog(dialog) {
    dialog.showModal();
    document.body.classList.add("modal-open");
  }

  async function copyText(value, message) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      notify(message);
    } catch {
      const input = element("copy-value");
      input.value = value;
      const dialog = element("copy-dialog");
      if (typeof dialog.showModal === "function") {
        openDialog(dialog);
        input.focus();
        input.select();
      } else {
        window.prompt("아래 내용을 복사해 주세요.", value);
      }
    }
  }

  function renderAccounts(id, accounts) {
    const container = element(id);
    const completeAccounts = (accounts || []).filter((account) => String(account.number || "").trim());
    container.replaceChildren();
    if (!completeAccounts.length) {
      const message = document.createElement("p");
      message.className = "empty-account";
      message.textContent = "계좌 정보를 준비하고 있습니다.";
      container.append(message);
      return;
    }

    completeAccounts.forEach((account) => {
      const row = document.createElement("div");
      row.className = "account";
      const information = document.createElement("div");
      information.className = "account-information";
      const holder = document.createElement("p");
      holder.textContent = [account.bank, account.holder].filter(Boolean).join(" · ");
      const number = document.createElement("p");
      number.className = "account-number";
      number.textContent = account.number;
      information.append(holder, number);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "outline-button copy-account";
      button.textContent = "복사";
      button.setAttribute("aria-label", `${account.holder || ""} ${account.bank || ""} 계좌번호 복사`.trim());
      button.addEventListener("click", () => copyText(String(account.number).replace(/\s/g, ""), "계좌번호를 복사했습니다."));
      row.append(information, button);
      container.append(row);

      const kakaoPayUrl = safeUrl(account.kakaoPayUrl);
      if (kakaoPayUrl) {
        const payment = document.createElement("div");
        payment.className = "account-payment";
        const link = document.createElement("a");
        link.className = "outline-button kakao-pay-button";
        link.href = kakaoPayUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "카카오페이로 송금";
        payment.append(link);

        const qrImageUrl = safeUrl(account.kakaoPayQrImage, true);
        if (qrImageUrl) {
          const details = document.createElement("details");
          details.className = "payment-qr";
          const summary = document.createElement("summary");
          summary.textContent = "송금 QR 보기";
          const mark = document.createElement("span");
          mark.className = "expand-mark";
          mark.setAttribute("aria-hidden", "true");
          summary.append(mark);
          const image = document.createElement("img");
          image.src = qrImageUrl;
          image.alt = `${account.holder || ""} 카카오페이 송금 QR코드`.trim();
          image.loading = "lazy";
          image.decoding = "async";
          details.append(summary, image);
          payment.append(details);
        }
        container.append(payment);
      }
    });
  }

  const galleryPhotos = photos.gallery || [];
  const photoDialog = element("photo-dialog");
  let currentPhoto = 0;

  function showPhoto(index) {
    currentPhoto = (index + galleryPhotos.length) % galleryPhotos.length;
    setPhoto(element("large-photo"), galleryPhotos[currentPhoto]);
    setText("photo-counter", `${currentPhoto + 1} / ${galleryPhotos.length}`);
  }

  function renderGallery() {
    const gallery = element("gallery");
    gallery.replaceChildren();
    galleryPhotos.forEach((photo, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-photo";
      if (/^portrait-[a-z]+$/.test(photo.frameClass)) button.classList.add(photo.frameClass);
      button.setAttribute("aria-label", `사진 크게 보기, ${photo.alt || `웨딩 사진 ${index + 1}`}`);
      const image = document.createElement("img");
      image.loading = "lazy";
      image.decoding = "async";
      setPhoto(image, photo);
      button.append(image);
      button.addEventListener("click", () => {
        if (typeof photoDialog.showModal === "function") {
          showPhoto(index);
          openDialog(photoDialog);
        } else {
          window.open(safeUrl(photo.src, true), "_blank", "noopener,noreferrer");
        }
      });
      gallery.append(button);
    });
    element("previous-photo").hidden = galleryPhotos.length < 2;
    element("next-photo").hidden = galleryPhotos.length < 2;
  }

  setText("couple-names", names);
  setText("closing-names", names);
  setText("cover-venue", ceremony.venue);
  setText("venue-name", ceremony.venue);
  setText("venue-address", ceremony.address || copy.addressPlaceholder);
  setText("transit-info", ceremony.transit || copy.transitPlaceholder);
  setText("parking-info", ceremony.parking || copy.parkingPlaceholder);

  const textBindings = {
    "invitation-title": copy.invitationTitle,
    "location-title": copy.locationTitle,
    "naver-map": copy.naverMap,
    "kakao-map": copy.kakaoMap,
    "transit-title": copy.transitTitle,
    "parking-title": copy.parkingTitle,
    "gift-title": copy.giftTitle,
    "gift-description": copy.giftDescription,
    "groom-accounts-label": copy.groomAccounts,
    "bride-accounts-label": copy.brideAccounts,
    "share-button": copy.shareButton,
  };
  Object.entries(textBindings).forEach(([id, value]) => setText(id, value));

  const invitationCopy = element("invitation-copy");
  invitationCopy.replaceChildren();
  copy.invitationParagraphs.forEach((lines) => {
    const paragraph = document.createElement("p");
    setLines(paragraph, lines);
    invitationCopy.append(paragraph);
  });
  setLines(element("closing-copy"), copy.closingLines);
  renderFamily("groom-family", couple.groom, "신랑");
  renderFamily("bride-family", couple.bride, "신부");
  setPhoto(element("hero-photo"), photos.hero);
  setPhoto(element("closing-photo"), photos.closing);
  formatCeremony();
  renderMap();
  renderAccounts("groom-accounts", config.accounts?.groom);
  renderAccounts("bride-accounts", config.accounts?.bride);
  renderGallery();

  element("close-photo").addEventListener("click", () => photoDialog.close());
  element("previous-photo").addEventListener("click", () => showPhoto(currentPhoto - 1));
  element("next-photo").addEventListener("click", () => showPhoto(currentPhoto + 1));
  photoDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(currentPhoto - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(currentPhoto + 1);
    }
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => document.body.classList.remove("modal-open"));
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });

  const shareTitle = config.share?.title || `${names}의 결혼식에 초대합니다`;
  document.title = shareTitle;
  const shareButton = element("share-button");
  shareButton.addEventListener("click", async () => {
    shareButton.disabled = true;
    const url = safeUrl(config.share?.url) || location.href.split("#")[0];
    const data = { title: shareTitle, text: config.share?.text || "", url };
    try {
      try {
        if (typeof navigator.share === "function") {
          await navigator.share(data);
          return;
        }
      } catch (error) {
        if (error.name === "AbortError") return;
      }
      await copyText(url, "청첩장 링크를 복사했습니다.");
    } finally {
      shareButton.disabled = false;
    }
  });
})();
