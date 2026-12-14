function sharePage() {
    navigator.share({
        title: "топ фільмів",
        url: window.location.href
    });
}